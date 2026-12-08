import { Module } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module.js';
import { SaludController } from './salud.controller.js';

/**
 * Módulo de salud del backend. Importa DatabaseModule para tener acceso a la
 * conexión de Sequelize y poder comprobar que la base de datos responde.
 */
@Module({ imports: [DatabaseModule], controllers: [SaludController] })
export class SaludModule {}
