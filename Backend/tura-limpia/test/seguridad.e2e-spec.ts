/**
 * Pruebas de punta a punta del límite de intentos de inicio de sesión.
 *
 * Levantan la aplicación completa contra la base de datos del .env. Usan un
 * correo que no existe para los intentos fallidos, así no bloquean al
 * administrador real ni afectan a las demás pruebas.
 */
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { crearApp, sufijo } from './utilidades-e2e.js';

describe('Seguridad: límite de intentos de inicio de sesión (e2e)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    app = await crearApp();
  });

  afterAll(async () => {
    await app.close();
  });

  const intentar = (correo: string, contrasena: string) =>
    request(app.getHttpServer())
      .post('/api/v1/login')
      .send({ correo, contrasena });

  it('después de 5 intentos fallidos, el sexto responde 429 con un mensaje claro', async () => {
    const correo = `intruso${sufijo()}@ejemplo.com`;
    for (let i = 1; i <= 5; i++) {
      const respuesta = await intentar(correo, 'clave-incorrecta');
      expect(respuesta.status).toBe(401);
      expect(respuesta.body.message).toBe('Correo o contraseña incorrectos.');
    }
    const bloqueado = await intentar(correo, 'clave-incorrecta');
    expect(bloqueado.status).toBe(429);
    expect(bloqueado.body.message).toMatch(
      /^Demasiados intentos fallidos\. Espere \d+ segundos/,
    );
    expect(Number(bloqueado.headers['retry-after'])).toBeGreaterThan(0);
  });

  it('el bloqueo de un correo no impide que el administrador inicie sesión', async () => {
    const correo = `otro${sufijo()}@ejemplo.com`;
    for (let i = 1; i <= 6; i++) await intentar(correo, 'clave-incorrecta');
    const admin = await intentar(
      process.env.ADMIN_CORREO ?? '',
      process.env.ADMIN_CONTRASENA ?? '',
    );
    expect(admin.status).toBe(200);
    expect(admin.body.token).toEqual(expect.any(String));
  });

  it('los datos inválidos (400) no cuentan como intentos fallidos', async () => {
    for (let i = 1; i <= 6; i++) {
      const respuesta = await intentar('no-es-un-correo', 'x');
      expect(respuesta.status).toBe(400);
    }
  });
});
