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
import type { DiaSemana } from '../../../core/utils/fechas.util.js';
import { Programacion } from './programacion.model.js';

@Table({ tableName: 'programacion_dia', timestamps: false })
export class ProgramacionDia extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column({ field: 'id_programacion_dia', type: DataType.INTEGER })
  id: number;

  @ForeignKey(() => Programacion)
  @Column({ field: 'id_programacion', type: DataType.INTEGER, allowNull: false })
  idProgramacion: number;

  // Awaited<> evita que TypeScript lea la clase antes de tiempo (importación circular).
  @BelongsTo(() => Programacion)
  programacion: Awaited<Programacion>;

  @Column({ field: 'dia_semana', type: DataType.STRING(10), allowNull: false })
  diaSemana: DiaSemana;
}
