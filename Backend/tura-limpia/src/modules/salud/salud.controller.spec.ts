import { describe, expect, it, vi } from 'vitest';
import type { Sequelize } from 'sequelize-typescript';
import { SaludController } from './salud.controller.js';

/** Conexión simulada: authenticate() responde bien o falla según la prueba. */
function conexion(respuesta: () => Promise<void>) {
  const authenticate = vi.fn(respuesta);
  return { authenticate, sequelize: { authenticate } as unknown as Sequelize };
}

describe('SaludController', () => {
  it('responde ok y confirma la base de datos cuando PostgreSQL contesta', async () => {
    const { authenticate, sequelize } = conexion(async () => undefined);
    const respuesta = await new SaludController(sequelize).salud();
    expect(authenticate).toHaveBeenCalledTimes(1);
    expect(respuesta).toMatchObject({ estado: 'ok', baseDeDatos: 'conectada' });
  });

  it('incluye la hora del servidor en formato ISO', async () => {
    const antes = Date.now();
    const { sequelize } = conexion(async () => undefined);
    const { hora } = await new SaludController(sequelize).salud();
    expect(Date.parse(hora)).toBeGreaterThanOrEqual(antes - 1000);
  });

  it('falla si no hay conexión con la base de datos (el proveedor lo ve como caído)', async () => {
    const { sequelize } = conexion(async () => {
      throw new Error('connect ECONNREFUSED');
    });
    await expect(new SaludController(sequelize).salud()).rejects.toThrow(
      'ECONNREFUSED',
    );
  });
});
