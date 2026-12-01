import { Op, Transaction, WhereOptions, col, fn, literal, where as condicion } from 'sequelize';
import { limiteYDesplazamiento } from '../../../core/dtos/paginacion.dto.js';
import { Barrio } from '../../barrios/models/barrio.model.js';
import { ListarRutasDto, PuntoDto } from '../dtos/ruta.dto.js';
import { PuntoRuta } from '../models/punto-ruta.model.js';
import { RutaBarrio } from '../models/ruta-barrio.model.js';
import { Ruta } from '../models/ruta.model.js';

const CONTEOS: [ReturnType<typeof literal>, string][] = [
  [
    literal('(SELECT COUNT(*)::int FROM punto_ruta p WHERE p.id_ruta = "Ruta"."id_ruta")'),
    'cantidadPuntos',
  ],
  [
    literal(
      `(SELECT COUNT(*)::int FROM programacion pr WHERE pr.id_ruta = "Ruta"."id_ruta" AND pr.estado = 'ACTIVA')`,
    ),
    'programacionesActivas',
  ],
];

const BARRIOS = {
  model: Barrio,
  attributes: ['id', 'nombre'],
  through: { attributes: [] },
};

export class RutaRepository {
  static listar(filtros: ListarRutasDto) {
    const where: WhereOptions = {};
    if (filtros.buscar) {
      const texto = `%${filtros.buscar.trim()}%`;
      Object.assign(where, {
        [Op.or]: [{ nombre: { [Op.iLike]: texto } }, { descripcion: { [Op.iLike]: texto } }],
      });
    }
    if (filtros.estado) Object.assign(where, { estado: filtros.estado });
    if (filtros.tipoServicio) Object.assign(where, { tipoServicio: filtros.tipoServicio });

    return Ruta.findAndCountAll({
      where,
      attributes: { include: CONTEOS },
      include: [BARRIOS],
      distinct: true,
      order: [
        ['nombre', 'ASC'],
        [{ model: Barrio, as: 'barrios' }, 'nombre', 'ASC'],
      ],
      ...limiteYDesplazamiento(filtros),
    });
  }

  static buscarPorId(id: number, conPuntos = false, transaction?: Transaction) {
    return Ruta.findByPk(id, {
      attributes: { include: CONTEOS },
      include: [BARRIOS, ...(conPuntos ? [{ model: PuntoRuta }] : [])],
      order: [
        [{ model: Barrio, as: 'barrios' }, 'nombre', 'ASC'],
        ...(conPuntos ? ([[{ model: PuntoRuta, as: 'puntos' }, 'orden', 'ASC']] as const) : []),
      ] as never,
      transaction,
    });
  }

  static buscarPorNombre(nombre: string, excluirId?: number) {
    return Ruta.findOne({
      where: {
        [Op.and]: [
          condicion(fn('lower', col('nombre')), nombre.toLowerCase()),
          ...(excluirId ? [{ id: { [Op.ne]: excluirId } }] : []),
        ],
      },
    });
  }

  static transaccion<T>(trabajo: (t: Transaction) => Promise<T>) {
    return Ruta.sequelize!.transaction(trabajo);
  }

  static crear(datos: Partial<Ruta>, transaction: Transaction) {
    return Ruta.create(datos, { transaction });
  }

  /** Reemplaza los barrios de la ruta por la lista recibida. */
  static async reemplazarBarrios(idRuta: number, barrios: number[], transaction: Transaction) {
    await RutaBarrio.destroy({ where: { idRuta }, transaction });
    if (barrios.length > 0) {
      await RutaBarrio.bulkCreate(
        barrios.map((idBarrio) => ({ idRuta, idBarrio })),
        { transaction },
      );
    }
  }

  /** Reemplaza el recorrido completo: el orden sale de la posición en la lista. */
  static async reemplazarPuntos(idRuta: number, puntos: PuntoDto[], transaction: Transaction) {
    await PuntoRuta.destroy({ where: { idRuta }, transaction });
    if (puntos.length > 0) {
      await PuntoRuta.bulkCreate(
        puntos.map((p, i) => ({
          idRuta,
          orden: i + 1,
          latitud: p.latitud,
          longitud: p.longitud,
          referencia: p.referencia || null,
        })),
        { transaction },
      );
    }
  }

  static puntosDe(idRuta: number) {
    return PuntoRuta.findAll({ where: { idRuta }, order: [['orden', 'ASC']] });
  }
}
