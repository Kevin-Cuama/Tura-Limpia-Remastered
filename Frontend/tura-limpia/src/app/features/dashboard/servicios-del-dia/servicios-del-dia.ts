import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { RespuestaServiciosDelDia } from '../../../core/models/api.models';
import { ProgramacionesApi } from '../../../core/services/api.service';
import { leerError } from '../../../shared/errores';
import { DIA_LARGO, ESTADO_SERVICIO, hoyEnColombia } from '../../../shared/etiquetas';
import { OpcionesProgramacion } from '../../programacion/opciones-programacion';

/**
 * RF-20: tabla con los servicios del día (ruta, conductor, vehículo, horario y
 * estado), filtrable por fecha, ruta, conductor y vehículo. Desde cada fila se
 * abre el mapa del recorrido.
 */
@Component({
  selector: 'app-servicios-del-dia',
  imports: [RouterLink, DatePipe],
  templateUrl: './servicios-del-dia.html',
  // En el celular la tabla se ve como tarjetas
  styleUrls: ['./servicios-del-dia.scss', '../../../shared/tabla-tarjetas.scss'],
})
export class ServiciosDelDia implements OnInit {
  private readonly api = inject(ProgramacionesApi);
  readonly opciones = inject(OpcionesProgramacion);

  readonly etiqueta = ESTADO_SERVICIO;
  readonly diaLargo = DIA_LARGO;
  readonly hoy = hoyEnColombia();
  readonly filtros = signal({ fecha: hoyEnColombia(), idRuta: '', idConductor: '', idVehiculo: '' });
  readonly respuesta = signal<RespuestaServiciosDelDia | null>(null);
  readonly cargando = signal(false);
  readonly error = signal<string | null>(null);

  ngOnInit() {
    this.opciones.cargar();
    this.cargar();
  }

  cargar() {
    this.cargando.set(true);
    this.error.set(null);
    this.api.serviciosDelDia(this.filtros()).subscribe({
      next: (r) => {
        this.respuesta.set(r);
        this.cargando.set(false);
      },
      error: (e) => {
        this.error.set(leerError(e).mensajes.join(' '));
        this.cargando.set(false);
      },
    });
  }

  filtrar(campo: keyof ReturnType<typeof this.filtros>, valor: string) {
    this.filtros.update((f) => ({ ...f, [campo]: valor || (campo === 'fecha' ? this.hoy : '') }));
    this.cargar();
  }

  moverDia(dias: number) {
    const [a, m, d] = this.filtros().fecha.split('-').map(Number);
    const fecha = new Date(Date.UTC(a, m - 1, d + dias)).toISOString().slice(0, 10);
    this.filtrar('fecha', fecha);
  }
}
