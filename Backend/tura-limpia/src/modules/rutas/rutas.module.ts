import { Module } from '@nestjs/common';
import { RutaController } from './controllers/ruta.controller.js';
import { RutaService } from './services/ruta.service.js';

@Module({
  controllers: [RutaController],
  providers: [RutaService],
})
export class RutasModule {}
