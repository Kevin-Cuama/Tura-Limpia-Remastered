import {
  AutoIncrement,
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import { Ruta } from './ruta.model.js';

/** Un punto del recorrido de una ruta en el mapa (RF-12, RF-13). */
@Table({ tableName: 'punto_ruta', timestamps: false })
export class PuntoRuta extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column({ field: 'id_punto', type: DataType.INTEGER })
  id: number;

  @ForeignKey(() => Ruta)
  @Column({ field: 'id_ruta', type: DataType.INTEGER, allowNull: false })
  idRuta: number;

  // Awaited<> evita que TypeScript lea la clase antes de tiempo (importación circular).
  @BelongsTo(() => Ruta)
  ruta: Awaited<Ruta>;

  /** 1 = inicio del recorrido; el mayor = final. */
  @Column({ type: DataType.INTEGER, allowNull: false })
  orden: number;

  // PostgreSQL devuelve DECIMAL como texto; el servicio lo convierte a número.
  @Column({ type: DataType.DECIMAL(10, 7), allowNull: false })
  latitud: string | number;

  @Column({ type: DataType.DECIMAL(10, 7), allowNull: false })
  longitud: string | number;

  @Column({ type: DataType.STRING(255), allowNull: true })
  referencia: string | null;
}
