import {
  AutoIncrement,
  BelongsToMany,
  Column,
  DataType,
  HasMany,
  Model,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import { Barrio } from '../../barrios/models/barrio.model.js';
import { RutaBarrio } from './ruta-barrio.model.js';
import { PuntoRuta } from './punto-ruta.model.js';

export const ESTADOS_RUTA = ['ACTIVA', 'SUSPENDIDA'] as const;
export type EstadoRuta = (typeof ESTADOS_RUTA)[number];

/** Tipos de servicio que presta una ruta (RF-10). */
export const TIPOS_SERVICIO = [
  'Recolección domiciliaria',
  'Barrido',
  'Recolección selectiva',
  'Recolección de escombros',
] as const;

@Table({ tableName: 'ruta', timestamps: true })
export class Ruta extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column({ field: 'id_ruta', type: DataType.INTEGER })
  id: number;

  @Column({ type: DataType.STRING(100), allowNull: false })
  nombre: string;

  @Column({ type: DataType.TEXT, allowNull: true })
  descripcion: string | null;

  @Column({ field: 'tipo_servicio', type: DataType.STRING(50), allowNull: false })
  tipoServicio: string;

  @Column({ type: DataType.STRING(15), allowNull: false })
  estado: EstadoRuta;

  @BelongsToMany(() => Barrio, () => RutaBarrio)
  barrios: Barrio[];

  @HasMany(() => PuntoRuta)
  puntos: PuntoRuta[];
}
