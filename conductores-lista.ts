import { DatePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Conductor, ResultadoPaginado } from '../../core/models/api.models';
import { ConductoresApi } from '../../core/services/api.service';
import { AvisosService } from '../../shared/avisos/avisos.service';
import { ConfirmarService } from '../../shared/confirmar/confirmar.service';
import { leerError } from '../../shared/errores';
import { ESTADO_CONDUCTOR } from '../../shared/etiquetas';
import { Paginador } from '../../shared/paginador/paginador';

/** RF-07 y RF-08: listado de conductores. */
@Component({
  selector: 'app-conductores-lista',
  imports: [RouterLink, Paginador, DatePipe],
  templateUrl: './conductores-lista.html',
  // En el celular la tabla se ve como tarjetas
  styleUrls: ['../../shared/tabla-tarjetas.scss'],
})
export class ConductoresLista implements OnInit {
  private readonly api = inject(ConductoresApi);
  private readonly avisos = inject(AvisosService);
  private readonly confirmar = inject(ConfirmarService);

  readonly etiqueta = ESTADO_CONDUCTOR;
  readonly buscar = signal('');
  readonly estado = signal('');
  readonly pagina = signal(1);
  readonly resultado = signal<ResultadoPaginado<Conductor> | null>(null);
  readonly cargando = signal(false);
  readonly error = signal<string | null>(null);
  private espera?: ReturnType<typeof setTimeout>;

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.cargando.set(true);
    this.error.set(null);
    this.api
      .listar({ paginaActual: this.pagina(), paginasRegistro: 10, buscar: this.buscar(), estado: this.estado() })
      .subscribe({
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

  escribir(texto: string) {
    this.buscar.set(texto);
    clearTimeout(this.espera);
    this.espera = setTimeout(() => this.filtrar(), 300);
  }

  filtrar() {
    this.pagina.set(1);
    this.cargar();
  }

  irAPagina(p: number) {
    this.pagina.set(p);
    this.cargar();
  }

  async alternarEstado(c: Conductor) {
    const activo = c.estado === 'ACTIVO';
    if (activo) {
      const ok = await this.confirmar.preguntar({
        titulo: `¿Desactivar a ${c.nombreCompleto}?`,
        mensaje: 'No se le podrán asignar nuevas programaciones hasta que se active otra vez.',
        aceptar: 'Desactivar',
        peligro: true,
      });
      if (!ok) return;
    }
    (activo ? this.api.desactivar(c.id) : this.api.activar(c.id)).subscribe({
      next: (r) => {
        this.avisos.exito(`${r.nombreCompleto} quedó ${r.estado === 'ACTIVO' ? 'activo' : 'inactivo'}.`);
        this.cargar();
      },
      error: (e) => this.avisos.error(leerError(e).mensajes.join(' ')),
    });
  }
}
