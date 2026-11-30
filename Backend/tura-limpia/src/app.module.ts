import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './modules/database/database.module.js';
import { AutenticacionModule } from './modules/autenticacion/autenticacion.module.js';
import { AdministradorModule } from './modules/administrador/administrador.module.js';
import { VehiculosModule } from './modules/vehiculos/vehiculos.module.js';
import { ConductoresModule } from './modules/conductores/conductores.module.js';
import { BarriosModule } from './modules/barrios/barrios.module.js';
import { RutasModule } from './modules/rutas/rutas.module.js';
import { TurnosModule } from './modules/turnos/turnos.module.js';
import { ProgramacionesModule } from './modules/programaciones/programaciones.module.js';
import { DashboardModule } from './modules/dashboard/dashboard.module.js';
import { SaludModule } from './modules/salud/salud.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    DatabaseModule,
    AutenticacionModule,
    AdministradorModule,
    // Entrega 2
    VehiculosModule,
    ConductoresModule,
    DashboardModule,
    // Entrega 3
    BarriosModule,
    RutasModule,
    SaludModule,
    // Entrega 4
    TurnosModule,
    ProgramacionesModule,
  ],
})
export class AppModule {}
