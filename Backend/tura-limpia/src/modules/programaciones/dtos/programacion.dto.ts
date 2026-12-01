import { PartialType } from '@nestjs/mapped-types';
import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsDateString,
  IsIn,
  IsInt,
  IsOptional,
  Min,
} from 'class-validator';
import { PaginacionDto } from '../../../core/dtos/paginacion.dto.js';
import { DIAS_SEMANA, type DiaSemana } from '../../../core/utils/fechas.util.js';
import { ESTADOS_PROGRAMACION, type EstadoProgramacion } from '../models/programacion.model.js';

const MENSAJE_DIA = `Cada día debe ser uno de: ${DIAS_SEMANA.join(', ')}.`;
const MENSAJE_FECHA = 'La fecha debe tener el formato AAAA-MM-DD.';

export class CrearProgramacionDto {
  @Type(() => Number)
  @Min(1, { message: 'Seleccione la ruta.' })
  @IsInt({ message: 'Seleccione la ruta.' })
  idRuta: number;

  @Type(() => Number)
  @Min(1, { message: 'Seleccione el vehículo.' })
  @IsInt({ message: 'Seleccione el vehículo.' })
  idVehiculo: number;

  @Type(() => Number)
  @Min(1, { message: 'Seleccione el conductor.' })
  @IsInt({ message: 'Seleccione el conductor.' })
  idConductor: number;

  @Type(() => Number)
  @Min(1, { message: 'Seleccione el turno.' })
  @IsInt({ message: 'Seleccione el turno.' })
  idTurno: number;

  /** Fecha desde la que empieza a prestarse el servicio. */
  @IsDateString({ strict: true }, { message: MENSAJE_FECHA })
  fecha: string;

  /** Días de la semana en que se repite el servicio. */
  @ArrayMinSize(1, { message: 'Seleccione al menos un día de la semana.' })
  @IsIn(DIAS_SEMANA, { each: true, message: MENSAJE_DIA })
  @IsArray({ message: 'Seleccione al menos un día de la semana.' })
  dias: DiaSemana[];
}

export class ActualizarProgramacionDto extends PartialType(CrearProgramacionDto) {}

export class ListarProgramacionesDto extends PaginacionDto {
  /** Solo las programaciones que tienen servicio ese día. */
  @IsOptional()
  @IsDateString({ strict: true }, { message: MENSAJE_FECHA })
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

  @IsOptional()
  @IsIn(ESTADOS_PROGRAMACION, { message: 'El estado debe ser ACTIVA, CANCELADA o DESACTIVADA.' })
  estado?: EstadoProgramacion;
}

export interface ProgramacionRespuesta {
  id: number;
  fecha: string;
  estado: EstadoProgramacion;
  dias: DiaSemana[];
  ruta: { id: number; nombre: string; estado: string; tipoServicio: string };
  vehiculo: { id: number; placa: string; marca: string; modelo: string; estadoOperativo: string; activo: boolean };
  conductor: { id: number; nombreCompleto: string; numeroDocumento: string; estado: string };
  turno: { id: number; nombre: string; horaInicio: string; horaFin: string };
  creadoEn: Date;
  actualizadoEn: Date;
}

/** Un cruce de horario detectado (RF-18). */
export interface Conflicto {
  tipo: 'VEHICULO' | 'CONDUCTOR';
  idProgramacion: number;
  ruta: string;
  dias: DiaSemana[];
  horario: string;
  descripcion: string;
}
