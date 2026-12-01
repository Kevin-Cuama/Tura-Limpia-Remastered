import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ConductoresApi, VehiculosApi } from './api.service';

describe('Servicios de la API', () => {
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('lista vehículos con paginación y omite los filtros vacíos', () => {
    TestBed.inject(VehiculosApi)
      .listar({ paginaActual: 2, paginasRegistro: 10, buscar: '', estadoOperativo: 'MANTENIMIENTO' })
      .subscribe();
    const peticion = http.expectOne((r) => r.url === '/api/v1/vehiculos');
    expect(peticion.request.params.get('paginaActual')).toBe('2');
    expect(peticion.request.params.get('estadoOperativo')).toBe('MANTENIMIENTO');
    expect(peticion.request.params.has('buscar')).toBe(false);
    peticion.flush({ datos: [], total: 0, paginaActual: 2, paginasRegistro: 10, totalPaginas: 1 });
  });

  it('cambia el estado operativo con PATCH /vehiculos/:id/estado', () => {
    TestBed.inject(VehiculosApi).cambiarEstado(4, 'MANTENIMIENTO').subscribe();
    const peticion = http.expectOne('/api/v1/vehiculos/4/estado');
    expect(peticion.request.method).toBe('PATCH');
    expect(peticion.request.body).toEqual({ estadoOperativo: 'MANTENIMIENTO' });
    peticion.flush({});
  });

  it('desactiva un conductor con PATCH /conductores/:id/desactivar', () => {
    TestBed.inject(ConductoresApi).desactivar(2).subscribe();
    const peticion = http.expectOne('/api/v1/conductores/2/desactivar');
    expect(peticion.request.method).toBe('PATCH');
    peticion.flush({});
  });
});
