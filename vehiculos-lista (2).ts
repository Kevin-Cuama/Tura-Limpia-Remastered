import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EstadoVehiculo, ResultadoPaginado, Vehiculo } from '../../core/models/api.models';
import { VehiculosApi } from '../../core/services/api.service';
import { AvisosService } from '../../shared/avisos/avisos.service';
import { ConfirmarService } from '../../shared/confirmar/confirmar.service';
import { leerError } from '../../shared/errores';
import { ColumnaCsv, descargarCsv, fechaParaArchivo, traerTodos } from '../../shared/exportar-csv';
import { ESTADO_VEHICULO } from '../../shared/etiquetas';
import { Paginador } from '../../shared/paginador/paginador';

/** RF-05 y RF-06: listado de vehículos con filtros y acciones rápidas. */
@Component({
  selector: 'app-vehiculos-lista',
  imports: [RouterLink, Paginador],
  templateUrl: './vehiculos-lista.html',
  // En el celular la tabla se ve como tarjetas
  styleUrls: ['../../shared/tabla-tarjetas.scss'],
})
export class VehiculosLista implements OnInit {
  private readonly api = inject(VehiculosApi);
  private readonly avisos = inject(AvisosService);
  private readonly confirmar = inject(ConfirmarService);

  readonly estados = Object.entries(ESTADO_VEHICULO) as [EstadoVehiculo, { texto: string; tono: string }][];
  readonly etiqueta = ESTADO_VEHICULO;

  readonly buscar = signal('');
  readonly estado = signal('');
  readonly activo = signal('');
  readonly pagina = signal(1);
  readonly resultado = signal<ResultadoPaginado<Vehiculo> | null>(null);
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
      .listar({
        paginaActual: this.pagina(),
        paginasRegistro: 10,
        buscar: this.buscar(),
        estadoOperativo: this.estado(),
        activo: this.activo(),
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

  /** Busca mientras se escribe, esperando a que se deje de teclear. */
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

  cambiarEstado(v: Vehiculo, estado: string) {
    this.api.cambiarEstado(v.id, estado as EstadoVehiculo).subscribe({
      next: (r) => {
        this.avisos.exito(`${r.placa}: ${ESTADO_VEHICULO[r.estadoOperativo].texto.toLowerCase()}.`);
        this.cargar();
      },
      error: (e) => {
        this.avisos.error(leerError(e).mensajes.join(' '));
        this.cargar();
      },
    });
  }

  /** Descarga en CSV todos los vehículos que cumplen los filtros actuales (no solo la página visible). */
  async exportar() {
    this.exportando.set(true);
    try {
      const vehiculos = await traerTodos((paginaActual, paginasRegistro) =>
        this.api.listar({
          paginaActual,
          paginasRegistro,
          buscar: this.buscar(),
          estadoOperativo: this.estado(),
          activo: this.activo(),
        }),
      );
      const columnas: ColumnaCsv<Vehiculo>[] = [
        { titulo: 'Placa', valor: (v) => v.placa },
        { titulo: 'Marca', valor: (v) => v.marca },
        { titulo: 'Modelo', valor: (v) => v.modelo },
        { titulo: 'Capacidad (m³)', valor: (v) => String(v.capacidad).replace('.', ',') },
        { titulo: 'Estado operativo', valor: (v) => ESTADO_VEHICULO[v.estadoOperativo].texto },
        { titulo: 'Registro', valor: (v) => (v.activo ? 'Activo' : 'Desactivado') },
      ];
      descargarCsv(`vehiculos-${fechaParaArchivo()}.csv`, columnas, vehiculos);
      this.avisos.exito(`Se descargaron ${vehiculos.length} vehículos.`);
    } catch (e) {
      this.avisos.error(leerError(e).mensajes.join(' '));
    } finally {
      this.exportando.set(false);
    }
  }

  async alternarActivo(v: Vehiculo) {
    if (v.activo) {
      const ok = await this.confirmar.preguntar({
        titulo: `¿Desactivar el vehículo ${v.placa}?`,
        mensaje: 'Quedará fuera de servicio y no se podrá asignar a nuevas programaciones. Podrás activarlo de nuevo cuando quieras.',
        aceptar: 'Desactivar',
        peligro: true,
      });
      if (!ok) return;
    }
    const accion = v.activo ? this.api.desactivar(v.id) : this.api.activar(v.id);
    accion.subscribe({
      next: (r) => {
        this.avisos.exito(`Vehículo ${r.placa} ${r.activo ? 'activado' : 'desactivado'}.`);
        this.cargar();
      },
      error: (e) => this.avisos.error(leerError(e).mensajes.join(' ')),
    });
  }
}
