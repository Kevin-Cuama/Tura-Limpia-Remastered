import {
  CallHandler,
  ExecutionContext,
  HttpException,
  HttpStatus,
  UnauthorizedException,
} from '@nestjs/common';
import { firstValueFrom, of, throwError } from 'rxjs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  LimiteIntentosInterceptor,
  MAXIMO_FALLIDOS,
  VENTANA_MS,
} from './limite-intentos.interceptor.js';

/** Simula una petición POST /login con un correo y una IP. */
function contexto(correo: string, ip = '10.0.0.1') {
  const respuesta = { setHeader: vi.fn() };
  return {
    respuesta,
    ctx: {
      switchToHttp: () => ({
        getRequest: () => ({ ip, body: { correo } }),
        getResponse: () => respuesta,
      }),
    } as unknown as ExecutionContext,
  };
}

const credencialesMalas = {
  handle: () => throwError(() => new UnauthorizedException()),
};
const credencialesBuenas = { handle: () => of({ token: 'abc' }) };

/** Ejecuta un intento y devuelve el error, o null si entró. */
async function intentar(
  interceptor: LimiteIntentosInterceptor,
  ctx: ExecutionContext,
  manejador: CallHandler,
) {
  try {
    await firstValueFrom(interceptor.intercept(ctx, manejador));
    return null;
  } catch (error) {
    return error as Error;
  }
}

describe('LimiteIntentosInterceptor', () => {
  afterEach(() => vi.restoreAllMocks());

  it(`deja intentar ${MAXIMO_FALLIDOS} veces y bloquea el siguiente intento con 429`, async () => {
    const interceptor = new LimiteIntentosInterceptor();
    const { ctx, respuesta } = contexto('admin@turalimpia.com');
    for (let i = 0; i < MAXIMO_FALLIDOS; i++) {
      expect(
        await intentar(interceptor, ctx, credencialesMalas),
      ).toBeInstanceOf(UnauthorizedException);
    }
    const error = await intentar(interceptor, ctx, credencialesBuenas);
    expect(error).toBeInstanceOf(HttpException);
    expect((error as HttpException).getStatus()).toBe(
      HttpStatus.TOO_MANY_REQUESTS,
    );
    expect(error?.message).toMatch(
      /^Demasiados intentos fallidos\. Espere \d+ segundos/,
    );
    expect(respuesta.setHeader).toHaveBeenCalledWith(
      'Retry-After',
      expect.any(String),
    );
  });

  it('después de un minuto vuelve a dejar intentar', async () => {
    const interceptor = new LimiteIntentosInterceptor();
    const { ctx } = contexto('admin@turalimpia.com');
    const inicio = Date.now();
    const reloj = vi.spyOn(Date, 'now').mockReturnValue(inicio);
    for (let i = 0; i < MAXIMO_FALLIDOS; i++)
      await intentar(interceptor, ctx, credencialesMalas);
    expect(await intentar(interceptor, ctx, credencialesBuenas)).toBeInstanceOf(
      HttpException,
    );
    reloj.mockReturnValue(inicio + VENTANA_MS);
    expect(await intentar(interceptor, ctx, credencialesBuenas)).toBeNull();
  });

  it('un inicio de sesión correcto borra los fallos anteriores', async () => {
    const interceptor = new LimiteIntentosInterceptor();
    const { ctx } = contexto('admin@turalimpia.com');
    for (let i = 0; i < MAXIMO_FALLIDOS - 1; i++)
      await intentar(interceptor, ctx, credencialesMalas);
    expect(await intentar(interceptor, ctx, credencialesBuenas)).toBeNull();
    for (let i = 0; i < MAXIMO_FALLIDOS - 1; i++) {
      expect(
        await intentar(interceptor, ctx, credencialesMalas),
      ).toBeInstanceOf(UnauthorizedException);
    }
  });

  it('cuenta por correo: los fallos de un correo no bloquean otro', async () => {
    const interceptor = new LimiteIntentosInterceptor();
    const atacado = contexto('alguien@ejemplo.com');
    for (let i = 0; i < MAXIMO_FALLIDOS; i++)
      await intentar(interceptor, atacado.ctx, credencialesMalas);
    const admin = contexto('ADMIN@turalimpia.com');
    expect(
      await intentar(interceptor, admin.ctx, credencialesBuenas),
    ).toBeNull();
  });

  it('no cuenta los errores que no son de credenciales (por ejemplo, datos inválidos)', async () => {
    const interceptor = new LimiteIntentosInterceptor();
    const { ctx } = contexto('admin@turalimpia.com');
    const datosInvalidos = {
      handle: () =>
        throwError(() => new HttpException('Correo no válido', 400)),
    };
    for (let i = 0; i < MAXIMO_FALLIDOS + 2; i++)
      await intentar(interceptor, ctx, datosInvalidos);
    expect(await intentar(interceptor, ctx, credencialesBuenas)).toBeNull();
  });
});
