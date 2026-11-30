import { Module } from '@nestjs/common';
import { BarrioController } from './controllers/barrio.controller.js';
import { BarrioService } from './services/barrio.service.js';

@Module({
  controllers: [BarrioController],
  providers: [BarrioService],
})
export class BarriosModule {}
