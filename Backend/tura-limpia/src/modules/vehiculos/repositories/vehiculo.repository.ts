import { Op, WhereOptions } from 'sequelize';
import { limiteYDesplazamiento } from '../../../core/dtos/paginacion.dto.js';
import { ListarVehiculosDto } from '../dtos/vehiculo.dto.js';
import { Vehiculo } from '../models/vehiculo.model.js';

/**
 * Consultas a la tabla vehiculo. Los servicios no usan Sequelize directamente:
 * siempre pasan por aquí, así las consultas quedan en un solo lugar.
 */
export class VehiculoRepository {
  /**
   * Lista con búsqueda por placa, marca o modelo (sin distinguir mayúsculas,
   * con iLike), filtros por estado y por activo, orden por placa y paginación.
   */
  static listar(filtros: ListarVehiculosDto) {
    const where: WhereOptions = {};
    if (filtros.buscar) {
      const texto = `%${filtros.buscar.trim()}%`;
      Object.assign(where, {
        [Op.or]: [
          { placa: { [Op.iLike]: texto } },
          { marca: { [Op.iLike]: texto } },
          { modelo: { [Op.iLike]: texto } },
        ],
      });
    }
    if (filtros.estadoOperativo) Object.assign(where, { estadoOperativo: filtros.estadoOperativo });
    if (filtros.activo !== undefined) Object.assign(where, { activo: filtros.activo });

    return Vehiculo.findAndCountAll({
      where,
      order: [['placa', 'ASC']],
      ...limiteYDesplazamiento(filtros),
    });
  }

  /** Busca un vehículo por su id; devuelve null si no existe. */
  static buscarPorId(id: number) {
    return Vehiculo.findByPk(id);
  }

  /** Busca otra placa igual (sin contar el vehículo que se está editando). */
  static buscarPorPlaca(placa: string, excluirId?: number) {
    return Vehiculo.findOne({
      where: { placa, ...(excluirId ? { id: { [Op.ne]: excluirId } } : {}) },
    });
  }

  /** Inserta un vehículo nuevo en la base de datos. */
  static crear(datos: Partial<Vehiculo>) {
    return Vehiculo.create(datos);
  }
}
