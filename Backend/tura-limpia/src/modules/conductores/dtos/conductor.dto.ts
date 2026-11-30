import { PartialType } from '@nestjs/mapped-types';
import { IsDateString, IsIn, IsNotEmpty, IsOptional, IsString, Matches, MaxLength } from 'class-validator';
import { PaginacionDto } from '../../../core/dtos/paginacion.dto.js';
import { Normalizar, Recortar } from '../../../core/utils/transformaciones.util.js';
import {
  CATEGORIAS_LICENCIA,
  ESTADOS_CONDUCTOR,
  type CategoriaLicencia,
  type EstadoConductor,
} from '../models/conductor.model.js';

export class CrearConductorDto {
  @Recortar()
  @MaxLength(100, { message: 'Los nombres admiten máximo 100 caracteres.' })
  @IsNotEmpty({ message: 'Los nombres son obligatorios.' })
  @IsString({ message: 'Los nombres son obligatorios.' })
  nombres: string;

  @Recortar()
  @MaxLength(100, { message: 'Los apellidos admiten máximo 100 caracteres.' })
  @IsNotEmpty({ message: 'Los apellidos son obligatorios.' })
  @IsString({ message: 'Los apellidos son obligatorios.' })
  apellidos: string;

  @Normalizar()
  @Matches(/^\d{5,15}$/, { message: 'El número de documento debe tener entre 5 y 15 dígitos.' })
  @IsString({ message: 'El número de documento es obligatorio.' })
  numeroDocumento: string;

  @Normalizar()
  @Matches(/^[A-Z0-9]{5,20}$/, {
    message: 'El número de licencia debe tener entre 5 y 20 letras o números.',
  })
  @IsString({ message: 'El número de licencia es obligatorio.' })
  numeroLicencia: string;

  @Normalizar()
  @IsIn(CATEGORIAS_LICENCIA, {
    message: `La categoría de la licencia debe ser una de: ${CATEGORIAS_LICENCIA.join(', ')}.`,
  })
  categoriaLicencia: CategoriaLicencia;

  @IsDateString(
    { strict: true },
    { message: 'La fecha de vencimiento de la licencia debe tener el formato AAAA-MM-DD.' },
  )
  vencimientoLicencia: string;

  @IsOptional()
  @IsIn(ESTADOS_CONDUCTOR, { message: 'El estado debe ser ACTIVO o INACTIVO.' })
  estado?: EstadoConductor;
}

export class ActualizarConductorDto extends PartialType(CrearConductorDto) {}

export class ListarConductoresDto extends PaginacionDto {
  @IsOptional()
  @IsIn(ESTADOS_CONDUCTOR, { message: 'El estado debe ser ACTIVO o INACTIVO.' })
  estado?: EstadoConductor;
}

export interface ConductorRespuesta {
  id: number;
  nombres: string;
  apellidos: string;
  nombreCompleto: string;
  numeroDocumento: string;
  numeroLicencia: string;
  categoriaLicencia: CategoriaLicencia;
  vencimientoLicencia: string;
  /** false si la licencia ya venció (a la fecha de hoy en Colombia). */
  licenciaVigente: boolean;
  estado: EstadoConductor;
  creadoEn: Date;
  actualizadoEn: Date;
}
