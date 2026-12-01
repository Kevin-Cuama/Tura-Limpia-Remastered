/**
 * Utilidades compartidas por las pruebas e2e. Cada prueba levanta la app
 * completa contra la base de datos del .env (npm run migrate && npm run seed).
 */
import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from '../src/app.module.js';
import { configurarApp } from '../src/configurar-app.js';

export async function crearApp(): Promise<INestApplication<App>> {
  const modulo = await Test.createTestingModule({ imports: [AppModule] }).compile();
  const app = modulo.createNestApplication<INestApplication<App>>();
  configurarApp(app);
  await app.init();
  return app;
}

export async function obtenerToken(app: INestApplication<App>): Promise<string> {
  const respuesta = await request(app.getHttpServer())
    .post('/api/v1/login')
    .send({ correo: process.env.ADMIN_CORREO, contrasena: process.env.ADMIN_CONTRASENA })
    .expect(200);
  return respuesta.body.token as string;
}

/** Sufijo único para no chocar con datos de ejecuciones anteriores. */
export const sufijo = () => `${Date.now()}`.slice(-7) + Math.floor(Math.random() * 90 + 10);

/** Placa única con formato ABC123. */
export function placaUnica() {
  const letras = 'ABCDEFGHJKLMNPRSTUVWXYZ';
  const l = () => letras[Math.floor(Math.random() * letras.length)];
  return `${l()}${l()}${l()}${Math.floor(Math.random() * 900 + 100)}`;
}

/** Fecha AAAA-MM-DD dentro de `dias` días. */
export function enDias(dias: number) {
  return new Date(Date.now() + dias * 864e5 - 5 * 36e5).toISOString().slice(0, 10);
}
