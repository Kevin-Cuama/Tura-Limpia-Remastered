import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ResultadoPaginado, Ruta, TIPOS_SERVICIO } from '../../core/models/api.models';
import { RutasApi } from '../../core/services/api.service';
import { AvisosService } from '../../shared/avisos/avisos.service';
import { ConfirmarService } from '../../shared/confirmar/confirmar.service';
import { leerError } from '../../shared/errores';
import { ESTADO_RUTA } from '../../shared/etiquetas';
import { Paginador } from '../../shared/paginador/paginador';

/** RF-10 y RF-11: listado de rutas, suspender y reactivar. */
@Component({
  selector: 'app-rutas-lista',
  imports: [RouterLink, Paginador],
  templateUrl: './rutas-lista.html',
})
export class RutasLista implements OnInit {
  private readonly api = inject(RutasApi);
  private readonly avisos = inject(AvisosService);
  private readonly confirmar = inject(ConfirmarService);

  readonly tipos = TIPOS_SERVICIO;
  readonly etiqueta = ESTADO_RUTA;
  readonly buscar = signal('');
  readonly estado = signal('');
  readonly tipo = signal('');
  readonly pagina = signal(1);
  readonly resultado = signal<ResultadoPaginado<Ruta> | null>(null);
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
      .listar({
        paginaActual: this.pagina(),
        paginasRegistro: 10,
        buscar: this.buscar(),
        estado: this.estado(),
        tipoServicio: this.tipo(),
      })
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

  nombresBarrios(r: Ruta) {
    return r.barrios.map((b) => b.nombre).join(', ');
  }

  async alternarEstado(r: Ruta) {
    const activa = r.estado === 'ACTIVA';
    if (activa) {
      const ok = await this.confirmar.preguntar({
        titulo: `¿Suspender la ${r.nombre}?`,
        mensaje:
          r.programacionesActivas > 0
            ? `Tiene ${r.programacionesActivas} programación(es) activa(s); aparecerán con advertencia en los servicios del día. Se conservan su información y su recorrido.`
            : 'Se conservan su información y su recorrido. No se podrá programar hasta que se reactive.',
        aceptar: 'Suspender',
        peligro: true,
      });
      if (!ok) return;
    }
    (activa ? this.api.suspender(r.id) : this.api.activar(r.id)).subscribe({
      next: (x) => {
        this.avisos.exito(`${x.nombre} ${x.estado === 'ACTIVA' ? 'reactivada' : 'suspendida'}.`);
        this.cargar();
      },
      error: (e) => this.avisos.error(leerError(e).mensajes.join(' ')),
    });
  }
}
