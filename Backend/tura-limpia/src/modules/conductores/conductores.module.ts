import { Module } from '@nestjs/common';
import { ConductorController } from './controllers/conductor.controller.js';
import { ConductorService } from './services/conductor.service.js';

@Module({
  controllers: [ConductorController],
  providers: [ConductorService],
})
export class ConductoresModule {}
