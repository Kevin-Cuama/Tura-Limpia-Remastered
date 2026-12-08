import { Component, OnInit, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Ruta } from '../../core/models/api.models';
import { RutasApi } from '../../core/services/api.service';
import { leerError } from '../../shared/errores';
import { ESTADO_RUTA } from '../../shared/etiquetas';
import { MapaRecorrido } from '../../shared/mapa/mapa-recorrido';

/**
 * RF-13 y RF-20: consulta del recorrido de una ruta en el mapa (solo lectura).
 * Se abre desde el listado de rutas, la programación y los servicios del día.
 */
@Component({
  selector: 'app-ruta-mapa',
  imports: [RouterLink, MapaRecorrido],
  template: `
    <section class="pagina">
      <header class="pagina__cabeza">
        <div>
          <p class="migas"><a routerLink="/rutas">Rutas</a> / Recorrido</p>
          <h1>{{ ruta()?.nombre ?? 'Recorrido' }}</h1>
          @if (ruta(); as r) {
            <p>{{ r.tipoServicio }}@if (r.barrios.length) { · {{ barrios() }} }</p>
          }
        </div>
        @if (ruta(); as r) {
          <div class="acciones">
            <span [class]="'estado estado--' + etiqueta[r.estado].tono">{{ etiqueta[r.estado].texto }}</span>
            <button type="button" class="boton boton--secundario" (click)="volver()">Volver</button>
            <a class="boton boton--principal" [routerLink]="['/rutas', r.id]">Editar recorrido</a>
          </div>
        }
      </header>

      @if (error(); as mensaje) {
        <div class="aviso aviso--error" role="alert">{{ mensaje }}</div>
      }

      @if (ruta(); as r) {
        <div class="panel-blanco">
          @if (r.descripcion) { <p class="descripcion">{{ r.descripcion }}</p> }
          <app-mapa-recorrido [puntos]="r.puntos ?? []" alto="min(68vh, 620px)" />
        </div>
      }
    </section>
  `,
  styles: `
    .descripcion {
      color: var(--tinta-2);
      margin-bottom: 0.75rem;
    }
  `,
})
export class RutaMapa implements OnInit {
  readonly id = input.required<string>();
  private readonly api = inject(RutasApi);

  readonly etiqueta = ESTADO_RUTA;
  readonly ruta = signal<Ruta | null>(null);
  readonly error = signal<string | null>(null);

  ngOnInit() {
    this.api.obtener(Number(this.id())).subscribe({
      next: (r) => this.ruta.set(r),
      error: (e) => this.error.set(leerError(e).mensajes.join(' ')),
    });
  }

  barrios() {
    return this.ruta()?.barrios.map((b) => b.nombre).join(', ') ?? '';
  }

  volver() {
    history.back();
  }
}
