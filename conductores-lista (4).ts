import { DatePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Conductor, ResultadoPaginado } from '../../core/models/api.models';
import { ConductoresApi } from '../../core/services/api.service';
import { AvisosService } from '../../shared/avisos/avisos.service';
import { ConfirmarService } from '../../shared/confirmar/confirmar.service';
import { leerError } from '../../shared/errores';
import { ColumnaCsv, descargarCsv, fechaParaArchivo, traerTodos } from '../../shared/exportar-csv';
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
  readonly exportando = signal(false);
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

  /** Descarga en CSV todos los conductores que cumplen los filtros actuales (no solo la página visible). */
  async exportar() {
    this.exportando.set(true);
    try {
      const conductores = await traerTodos((paginaActual, paginasRegistro) =>
        this.api.listar({ paginaActual, paginasRegistro, buscar: this.buscar(), estado: this.estado() }),
      );
      const columnas: ColumnaCsv<Conductor>[] = [
        { titulo: 'Nombres', valor: (c) => c.nombres },
        { titulo: 'Apellidos', valor: (c) => c.apellidos },
        { titulo: 'Documento', valor: (c) => c.numeroDocumento },
        { titulo: 'Número de licencia', valor: (c) => c.numeroLicencia },
        { titulo: 'Categoría', valor: (c) => c.categoriaLicencia },
        // La API entrega AAAA-MM-DD; en el archivo va como DD/MM/AAAA
        { titulo: 'Vencimiento de la licencia', valor: (c) => c.vencimientoLicencia.split('-').reverse().join('/') },
        { titulo: 'Licencia vigente', valor: (c) => (c.licenciaVigente ? 'Sí' : 'No') },
        { titulo: 'Estado', valor: (c) => ESTADO_CONDUCTOR[c.estado].texto },
      ];
      descargarCsv(`conductores-${fechaParaArchivo()}.csv`, columnas, conductores);
      this.avisos.exito(`Se descargaron ${conductores.length} conductores.`);
    } catch (e) {
      this.avisos.error(leerError(e).mensajes.join(' '));
    } finally {
      this.exportando.set(false);
    }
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
