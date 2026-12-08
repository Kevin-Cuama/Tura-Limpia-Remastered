import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ProgramacionesApi, RutasApi, VehiculosApi } from './api.service';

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

  it('guarda el recorrido completo con PUT /rutas/:id/recorrido', () => {
    const puntos = [
      { latitud: 3.88, longitud: -77.03 },
      { latitud: 3.885, longitud: -77.025 },
    ];
    TestBed.inject(RutasApi).guardarRecorrido(1, puntos).subscribe();
    const peticion = http.expectOne('/api/v1/rutas/1/recorrido');
    expect(peticion.request.method).toBe('PUT');
    expect(peticion.request.body).toEqual({ puntos });
    peticion.flush({ idRuta: 1, puntos });
  });

  it('consulta los servicios del día con sus filtros', () => {
    TestBed.inject(ProgramacionesApi)
      .serviciosDelDia({ fecha: '2026-12-01', idRuta: '', idConductor: 3, idVehiculo: '' })
      .subscribe();
    const peticion = http.expectOne((r) => r.url === '/api/v1/dashboard/servicios-del-dia');
    expect(peticion.request.params.keys()).toEqual(['fecha', 'idConductor']);
    peticion.flush({ fecha: '2026-12-01', diaSemana: 'MARTES', total: 0, servicios: [] });
  });
});
