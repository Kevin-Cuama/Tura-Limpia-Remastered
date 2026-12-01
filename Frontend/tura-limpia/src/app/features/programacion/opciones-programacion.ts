import { Injectable, inject, signal } from '@angular/core';
import { forkJoin } from 'rxjs';
import { Conductor, Ruta, Turno, Vehiculo } from '../../core/models/api.models';
import { ConductoresApi, RutasApi, TurnosApi, VehiculosApi } from '../../core/services/api.service';

/**
 * Carga una sola vez las listas que usan los filtros y el formulario de
 * programación (rutas, vehículos, conductores y turnos).
 */
@Injectable({ providedIn: 'root' })
export class OpcionesProgramacion {
  private readonly rutasApi = inject(RutasApi);
  private readonly vehiculosApi = inject(VehiculosApi);
  private readonly conductoresApi = inject(ConductoresApi);
  private readonly turnosApi = inject(TurnosApi);

  readonly rutas = signal<Ruta[]>([]);
  readonly vehiculos = signal<Vehiculo[]>([]);
  readonly conductores = signal<Conductor[]>([]);
  readonly turnos = signal<Turno[]>([]);

  cargar() {
    return forkJoin({
      rutas: this.rutasApi.todos(),
      vehiculos: this.vehiculosApi.todos(),
      conductores: this.conductoresApi.todos(),
      turnos: this.turnosApi.listar(),
    }).subscribe(({ rutas, vehiculos, conductores, turnos }) => {
      this.rutas.set(rutas.datos);
      this.vehiculos.set(vehiculos.datos);
      this.conductores.set(conductores.datos);
      this.turnos.set(turnos);
    });
  }
}

/** RF-17 en el navegador: por qué no se puede elegir una opción (o null si sí se puede). */
export function motivoRuta(r: Ruta): string | null {
  if (r.estado !== 'ACTIVA') return 'suspendida';
  if (!r.tieneRecorrido) return 'sin recorrido';
  return null;
}

export function motivoVehiculo(v: Vehiculo): string | null {
  if (!v.activo) return 'desactivado';
  if (v.estadoOperativo === 'MANTENIMIENTO') return 'en mantenimiento';
  if (v.estadoOperativo === 'FUERA_DE_SERVICIO') return 'fuera de servicio';
  return null;
}

export function motivoConductor(c: Conductor): string | null {
  if (c.estado !== 'ACTIVO') return 'inactivo';
  if (!c.licenciaVigente) return 'licencia vencida';
  return null;
}
