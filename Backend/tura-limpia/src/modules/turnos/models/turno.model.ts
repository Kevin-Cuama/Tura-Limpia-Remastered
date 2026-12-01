import { AutoIncrement, Column, DataType, Model, PrimaryKey, Table } from 'sequelize-typescript';

@Table({ tableName: 'turno', timestamps: false })
export class Turno extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column({ field: 'id_turno', type: DataType.INTEGER })
  id: number;

  @Column({ type: DataType.STRING(50), allowNull: false })
  nombre: string;

  /** 'HH:mm:ss' tal como lo devuelve PostgreSQL */
  @Column({ field: 'hora_inicio', type: DataType.TIME, allowNull: false })
  horaInicio: string;

  @Column({ field: 'hora_fin', type: DataType.TIME, allowNull: false })
  horaFin: string;
}
