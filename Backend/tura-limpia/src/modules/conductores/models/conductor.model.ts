import { AutoIncrement, Column, DataType, Model, PrimaryKey, Table } from 'sequelize-typescript';

/** Categorías de licencia vigentes en Colombia (coinciden con el CHECK de la migración). */
export const CATEGORIAS_LICENCIA = ['A1', 'A2', 'B1', 'B2', 'B3', 'C1', 'C2', 'C3'] as const;
export type CategoriaLicencia = (typeof CATEGORIAS_LICENCIA)[number];

export const ESTADOS_CONDUCTOR = ['ACTIVO', 'INACTIVO'] as const;
export type EstadoConductor = (typeof ESTADOS_CONDUCTOR)[number];

@Table({ tableName: 'conductor', timestamps: true })
export class Conductor extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column({ field: 'id_conductor', type: DataType.INTEGER })
  id: number;

  @Column({ type: DataType.STRING(100), allowNull: false })
  nombres: string;

  @Column({ type: DataType.STRING(100), allowNull: false })
  apellidos: string;

  @Column({ field: 'numero_documento', type: DataType.STRING(20), allowNull: false })
  numeroDocumento: string;

  @Column({ field: 'numero_licencia', type: DataType.STRING(20), allowNull: false })
  numeroLicencia: string;

  @Column({ field: 'categoria_licencia', type: DataType.STRING(2), allowNull: false })
  categoriaLicencia: CategoriaLicencia;

  /** 'AAAA-MM-DD' */
  @Column({ field: 'vencimiento_licencia', type: DataType.DATEONLY, allowNull: false })
  vencimientoLicencia: string;

  @Column({ type: DataType.STRING(10), allowNull: false })
  estado: EstadoConductor;
}
