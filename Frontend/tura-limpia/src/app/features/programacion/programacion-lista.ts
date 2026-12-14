import { DatePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Programacion, ResultadoPaginado } from '../../core/models/api.models';
import { ProgramacionesApi } from '../../core/services/api.service';
import { AvisosService } from '../../shared/avisos/avisos.service';
import { ConfirmarService } from '../../shared/confirmar/confirmar.service';
import { leerError } from '../../shared/errores';
import { ESTADO_PROGRAMACION, diasCortos } from '../../shared/etiquetas';
import { Paginador } from '../../shared/paginador/paginador';
import { OpcionesProgramacion } from './opciones-programacion';

/** RF-15 y RF-16: programaciones con filtros por fecha, ruta, conductor, vehículo y estado. */
@Component({
  selector: 'app-programacion-lista',
  imports: [RouterLink, Paginador, DatePipe],
  templateUrl: './programacion-lista.html',
  // En el celular la tabla se ve como tarjetas
  styleUrls: ['../../shared/tabla-tarjetas.scss'],
})
export class ProgramacionLista implements OnInit {
  private readonly api = inject(ProgramacionesApi);
  private readonly avisos = inject(AvisosService);
  private readonly confirmar = inject(ConfirmarService);
  readonly opciones = inject(OpcionesProgramacion);

  readonly etiqueta = ESTADO_PROGRAMACION;
  readonly diasCortos = diasCortos;
  readonly filtros = signal({ fecha: '', idRuta: '', idConductor: '', idVehiculo: '', estado: 'ACTIVA' });
  readonly pagina = signal(1);
  readonly resultado = signal<ResultadoPaginado<Programacion> | null>(null);
  readonly cargando = signal(false);
  readonly error = signal<string | null>(null);

  ngOnInit() {
    this.opciones.cargar();
    this.cargar();
  }

  cargar() {
    this.cargando.set(true);
    this.error.set(null);
    this.api.listar({ ...this.filtros(), paginaActual: this.pagina(), paginasRegistro: 10 }).subscribe({
      next: (r) => {
        this.resultado.set(r);
        this.cargando.set(false);
      },
      error: (e) => {
        this.error.set(leerError(e).mensajes.join(' '));
        this.cargando.set(false);
      },
    });
  }

  filtrar(campo: keyof ReturnType<typeof this.filtros>, valor: string) {
    this.filtros.update((f) => ({ ...f, [campo]: valor }));
    this.pagina.set(1);
    this.cargar();
  }

  limpiar() {
    this.filtros.set({ fecha: '', idRuta: '', idConductor: '', idVehiculo: '', estado: '' });
    this.pagina.set(1);
    this.cargar();
  }

  irAPagina(p: number) {
    this.pagina.set(p);
    this.cargar();
  }

  async desactivar(p: Programacion) {
    const ok = await this.confirmar.preguntar({
      titulo: '¿Desactivar esta programación?',
      mensaje: `${p.ruta.nombre} dejará de aparecer en los servicios del día. Podrás reactivarla después.`,
      aceptar: 'Desactivar',
    });
    if (ok) this.ejecutar(this.api.desactivar(p.id), 'Programación desactivada.');
  }

  activar(p: Programacion) {
    this.ejecutar(this.api.activar(p.id), 'Programación reactivada.');
  }

  async cancelar(p: Programacion) {
    const ok = await this.confirmar.preguntar({
      titulo: '¿Cancelar esta programación?',
      mensaje: 'La cancelación es definitiva: queda en el historial pero ya no se podrá editar ni reactivar.',
      aceptar: 'Cancelar programación',
      peligro: true,
    });
    if (ok) this.ejecutar(this.api.cancelar(p.id), 'Programación cancelada.');
  }

  private ejecutar(peticion: ReturnType<ProgramacionesApi['activar']>, mensaje: string) {
    peticion.subscribe({
      next: () => {
        this.avisos.exito(mensaje);
        this.cargar();
      },
      error: (e) => {
        const err = leerError(e);
        this.avisos.error([...err.mensajes, ...err.conflictos.map((c) => c.descripcion)].join(' '));
      },
    });
  }
}
