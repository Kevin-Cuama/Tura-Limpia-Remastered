import { AutoIncrement, Column, DataType, Model, PrimaryKey, Table } from 'sequelize-typescript';

@Table({ tableName: 'barrio', timestamps: false })
export class Barrio extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column({ field: 'id_barrio', type: DataType.INTEGER })
  id: number;

  @Column({ type: DataType.STRING(100), allowNull: false })
  nombre: string;

  @Column({ type: DataType.STRING(255), allowNull: true })
  descripcion: string | null;
}
