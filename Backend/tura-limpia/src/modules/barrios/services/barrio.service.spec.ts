import { ConflictException, NotFoundException } from '@nestjs/common';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MensajesError } from '../../../core/constants/mensajes-error.js';
import { BarrioRepository } from '../repositories/barrio.repository.js';
import { BarrioService, aBarrioRespuesta } from './barrio.service.js';

/** Barrio simulado: se comporta como un modelo de Sequelize con get() y update(). */
function barrioFalso(datos: Record<string, unknown> = {}) {
  const b: Record<string, unknown> = {
    id: 1,
    nombre: 'La Playita',
    descripcion: 'Sector de la isla Cascajal',
    ...datos,
  };
  b.get = (campo: string) => b[campo];
  b.update = vi.fn(async (cambios: object) => Object.assign(b, cambios));
  return b as never;
}

describe('BarrioService (RF-09)', () => {
  const servicio = new BarrioService();
  afterEach(() => vi.restoreAllMocks());

  it('registra un barrio nuevo', async () => {
    vi.spyOn(BarrioRepository, 'buscarPorNombre').mockResolvedValue(null);
    const crear = vi
      .spyOn(BarrioRepository, 'crear')
      .mockResolvedValue(barrioFalso({ nombre: 'Miramar', descripcion: null }));
    const barrio = await servicio.crear({ nombre: 'Miramar' });
    expect(crear).toHaveBeenCalledWith({
      nombre: 'Miramar',
      descripcion: null,
    });
    expect(barrio).toEqual({
      id: 1,
      nombre: 'Miramar',
      descripcion: null,
      cantidadRutas: 0,
    });
  });

  it('no permite un nombre que ya existe', async () => {
    vi.spyOn(BarrioRepository, 'buscarPorNombre').mockResolvedValue(
      barrioFalso(),
    );
    const crear = vi.spyOn(BarrioRepository, 'crear');
    await expect(servicio.crear({ nombre: 'LA PLAYITA' })).rejects.toThrow(
      new ConflictException(MensajesError.BARRIO_REPETIDO),
    );
    expect(crear).not.toHaveBeenCalled();
  });

  it('al editar, no compara el nombre contra el mismo barrio', async () => {
    vi.spyOn(BarrioRepository, 'buscarPorId').mockResolvedValue(
      barrioFalso({ id: 7 }),
    );
    const buscarPorNombre = vi
      .spyOn(BarrioRepository, 'buscarPorNombre')
      .mockResolvedValue(null);
    await servicio.actualizar(7, { nombre: 'La Playita Norte' });
    expect(buscarPorNombre).toHaveBeenCalledWith('La Playita Norte', 7);
  });

  it('al editar, rechaza el nombre de otro barrio', async () => {
    vi.spyOn(BarrioRepository, 'buscarPorId').mockResolvedValue(
      barrioFalso({ id: 7 }),
    );
    vi.spyOn(BarrioRepository, 'buscarPorNombre').mockResolvedValue(
      barrioFalso({ id: 2 }),
    );
    await expect(
      servicio.actualizar(7, { nombre: 'Bellavista' }),
    ).rejects.toThrow(new ConflictException(MensajesError.BARRIO_REPETIDO));
  });

  it('una descripción vacía se guarda como sin descripción', async () => {
    const barrio = barrioFalso();
    vi.spyOn(BarrioRepository, 'buscarPorId').mockResolvedValue(barrio);
    const respuesta = await servicio.actualizar(1, { descripcion: '' });
    expect(respuesta.descripcion).toBeNull();
  });

  it('responde 404 si el barrio no existe', async () => {
    vi.spyOn(BarrioRepository, 'buscarPorId').mockResolvedValue(null);
    await expect(servicio.obtener(99)).rejects.toThrow(
      new NotFoundException(MensajesError.BARRIO_NO_ENCONTRADO),
    );
  });

  it('muestra cuántas rutas atienden el barrio', () => {
    expect(
      aBarrioRespuesta(barrioFalso({ cantidadRutas: '2' })).cantidadRutas,
    ).toBe(2);
    expect(aBarrioRespuesta(barrioFalso()).cantidadRutas).toBe(0);
  });
});
