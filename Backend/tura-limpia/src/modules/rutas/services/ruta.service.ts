import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { MensajesError } from '../../../core/constants/mensajes-error.js';
import { paginar } from '../../../core/dtos/paginacion.dto.js';
import { BarrioRepository } from '../../barrios/repositories/barrio.repository.js';
import {
  ActualizarRutaDto,
  CrearRutaDto,
  ListarRutasDto,
  PuntoDto,
  PuntoRespuesta,
  RutaRespuesta,
} from '../dtos/ruta.dto.js';
import { PuntoRuta } from '../models/punto-ruta.model.js';
import { Ruta } from '../models/ruta.model.js';
import { RutaRepository } from '../repositories/ruta.repository.js';

/**
 * Zona permitida para los puntos del recorrido: el municipio de Buenaventura
 * (zona urbana y rural), con un margen amplio.
 */
export const LIMITES_BUENAVENTURA = { latMin: 2.9, latMax: 4.3, lngMin: -77.7, lngMax: -76.5 };

export function aPuntoRespuesta(p: PuntoRuta): PuntoRespuesta {
  return {
    orden: p.orden,
    latitud: Number(p.latitud),
    longitud: Number(p.longitud),
    referencia: p.referencia ?? null,
  };
}

export function aRutaRespuesta(r: Ruta): RutaRespuesta {
  const cantidadPuntos = Number(r.get('cantidadPuntos') ?? r.puntos?.length ?? 0);
  return {
    id: r.id,
    nombre: r.nombre,
    descripcion: r.descripcion ?? null,
    tipoServicio: r.tipoServicio,
    estado: r.estado,
    barrios: (r.barrios ?? []).map((b) => ({ id: b.id, nombre: b.nombre })),
    cantidadPuntos,
    tieneRecorrido: cantidadPuntos >= 2,
    programacionesActivas: Number(r.get('programacionesActivas') ?? 0),
    ...(r.puntos ? { puntos: r.puntos.map(aPuntoRespuesta) } : {}),
    creadoEn: r.createdAt,
    actualizadoEn: r.updatedAt,
  };
}

/** RF-12: el recorrido tiene inicio y final, y todos los puntos están en Buenaventura. */
export function validarRecorrido(puntos: PuntoDto[]) {
  if (puntos.length < 2) throw new BadRequestException(MensajesError.RECORRIDO_MINIMO);
  const { latMin, latMax, lngMin, lngMax } = LIMITES_BUENAVENTURA;
  const fuera = puntos.some(
    (p) => p.latitud < latMin || p.latitud > latMax || p.longitud < lngMin || p.longitud > lngMax,
  );
  if (fuera) throw new BadRequestException(MensajesError.PUNTO_FUERA_DE_BUENAVENTURA);
}

/** Rutas (RF-10), su estado (RF-11) y su recorrido en el mapa (RF-12, RF-13). */
@Injectable()
export class RutaService {
  async listar(filtros: ListarRutasDto) {
    const { rows, count } = await RutaRepository.listar(filtros);
    return paginar(rows.map(aRutaRespuesta), count, filtros);
  }

  /** RF-13: la consulta incluye el recorrido para reconstruirlo en el mapa. */
  async obtener(id: number) {
    return aRutaRespuesta(await this.buscar(id, true));
  }

  async crear(datos: CrearRutaDto) {
    await this.validarNombreLibre(datos.nombre);
    if (datos.barrios) await this.validarBarrios(datos.barrios);
    if (datos.puntos && datos.puntos.length > 0) validarRecorrido(datos.puntos);

    const id = await RutaRepository.transaccion(async (t) => {
      const ruta = await RutaRepository.crear(
        {
          nombre: datos.nombre,
          descripcion: datos.descripcion || null,
          tipoServicio: datos.tipoServicio,
          estado: 'ACTIVA',
        },
        t,
      );
      await RutaRepository.reemplazarBarrios(ruta.id, datos.barrios ?? [], t);
      await RutaRepository.reemplazarPuntos(ruta.id, datos.puntos ?? [], t);
      return ruta.id;
    });
    return this.obtener(id);
  }

  async actualizar(id: number, datos: ActualizarRutaDto) {
    const ruta = await this.buscar(id);
    if (datos.nombre) await this.validarNombreLibre(datos.nombre, id);
    if (datos.barrios) await this.validarBarrios(datos.barrios);
    if (datos.puntos) validarRecorrido(datos.puntos);

    await RutaRepository.transaccion(async (t) => {
      const { barrios, puntos, ...campos } = datos;
      if (campos.descripcion !== undefined) campos.descripcion = campos.descripcion || null;
      await ruta.update(campos, { transaction: t });
      if (barrios) await RutaRepository.reemplazarBarrios(id, barrios, t);
      if (puntos) await RutaRepository.reemplazarPuntos(id, puntos, t);
    });
    return this.obtener(id);
  }

  /** RF-11: se conserva toda la información y el recorrido. */
  async suspender(id: number) {
    const ruta = await this.buscar(id);
    await ruta.update({ estado: 'SUSPENDIDA' });
    return this.obtener(id);
  }

  async activar(id: number) {
    const ruta = await this.buscar(id);
    await ruta.update({ estado: 'ACTIVA' });
    return this.obtener(id);
  }

  async asignarBarrios(id: number, barrios: number[]) {
    await this.buscar(id);
    await this.validarBarrios(barrios);
    await RutaRepository.transaccion((t) => RutaRepository.reemplazarBarrios(id, barrios, t));
    return this.obtener(id);
  }

  async obtenerRecorrido(id: number) {
    await this.buscar(id);
    const puntos = await RutaRepository.puntosDe(id);
    return { idRuta: id, puntos: puntos.map(aPuntoRespuesta) };
  }

  async guardarRecorrido(id: number, puntos: PuntoDto[]) {
    await this.buscar(id);
    validarRecorrido(puntos);
    await RutaRepository.transaccion((t) => RutaRepository.reemplazarPuntos(id, puntos, t));
    return this.obtenerRecorrido(id);
  }

  private async buscar(id: number, conPuntos = false) {
    const ruta = await RutaRepository.buscarPorId(id, conPuntos);
    if (!ruta) throw new NotFoundException(MensajesError.RUTA_NO_ENCONTRADA);
    return ruta;
  }

  private async validarNombreLibre(nombre: string, excluirId?: number) {
    if (await RutaRepository.buscarPorNombre(nombre, excluirId)) {
      throw new ConflictException(MensajesError.RUTA_REPETIDA);
    }
  }

  private async validarBarrios(ids: number[]) {
    if (new Set(ids).size !== ids.length) {
      throw new BadRequestException(MensajesError.BARRIOS_DUPLICADOS);
    }
    if (ids.length === 0) return;
    const encontrados = await BarrioRepository.buscarVarios(ids);
    if (encontrados.length !== ids.length) {
      throw new NotFoundException(MensajesError.BARRIOS_NO_ENCONTRADOS);
    }
  }
}
