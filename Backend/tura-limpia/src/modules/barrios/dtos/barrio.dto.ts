import { PartialType } from '@nestjs/mapped-types';
import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';
import { Recortar } from '../../../core/utils/transformaciones.util.js';

export class CrearBarrioDto {
  @Recortar()
  @MaxLength(100, { message: 'El nombre admite máximo 100 caracteres.' })
  @IsNotEmpty({ message: 'El nombre del barrio es obligatorio.' })
  @IsString({ message: 'El nombre del barrio es obligatorio.' })
  nombre: string;

  @IsOptional()
  @Recortar()
  @MaxLength(255, { message: 'La descripción admite máximo 255 caracteres.' })
  @IsString()
  descripcion?: string | null;
}

export class ActualizarBarrioDto extends PartialType(CrearBarrioDto) {}

export interface BarrioRespuesta {
  id: number;
  nombre: string;
  descripcion: string | null;
  /** Cuántas rutas pasan por el barrio. */
  cantidadRutas: number;
}
