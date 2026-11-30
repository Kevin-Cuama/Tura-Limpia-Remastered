import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  Conductor,
  DatosConductor,
  DatosVehiculo,
  EstadoVehiculo,
  FiltrosLista,
  ResultadoPaginado,
  Vehiculo,
} from '../models/api.models';

/** Quita los filtros vacíos y arma los parámetros de la URL. */
function parametros(filtros: FiltrosLista = {}): HttpParams {
  let params = new HttpParams();
  for (const [clave, valor] of Object.entries(filtros)) {
    if (valor !== undefined && valor !== null && valor !== '') {
      params = params.set(clave, String(valor));
    }
  }
  return params;
}

/**
 * Un servicio pequeño por cada módulo del backend. Todas las peticiones
 * llevan el token automáticamente gracias al authInterceptor.
 */
abstract class RecursoApi<T, D> {
  protected readonly http = inject(HttpClient);
  protected abstract readonly ruta: string;

  protected get url() {
    return `${environment.apiUrl}/${this.ruta}`;
  }

  listar(filtros?: FiltrosLista): Observable<ResultadoPaginado<T>> {
    return this.http.get<ResultadoPaginado<T>>(this.url, { params: parametros(filtros) });
  }

  /** Para llenar listas desplegables (máximo 100 registros, lo que permite el backend). */
  todos(filtros: FiltrosLista = {}): Observable<ResultadoPaginado<T>> {
    return this.listar({ ...filtros, paginaActual: 1, paginasRegistro: 100 });
  }

  obtener(id: number): Observable<T> {
    return this.http.get<T>(`${this.url}/${id}`);
  }

  crear(datos: D): Observable<T> {
    return this.http.post<T>(this.url, datos);
  }

  actualizar(id: number, datos: Partial<D>): Observable<T> {
    return this.http.patch<T>(`${this.url}/${id}`, datos);
  }

  protected accion(id: number, accion: string, cuerpo: object = {}): Observable<T> {
    return this.http.patch<T>(`${this.url}/${id}/${accion}`, cuerpo);
  }
}

@Injectable({ providedIn: 'root' })
export class VehiculosApi extends RecursoApi<Vehiculo, DatosVehiculo> {
  protected readonly ruta = 'vehiculos';
  cambiarEstado(id: number, estadoOperativo: EstadoVehiculo) {
    return this.accion(id, 'estado', { estadoOperativo });
  }
  desactivar(id: number) {
    return this.accion(id, 'desactivar');
  }
  activar(id: number) {
    return this.accion(id, 'activar');
  }
}

@Injectable({ providedIn: 'root' })
export class ConductoresApi extends RecursoApi<Conductor, DatosConductor> {
  protected readonly ruta = 'conductores';
  desactivar(id: number) {
    return this.accion(id, 'desactivar');
  }
  activar(id: number) {
    return this.accion(id, 'activar');
  }
}
