import { Conductor, Ruta, Vehiculo } from '../../core/models/api.models';
import { motivoConductor, motivoRuta, motivoVehiculo } from './opciones-programacion';

describe('RF-17 en el formulario de programación', () => {
  it('deshabilita vehículos desactivados, en mantenimiento o fuera de servicio', () => {
    const v = { activo: true, estadoOperativo: 'DISPONIBLE' } as Vehiculo;
    expect(motivoVehiculo(v)).toBeNull();
    expect(motivoVehiculo({ ...v, estadoOperativo: 'EN_SERVICIO' })).toBeNull();
    expect(motivoVehiculo({ ...v, estadoOperativo: 'MANTENIMIENTO' })).toBe('en mantenimiento');
    expect(motivoVehiculo({ ...v, activo: false })).toBe('desactivado');
  });

  it('deshabilita conductores inactivos o con la licencia vencida', () => {
    const c = { estado: 'ACTIVO', licenciaVigente: true } as Conductor;
    expect(motivoConductor(c)).toBeNull();
    expect(motivoConductor({ ...c, estado: 'INACTIVO' })).toBe('inactivo');
    expect(motivoConductor({ ...c, licenciaVigente: false })).toBe('licencia vencida');
  });

  it('deshabilita rutas suspendidas o sin recorrido', () => {
    const r = { estado: 'ACTIVA', tieneRecorrido: true } as Ruta;
    expect(motivoRuta(r)).toBeNull();
    expect(motivoRuta({ ...r, estado: 'SUSPENDIDA' })).toBe('suspendida');
    expect(motivoRuta({ ...r, tieneRecorrido: false })).toBe('sin recorrido');
  });
});
