import {
  CallHandler,
  ExecutionContext,
  HttpException,
  HttpStatus,
  Injectable,
  NestInterceptor,
  UnauthorizedException,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { Observable, catchError, tap, throwError } from 'rxjs';

/** Intentos fallidos permitidos dentro de la ventana de tiempo. */
export const MAXIMO_FALLIDOS = 5;
/** Duración de la ventana: 1 minuto. */
export const VENTANA_MS = 60_000;

interface Registro {
  fallidos: number;
  /** Momento del primer fallo de la ventana actual. */
  desde: number;
}

/**
 * Límite de intentos de inicio de sesión (protección contra adivinar contraseñas).
 *
 * Cuenta los intentos **fallidos** por correo y dirección IP. Después de 5
 * fallos en un minuto, responde 429 sin revisar la contraseña hasta que pase
 * el minuto. Un inicio de sesión correcto borra el contador.
 *
 * Se hace como interceptor (y no como guard) porque necesita saber si el
 * intento falló, y eso solo se conoce después de que responde el servicio.
 * Los contadores viven en memoria: si el servidor se reinicia, empiezan de cero.
 */
@Injectable()
export class LimiteIntentosInterceptor implements NestInterceptor {
  private readonly registros = new Map<string, Registro>();

  intercept(
    contexto: ExecutionContext,
    siguiente: CallHandler,
  ): Observable<unknown> {
    const http = contexto.switchToHttp();
    const peticion = http.getRequest<Request>();
    const ahora = Date.now();
    const clave = this.clave(peticion);
    this.limpiarVencidos(ahora);

    const registro = this.registros.get(clave);
    if (registro && registro.fallidos >= MAXIMO_FALLIDOS) {
      const segundos = Math.ceil((registro.desde + VENTANA_MS - ahora) / 1000);
      http.getResponse<Response>().setHeader('Retry-After', String(segundos));
      throw new HttpException(
        `Demasiados intentos fallidos. Espere ${segundos} segundos e intente de nuevo.`,
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }

    return siguiente.handle().pipe(
      // Inicio de sesión correcto: se olvidan los fallos anteriores.
      tap(() => this.registros.delete(clave)),
      // Credenciales incorrectas (401): se suma un fallo.
      catchError((error: unknown) => {
        if (error instanceof UnauthorizedException)
          this.sumarFallo(clave, ahora);
        return throwError(() => error);
      }),
    );
  }

  /** Correo en minúsculas + IP, para no bloquear a otros usuarios ni a otros equipos. */
  private clave(peticion: Request) {
    const cuerpo = peticion.body as { correo?: unknown } | undefined;
    const correo =
      typeof cuerpo?.correo === 'string'
        ? cuerpo.correo.trim().toLowerCase()
        : '';
    return `${peticion.ip ?? 'sin-ip'}|${correo}`;
  }

  private sumarFallo(clave: string, ahora: number) {
    const registro = this.registros.get(clave);
    if (registro) registro.fallidos += 1;
    else this.registros.set(clave, { fallidos: 1, desde: ahora });
  }

  /** Borra las ventanas que ya terminaron, para que el mapa no crezca sin límite. */
  private limpiarVencidos(ahora: number) {
    for (const [clave, registro] of this.registros) {
      if (ahora - registro.desde >= VENTANA_MS) this.registros.delete(clave);
    }
  }
}
