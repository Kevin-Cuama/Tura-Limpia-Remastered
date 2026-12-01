import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { IndicadoresDashboard, PerfilAdministrador } from './dashboard.models';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private readonly http = inject(HttpClient);
  private readonly api = environment.apiUrl;

  /**
   * Perfil del administrador. Es una ruta protegida del backend,
   * así que sirve también para comprobar que el token sigue siendo válido (RF-03).
   */
  obtenerPerfil(): Observable<PerfilAdministrador> {
    return this.http.get<PerfilAdministrador>(`${this.api}/administrador/perfil`);
  }

  /** RF-19: indicadores calculados con datos reales (nada escrito a mano). */
  obtenerIndicadores(): Observable<IndicadoresDashboard> {
    return this.http.get<IndicadoresDashboard>(`${this.api}/dashboard/indicadores`);
  }
}
