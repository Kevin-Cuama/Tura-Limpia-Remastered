import { Op, Transaction, WhereOptions, literal } from 'sequelize';
import { limiteYDesplazamiento } from '../../../core/dtos/paginacion.dto.js';
import { DiaSemana, diaDeLaSemana } from '../../../core/utils/fechas.util.js';
import { Conductor } from '../../conductores/models/conductor.model.js';
import { Ruta } from '../../rutas/models/ruta.model.js';
import { Turno } from '../../turnos/models/turno.model.js';
import { Vehiculo } from '../../vehiculos/models/vehiculo.model.js';
import { ListarProgramacionesDto } from '../dtos/programacion.dto.js';
import { ProgramacionDia } from '../models/programacion-dia.model.js';
import { Programacion } from '../models/programacion.model.js';

const CANTIDAD_PUNTOS = literal(
  '(SELECT COUNT(*)::int FROM punto_ruta p WHERE p.id_ruta = "ruta"."id_ruta")',
);

/** Todo lo que se necesita para mostrar o validar una programación. */
const RELACIONES = [
  { model: Ruta, attributes: ['id', 'nombre', 'estado', 'tipoServicio', [CANTIDAD_PUNTOS, 'cantidadPuntos']] },
  { model: Vehiculo },
  { model: Conductor },
  { model: Turno },
  { model: ProgramacionDia, attributes: ['diaSemana'] },
] as const;

/** Programaciones con servicio en `fecha`: ya empezaron y ese día de la semana está incluido. */
function condicionFecha(fecha: string): WhereOptions {
  const dia = diaDeLaSemana(fecha);
  return {
    fecha: { [Op.lte]: fecha },
    [Op.and]: [
      literal(
        `EXISTS (SELECT 1 FROM programacion_dia pd WHERE pd.id_programacion = "Programacion"."id_programacion" AND pd.dia_semana = '${dia}')`,
      ),
    ],
  };
}

export interface FiltrosProgramacion {
  fecha?: string;
  idRuta?: number;
  idConductor?: number;
  idVehiculo?: number;
  estado?: string;
}

function armarFiltros(f: FiltrosProgramacion): WhereOptions {
  return {
    ...(f.fecha ? condicionFecha(f.fecha) : {}),
    ...(f.idRuta ? { idRuta: f.idRuta } : {}),
    ...(f.idConductor ? { idConductor: f.idConductor } : {}),
    ...(f.idVehiculo ? { idVehiculo: f.idVehiculo } : {}),
    ...(f.estado ? { estado: f.estado } : {}),
  };
}

export class ProgramacionRepository {
  static listar(filtros: ListarProgramacionesDto) {
    return Programacion.findAndCountAll({
      where: armarFiltros(filtros),
      include: RELACIONES as never,
      distinct: true,
      order: [
        ['fecha', 'DESC'],
        ['id', 'DESC'],
      ],
      ...limiteYDesplazamiento(filtros),
    });
  }

  /** RF-20: programaciones activas con servicio en la fecha, ordenadas por hora. */
  static delDia(filtros: FiltrosProgramacion & { fecha: string }) {
    return Programacion.findAll({
      where: armarFiltros({ ...filtros, estado: 'ACTIVA' }),
      include: RELACIONES as never,
      order: [
        [{ model: Turno, as: 'turno' }, 'horaInicio', 'ASC'],
        [{ model: Ruta, as: 'ruta' }, 'nombre', 'ASC'],
      ],
    });
  }

  static buscarPorId(id: number) {
    return Programacion.findByPk(id, { include: RELACIONES as never });
  }

  /** Programaciones activas que usan el vehículo o el conductor (para RF-18). */
  static activasDeRecursos(idVehiculo: number, idConductor: number) {
    return Programacion.findAll({
      where: { estado: 'ACTIVA', [Op.or]: [{ idVehiculo }, { idConductor }] },
      include: RELACIONES as never,
    });
  }

  static transaccion<T>(trabajo: (t: Transaction) => Promise<T>) {
    return Programacion.sequelize!.transaction(trabajo);
  }

  static crear(datos: Partial<Programacion>, transaction: Transaction) {
    return Programacion.create(datos, { transaction });
  }

  static async reemplazarDias(idProgramacion: number, dias: DiaSemana[], transaction: Transaction) {
    await ProgramacionDia.destroy({ where: { idProgramacion }, transaction });
    await ProgramacionDia.bulkCreate(
      dias.map((diaSemana) => ({ idProgramacion, diaSemana })),
      { transaction },
    );
  }

  static contarActivas() {
    return Programacion.count({ where: { estado: 'ACTIVA' } });
  }

  static contarDelDia(fecha: string) {
    return Programacion.count({ where: armarFiltros({ fecha, estado: 'ACTIVA' }) });
  }

  static async contarRutasProgramadas() {
    return Programacion.count({
      where: { estado: 'ACTIVA' },
      distinct: true,
      col: 'idRuta',
    });
  }
}
