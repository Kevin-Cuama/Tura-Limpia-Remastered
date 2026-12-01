import { Type } from 'class-transformer';
import { IsDateString, IsInt, IsOptional } from 'class-validator';
import type { DiaSemana } from '../../../core/utils/fechas.util.js';
import type { EstadoServicio } from '../../programaciones/services/reglas-programacion.js';

/** RF-19: forma exacta que espera el frontend (dashboard.models.ts). */
export interface IndicadoresDashboard {
  vehiculos: {
    total: number;
    disponibles: number;
    enServicio: number;
    mantenimiento: number;
    fueraDeServicio: number;
  };
  conductores: { total: number; activos: number; inactivos: number };
  rutas: { total: number; activas: number; suspendidas: number; programadas: number };
  programaciones: { activas: number; serviciosHoy: number };
  /** Momento del cálculo, para mostrar "actualizado a las…". */
  generadoEn: string;
}

export class ServiciosDelDiaDto {
  /** Por defecto, hoy (Colombia). */
  @IsOptional()
  @IsDateString({ strict: true }, { message: 'La fecha debe tener el formato AAAA-MM-DD.' })
  fecha?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  idRuta?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  idConductor?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  idVehiculo?: number;
}

export interface ServicioDelDia {
  idProgramacion: number;
  ruta: { id: number; nombre: string; tipoServicio: string };
  conductor: { id: number; nombreCompleto: string };
  vehiculo: { id: number; placa: string };
  turno: { id: number; nombre: string; horaInicio: string; horaFin: string };
  dias: DiaSemana[];
  estado: EstadoServicio;
  /** Problemas surgidos después de programar (p. ej. el vehículo entró a mantenimiento). */
  advertencias: string[];
}

export interface RespuestaServiciosDelDia {
  fecha: string;
  diaSemana: DiaSemana;
  total: number;
  servicios: ServicioDelDia[];
}
