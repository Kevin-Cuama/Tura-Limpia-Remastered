import { PartialType } from '@nestjs/mapped-types';
import { IsNotEmpty, IsString, Matches, MaxLength } from 'class-validator';
import { Recortar } from '../../../core/utils/transformaciones.util.js';

const HORA = /^([01]\d|2[0-3]):[0-5]\d$/;

export class CrearTurnoDto {
  @Recortar()
  @MaxLength(50, { message: 'El nombre admite máximo 50 caracteres.' })
  @IsNotEmpty({ message: 'El nombre del turno es obligatorio.' })
  @IsString({ message: 'El nombre del turno es obligatorio.' })
  nombre: string;

  @Matches(HORA, { message: 'La hora de inicio debe tener el formato HH:mm (24 horas), por ejemplo 06:00.' })
  @IsString({ message: 'La hora de inicio es obligatoria.' })
  horaInicio: string;

  @Matches(HORA, { message: 'La hora de finalización debe tener el formato HH:mm (24 horas), por ejemplo 14:00.' })
  @IsString({ message: 'La hora de finalización es obligatoria.' })
  horaFin: string;
}

export class ActualizarTurnoDto extends PartialType(CrearTurnoDto) {}

export interface TurnoRespuesta {
  id: number;
  nombre: string;
  horaInicio: string;
  horaFin: string;
  /** Duración del turno en minutos. */
  duracionMinutos: number;
}
