import { BadRequestException, ConflictException, NotFoundException } from '@nestjs/common';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MensajesError } from '../../../core/constants/mensajes-error.js';
import { BarrioRepository } from '../../barrios/repositories/barrio.repository.js';
import { RutaRepository } from '../repositories/ruta.repository.js';
import { RutaService, aRutaRespuesta, validarRecorrido } from './ruta.service.js';

describe('Recorrido de la ruta (RF-12)', () => {
  const muelle = { latitud: 3.8871, longitud: -77.059 };
  const parque = { latitud: 3.8833, longitud: -77.0667 };

  it('acepta un recorrido con inicio y final en Buenaventura', () => {
    expect(() => validarRecorrido([parque, muelle])).not.toThrow();
  });

  it('exige al menos dos puntos', () => {
    expect(() => validarRecorrido([parque])).toThrow(
      new BadRequestException(MensajesError.RECORRIDO_MINIMO),
    );
  });

  it('rechaza puntos fuera de Buenaventura (por ejemplo, Bogotá)', () => {
    expect(() => validarRecorrido([parque, { latitud: 4.711, longitud: -74.072 }])).toThrow(
      new BadRequestException(MensajesError.PUNTO_FUERA_DE_BUENAVENTURA),
    );
  });
});

/** Ruta simulada con su recorrido: se comporta como un modelo de Sequelize. */
function rutaFalsa(datos: Record<string, unknown> = {}) {
  const r: Record<string, unknown> = {
    id: 1,
    nombre: 'Ruta Centro',
    descripcion: 'Recorrido por el centro',
    tipoServicio: 'Recolección domiciliaria',
    estado: 'ACTIVA',
    barrios: [{ id: 3, nombre: 'Cascajal' }],
    puntos: [
      { orden: 1, latitud: '3.8833', longitud: '-77.0667', referencia: null },
      { orden: 2, latitud: '3.8871', longitud: '-77.0590', referencia: null },
    ],
    ...datos,
  };
  r.get = (campo: string) => r[campo];
  r.update = vi.fn(async (cambios: object) => Object.assign(r, cambios));
  return r as never;
}

describe('RutaService: estado, barrios y validaciones (RF-10, RF-11)', () => {
  const servicio = new RutaService();
  afterEach(() => vi.restoreAllMocks());

  it('suspende la ruta y conserva sus barrios y su recorrido', async () => {
    const ruta = rutaFalsa();
    vi.spyOn(RutaRepository, 'buscarPorId').mockResolvedValue(ruta);
    const respuesta = await servicio.suspender(1);
    expect(respuesta.estado).toBe('SUSPENDIDA');
    expect(respuesta.barrios).toEqual([{ id: 3, nombre: 'Cascajal' }]);
    expect(respuesta.cantidadPuntos).toBe(2);
    expect(respuesta.tieneRecorrido).toBe(true);
  });

  it('reactiva una ruta suspendida', async () => {
    vi.spyOn(RutaRepository, 'buscarPorId').mockResolvedValue(rutaFalsa({ estado: 'SUSPENDIDA' }));
    expect((await servicio.activar(1)).estado).toBe('ACTIVA');
  });

  it('no acepta el mismo barrio dos veces', async () => {
    vi.spyOn(RutaRepository, 'buscarPorId').mockResolvedValue(rutaFalsa());
    await expect(servicio.asignarBarrios(1, [3, 3])).rejects.toThrow(
      new BadRequestException(MensajesError.BARRIOS_DUPLICADOS),
    );
  });

  it('responde 404 si algún barrio no existe', async () => {
    vi.spyOn(RutaRepository, 'buscarPorId').mockResolvedValue(rutaFalsa());
    vi.spyOn(BarrioRepository, 'buscarVarios').mockResolvedValue([{ id: 3 }] as never);
    await expect(servicio.asignarBarrios(1, [3, 999])).rejects.toThrow(
      new NotFoundException(MensajesError.BARRIOS_NO_ENCONTRADOS),
    );
  });

  it('no crea una ruta con un nombre que ya existe', async () => {
    vi.spyOn(RutaRepository, 'buscarPorNombre').mockResolvedValue(rutaFalsa());
    const transaccion = vi.spyOn(RutaRepository, 'transaccion');
    await expect(
      servicio.crear({ nombre: 'Ruta Centro', tipoServicio: 'Barrido' }),
    ).rejects.toThrow(new ConflictException(MensajesError.RUTA_REPETIDA));
    expect(transaccion).not.toHaveBeenCalled();
  });

  it('no guarda un recorrido de un solo punto', async () => {
    vi.spyOn(RutaRepository, 'buscarPorId').mockResolvedValue(rutaFalsa());
    const transaccion = vi.spyOn(RutaRepository, 'transaccion');
    await expect(
      servicio.guardarRecorrido(1, [{ latitud: 3.8833, longitud: -77.0667 }]),
    ).rejects.toThrow(new BadRequestException(MensajesError.RECORRIDO_MINIMO));
    expect(transaccion).not.toHaveBeenCalled();
  });

  it('responde 404 si la ruta no existe', async () => {
    vi.spyOn(RutaRepository, 'buscarPorId').mockResolvedValue(null);
    await expect(servicio.suspender(99)).rejects.toThrow(
      new NotFoundException(MensajesError.RUTA_NO_ENCONTRADA),
    );
  });

  it('una ruta con menos de dos puntos queda "sin recorrido"', () => {
    const respuesta = aRutaRespuesta(rutaFalsa({ puntos: [], cantidadPuntos: 1 }));
    expect(respuesta.tieneRecorrido).toBe(false);
  });
});
