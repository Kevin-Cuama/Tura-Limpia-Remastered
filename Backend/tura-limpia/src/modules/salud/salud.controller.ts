import { Controller, Get, Inject } from '@nestjs/common';
import { Sequelize } from 'sequelize-typescript';

/**
 * GET /api/v1/salud — público. Lo usa el proveedor de despliegue (Render,
 * Railway) para saber si el backend está vivo y conectado a PostgreSQL.
 */
@Controller('api/v1/salud')
export class SaludController {
  constructor(@Inject('SEQUELIZE_CITAS') private readonly sequelize: Sequelize) {}

  /**
   * Comprueba la conexión con la base de datos (sequelize.authenticate()).
   * Si PostgreSQL responde, devuelve estado "ok" y la hora del servidor;
   * si no, la petición falla con error 500 y el proveedor sabe que algo anda mal.
   * No pide token porque la usan herramientas externas.
   */
  @Get()
  async salud() {
    await this.sequelize.authenticate();
    return { estado: 'ok', baseDeDatos: 'conectada', hora: new Date().toISOString() };
  }
}
