import {
  AutoIncrement,
  Column,
  DataType,
  ForeignKey,
  Model,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import { Barrio } from '../../barrios/models/barrio.model.js';
import { Ruta } from './ruta.model.js';

/** Barrios que atiende cada ruta (muchos a muchos). */
@Table({ tableName: 'ruta_barrio', timestamps: false })
export class RutaBarrio extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column({ field: 'id_ruta_barrio', type: DataType.INTEGER })
  id: number;

  @ForeignKey(() => Ruta)
  @Column({ field: 'id_ruta', type: DataType.INTEGER, allowNull: false })
  idRuta: number;

  @ForeignKey(() => Barrio)
  @Column({ field: 'id_barrio', type: DataType.INTEGER, allowNull: false })
  idBarrio: number;
}
