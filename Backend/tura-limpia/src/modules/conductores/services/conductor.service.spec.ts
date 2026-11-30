import { ConflictException } from '@nestjs/common';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MensajesError } from '../../../core/constants/mensajes-error.js';
import { ConductorRepository } from '../repositories/conductor.repository.js';
import { ConductorService, aConductorRespuesta } from './conductor.service.js';

const nuevo = {
  nombres: 'Pedro Pablo',
  apellidos: 'Sinisterra',
  numeroDocumento: '1234567',
  numeroLicencia: 'LIC1234567',
  categoriaLicencia: 'C2' as const,
  vencimientoLicencia: '2030-05-01',
};

function conductorFalso(datos: Record<string, unknown> = {}) {
  const c: Record<string, unknown> = { id: 1, ...nuevo, estado: 'ACTIVO', ...datos };
  c.update = vi.fn(async (cambios: object) => Object.assign(c, cambios));
  return c as never;
}

describe('ConductorService (RF-07, RF-08)', () => {
  const servicio = new ConductorService();
  afterEach(() => vi.restoreAllMocks());

  it('registra un conductor activo', async () => {
    vi.spyOn(ConductorRepository, 'buscarPorCampo').mockResolvedValue(null);
    const crear = vi.spyOn(ConductorRepository, 'crear').mockResolvedValue(conductorFalso());
    await servicio.crear(nuevo);
    expect(crear).toHaveBeenCalledWith(expect.objectContaining({ estado: 'ACTIVO' }));
  });

  it('no permite un número de documento repetido', async () => {
    vi.spyOn(ConductorRepository, 'buscarPorCampo').mockImplementation(async (campo) =>
      campo === 'numeroDocumento' ? conductorFalso({ id: 2 }) : null,
    );
    await expect(servicio.crear(nuevo)).rejects.toThrow(
      new ConflictException(MensajesError.DOCUMENTO_REPETIDO),
    );
  });

  it('no permite un número de licencia repetido', async () => {
    vi.spyOn(ConductorRepository, 'buscarPorCampo').mockImplementation(async (campo) =>
      campo === 'numeroLicencia' ? conductorFalso({ id: 2 }) : null,
    );
    await expect(servicio.crear(nuevo)).rejects.toThrow(
      new ConflictException(MensajesError.LICENCIA_REPETIDA),
    );
  });

  it('desactiva y vuelve a activar', async () => {
    vi.spyOn(ConductorRepository, 'buscarPorId').mockResolvedValue(conductorFalso());
    expect((await servicio.desactivar(1)).estado).toBe('INACTIVO');
    expect((await servicio.activar(1)).estado).toBe('ACTIVO');
  });

  it('indica si la licencia está vencida', () => {
    expect(aConductorRespuesta(conductorFalso({ vencimientoLicencia: '2020-01-01' })).licenciaVigente).toBe(false);
    expect(aConductorRespuesta(conductorFalso({ vencimientoLicencia: '2099-01-01' })).licenciaVigente).toBe(true);
  });
});
