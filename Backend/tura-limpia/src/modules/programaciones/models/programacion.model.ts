import {
  AutoIncrement,
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  HasMany,
  Model,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import { Ruta } from '../../rutas/models/ruta.model.js';
import { Vehiculo } from '../../vehiculos/models/vehiculo.model.js';
import { Conductor } from '../../conductores/models/conductor.model.js';
import { Turno } from '../../turnos/models/turno.model.js';
import { ProgramacionDia } from './programacion-dia.model.js';

export const ESTADOS_PROGRAMACION = ['ACTIVA', 'CANCELADA', 'DESACTIVADA'] as const;
export type EstadoProgramacion = (typeof ESTADOS_PROGRAMACION)[number];

/**
 * Programación de un servicio (RF-15): una ruta con su vehículo, conductor y
 * turno, que empieza en `fecha` y se repite los días de la semana indicados.
 */
@Table({ tableName: 'programacion', timestamps: true })
export class Programacion extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column({ field: 'id_programacion', type: DataType.INTEGER })
  id: number;

  @ForeignKey(() => Ruta)
  @Column({ field: 'id_ruta', type: DataType.INTEGER, allowNull: false })
  idRuta: number;

  @BelongsTo(() => Ruta)
  ruta: Ruta;

  @ForeignKey(() => Vehiculo)
  @Column({ field: 'id_vehiculo', type: DataType.INTEGER, allowNull: false })
  idVehiculo: number;

  @BelongsTo(() => Vehiculo)
  vehiculo: Vehiculo;

  @ForeignKey(() => Conductor)
  @Column({ field: 'id_conductor', type: DataType.INTEGER, allowNull: false })
  idConductor: number;

  @BelongsTo(() => Conductor)
  conductor: Conductor;

  @ForeignKey(() => Turno)
  @Column({ field: 'id_turno', type: DataType.INTEGER, allowNull: false })
  idTurno: number;

  @BelongsTo(() => Turno)
  turno: Turno;

  /** Fecha de inicio 'AAAA-MM-DD' */
  @Column({ type: DataType.DATEONLY, allowNull: false })
  fecha: string;

  @Column({ type: DataType.STRING(15), allowNull: false })
  estado: EstadoProgramacion;

  @HasMany(() => ProgramacionDia)
  dias: ProgramacionDia[];
}
