import { ConflictException, NotFoundException } from '@nestjs/common';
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

describe('ConductorService: edición y consultas (RF-07, RF-08)', () => {
  const servicio = new ConductorService();
  afterEach(() => vi.restoreAllMocks());

  it('al editar, no compara el documento ni la licencia contra el mismo conductor', async () => {
    vi.spyOn(ConductorRepository, 'buscarPorId').mockResolvedValue(conductorFalso({ id: 4 }));
    const buscarPorCampo = vi.spyOn(ConductorRepository, 'buscarPorCampo').mockResolvedValue(null);
    await servicio.actualizar(4, { numeroDocumento: '1234567', numeroLicencia: 'LIC1234567' });
    expect(buscarPorCampo).toHaveBeenCalledWith('numeroDocumento', '1234567', 4);
    expect(buscarPorCampo).toHaveBeenCalledWith('numeroLicencia', 'LIC1234567', 4);
  });

  it('al editar, rechaza el documento de otro conductor', async () => {
    vi.spyOn(ConductorRepository, 'buscarPorId').mockResolvedValue(conductorFalso({ id: 4 }));
    vi.spyOn(ConductorRepository, 'buscarPorCampo').mockImplementation(async (campo) =>
      campo === 'numeroDocumento' ? conductorFalso({ id: 9 }) : null,
    );
    await expect(servicio.actualizar(4, { numeroDocumento: '1111000001' })).rejects.toThrow(
      new ConflictException(MensajesError.DOCUMENTO_REPETIDO),
    );
  });

  it('al editar, rechaza la licencia de otro conductor', async () => {
    vi.spyOn(ConductorRepository, 'buscarPorId').mockResolvedValue(conductorFalso({ id: 4 }));
    vi.spyOn(ConductorRepository, 'buscarPorCampo').mockImplementation(async (campo) =>
      campo === 'numeroLicencia' ? conductorFalso({ id: 9 }) : null,
    );
    await expect(servicio.actualizar(4, { numeroLicencia: '1111000002' })).rejects.toThrow(
      new ConflictException(MensajesError.LICENCIA_REPETIDA),
    );
  });

  it('si solo cambia el nombre, no revisa documento ni licencia', async () => {
    vi.spyOn(ConductorRepository, 'buscarPorId').mockResolvedValue(conductorFalso());
    const buscarPorCampo = vi.spyOn(ConductorRepository, 'buscarPorCampo');
    const respuesta = await servicio.actualizar(1, { nombres: 'Pedro José' });
    expect(buscarPorCampo).not.toHaveBeenCalled();
    expect(respuesta.nombreCompleto).toBe('Pedro José Sinisterra');
  });

  it('respeta el estado inactivo si se registra así', async () => {
    vi.spyOn(ConductorRepository, 'buscarPorCampo').mockResolvedValue(null);
    const crear = vi
      .spyOn(ConductorRepository, 'crear')
      .mockResolvedValue(conductorFalso({ estado: 'INACTIVO' }));
    await servicio.crear({ ...nuevo, estado: 'INACTIVO' });
    expect(crear).toHaveBeenCalledWith(expect.objectContaining({ estado: 'INACTIVO' }));
  });

  it('responde 404 si el conductor no existe', async () => {
    vi.spyOn(ConductorRepository, 'buscarPorId').mockResolvedValue(null);
    await expect(servicio.obtener(99)).rejects.toThrow(
      new NotFoundException(MensajesError.CONDUCTOR_NO_ENCONTRADO),
    );
  });

  it('lista con el nombre completo y los datos de paginación', async () => {
    vi.spyOn(ConductorRepository, 'listar').mockResolvedValue({
      rows: [conductorFalso()],
      count: 12,
    } as never);
    const resultado = await servicio.listar({ paginaActual: 2, paginasRegistro: 10 });
    expect(resultado.datos[0].nombreCompleto).toBe('Pedro Pablo Sinisterra');
    expect(resultado).toMatchObject({ total: 12, paginaActual: 2, paginasRegistro: 10, totalPaginas: 2 });
  });
});
