import { Module } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module.js';
import { SaludController } from './salud.controller.js';

@Module({ imports: [DatabaseModule], controllers: [SaludController] })
export class SaludModule {}
