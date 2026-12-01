import { Module } from '@nestjs/common';
import { ProgramacionController } from './controllers/programacion.controller.js';
import { ProgramacionService } from './services/programacion.service.js';

@Module({
  controllers: [ProgramacionController],
  providers: [ProgramacionService],
})
export class ProgramacionesModule {}
