import { PartialType } from '@nestjs/mapped-types';
import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import { PaginacionDto } from '../../../core/dtos/paginacion.dto.js';
import { Recortar } from '../../../core/utils/transformaciones.util.js';
import { ESTADOS_RUTA, TIPOS_SERVICIO, type EstadoRuta } from '../models/ruta.model.js';

/** Un punto del recorrido tal como lo envía el mapa del frontend. */
export class PuntoDto {
  @Type(() => Number)
  @Max(90)
  @Min(-90)
  @IsNumber({}, { message: 'La latitud de cada punto debe ser un número.' })
  latitud: number;

  @Type(() => Number)
  @Max(180)
  @Min(-180)
  @IsNumber({}, { message: 'La longitud de cada punto debe ser un número.' })
  longitud: number;

  @IsOptional()
  @Recortar()
  @MaxLength(255, { message: 'La referencia de un punto admite máximo 255 caracteres.' })
  @IsString()
  referencia?: string | null;
}

export class CrearRutaDto {
  @Recortar()
  @MaxLength(100, { message: 'El nombre admite máximo 100 caracteres.' })
  @IsNotEmpty({ message: 'El nombre de la ruta es obligatorio.' })
  @IsString({ message: 'El nombre de la ruta es obligatorio.' })
  nombre: string;

  @IsOptional()
  @Recortar()
  @MaxLength(1000, { message: 'La descripción admite máximo 1000 caracteres.' })
  @IsString()
  descripcion?: string | null;

  @IsIn(TIPOS_SERVICIO, {
    message: `El tipo de servicio debe ser uno de: ${TIPOS_SERVICIO.join(', ')}.`,
  })
  tipoServicio: string;

  /** Ids de los barrios que atiende la ruta. */
  @IsOptional()
  @IsArray({ message: 'barrios debe ser una lista de identificadores.' })
  @IsInt({ each: true, message: 'Cada barrio debe ser un identificador numérico.' })
  barrios?: number[];

  /** Recorrido en orden: el primero es el inicio y el último el final. */
  @IsOptional()
  @Type(() => PuntoDto)
  @ValidateNested({ each: true })
  @IsArray({ message: 'puntos debe ser una lista.' })
  puntos?: PuntoDto[];
}

export class ActualizarRutaDto extends PartialType(CrearRutaDto) {}

export class AsignarBarriosDto {
  @IsArray({ message: 'barrios debe ser una lista de identificadores.' })
  @IsInt({ each: true, message: 'Cada barrio debe ser un identificador numérico.' })
  barrios: number[];
}

export class GuardarRecorridoDto {
  @Type(() => PuntoDto)
  @ValidateNested({ each: true })
  @ArrayMinSize(2, { message: 'El recorrido necesita al menos 2 puntos: el inicio y el final.' })
  @IsArray({ message: 'puntos debe ser una lista.' })
  puntos: PuntoDto[];
}

export class ListarRutasDto extends PaginacionDto {
  @IsOptional()
  @IsIn(ESTADOS_RUTA, { message: 'El estado debe ser ACTIVA o SUSPENDIDA.' })
  estado?: EstadoRuta;

  @IsOptional()
  @IsIn(TIPOS_SERVICIO, { message: 'Tipo de servicio no válido.' })
  tipoServicio?: string;
}

export interface PuntoRespuesta {
  orden: number;
  latitud: number;
  longitud: number;
  referencia: string | null;
}

export interface RutaRespuesta {
  id: number;
  nombre: string;
  descripcion: string | null;
  tipoServicio: string;
  estado: EstadoRuta;
  barrios: { id: number; nombre: string }[];
  cantidadPuntos: number;
  /** true si tiene al menos inicio y final trazados (requisito para programarla). */
  tieneRecorrido: boolean;
  /** Programaciones activas que usan la ruta. */
  programacionesActivas: number;
  /** Solo en la consulta de una ruta (GET /rutas/:id). */
  puntos?: PuntoRespuesta[];
  creadoEn: Date;
  actualizadoEn: Date;
}
