import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  model,
  viewChild,
} from '@angular/core';
import * as L from 'leaflet';
import { Punto } from '../../core/models/api.models';

/** Centro de Buenaventura (isla Cascajal). */
export const CENTRO_BUENAVENTURA: L.LatLngTuple = [3.8801, -77.0312];

/** Distancia aproximada en km entre dos puntos (fórmula de haversine). */
export function distanciaKm(a: Punto, b: Punto): number {
  const rad = (g: number) => (g * Math.PI) / 180;
  const dLat = rad(b.latitud - a.latitud);
  const dLng = rad(b.longitud - a.longitud);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.latitud)) * Math.cos(rad(b.latitud)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}

/**
 * Mapa del recorrido de una ruta (RF-12 y RF-13).
 *
 * - Modo edición: cada clic en el mapa agrega el siguiente punto, del inicio
 *   al final. Los puntos se pueden arrastrar para corregirlos.
 * - Modo consulta: solo reconstruye el recorrido guardado.
 *
 * Uso: <app-mapa-recorrido [(puntos)]="puntos" [editable]="true" />
 */
@Component({
  selector: 'app-mapa-recorrido',
  templateUrl: './mapa-recorrido.html',
  styleUrl: './mapa-recorrido.scss',
})
export class MapaRecorrido {
  readonly puntos = model<Punto[]>([]);
  readonly editable = input(false);
  readonly alto = input('420px');

  private readonly contenedor = viewChild.required<ElementRef<HTMLDivElement>>('contenedor');
  private mapa?: L.Map;
  private capa?: L.LayerGroup;
  private yaSeAjusto = false;

  readonly distancia = computed(() => {
    const p = this.puntos();
    let total = 0;
    for (let i = 1; i < p.length; i++) total += distanciaKm(p[i - 1], p[i]);
    return total;
  });

  constructor() {
    afterNextRender(() => this.crearMapa());
    inject(DestroyRef).onDestroy(() => this.mapa?.remove());

    // Cada vez que cambian los puntos se vuelve a dibujar el recorrido.
    effect(() => {
      const puntos = this.puntos();
      if (this.mapa) this.dibujar(puntos);
    });
  }

  private crearMapa() {
    this.mapa = L.map(this.contenedor().nativeElement, {
      center: CENTRO_BUENAVENTURA,
      zoom: 15,
      scrollWheelZoom: this.editable(),
    });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(this.mapa);
    this.capa = L.layerGroup().addTo(this.mapa);

    if (this.editable()) {
      this.mapa.on('click', (e: L.LeafletMouseEvent) =>
        this.puntos.update((p) => [
          ...p,
          { latitud: redondear(e.latlng.lat), longitud: redondear(e.latlng.lng), referencia: null },
        ]),
      );
    }
    this.dibujar(this.puntos());
  }

  private dibujar(puntos: Punto[]) {
    if (!this.mapa || !this.capa) return;
    this.capa.clearLayers();
    const coordenadas = puntos.map((p) => [p.latitud, p.longitud] as L.LatLngTuple);

    if (coordenadas.length > 1) {
      // Borde oscuro + línea amarilla, como el trazado del login.
      L.polyline(coordenadas, { color: '#0b2f2c', weight: 9, opacity: 0.85 }).addTo(this.capa);
      L.polyline(coordenadas, { color: '#f2c12e', weight: 5 }).addTo(this.capa);
    }

    puntos.forEach((p, i) => {
      const esInicio = i === 0;
      const esFin = i === puntos.length - 1 && puntos.length > 1;
      const clase = esInicio ? 'pin pin--inicio' : esFin ? 'pin pin--fin' : 'pin';
      const marcador = L.marker([p.latitud, p.longitud], {
        draggable: this.editable(),
        title: esInicio ? 'Inicio' : esFin ? 'Final' : `Punto ${i + 1}`,
        icon: L.divIcon({
          className: '',
          html: `<span class="${clase}">${esInicio ? 'I' : esFin ? 'F' : i + 1}</span>`,
          iconSize: [28, 28],
          iconAnchor: [14, 14],
        }),
      });
      if (p.referencia) marcador.bindTooltip(p.referencia);
      if (this.editable()) {
        marcador.on('dragend', () => {
          const { lat, lng } = marcador.getLatLng();
          this.actualizarPunto(i, { latitud: redondear(lat), longitud: redondear(lng) });
        });
      }
      marcador.addTo(this.capa!);
    });

    // Al abrir una ruta guardada, encuadrar el recorrido completo (RF-13).
    if (!this.yaSeAjusto && coordenadas.length > 0) {
      this.yaSeAjusto = true;
      if (coordenadas.length === 1) this.mapa.setView(coordenadas[0], 16);
      else this.mapa.fitBounds(L.latLngBounds(coordenadas), { padding: [40, 40] });
    }
  }

  actualizarPunto(indice: number, cambios: Partial<Punto>) {
    this.puntos.update((p) => p.map((punto, i) => (i === indice ? { ...punto, ...cambios } : punto)));
  }

  quitar(indice: number) {
    this.puntos.update((p) => p.filter((_, i) => i !== indice));
  }

  deshacer() {
    this.puntos.update((p) => p.slice(0, -1));
  }

  invertir() {
    this.puntos.update((p) => [...p].reverse());
  }

  limpiar() {
    this.puntos.set([]);
  }

  centrar() {
    const p = this.puntos();
    if (p.length > 1) {
      this.mapa?.fitBounds(
        L.latLngBounds(p.map((x) => [x.latitud, x.longitud] as L.LatLngTuple)),
        { padding: [40, 40] },
      );
    } else {
      this.mapa?.setView(CENTRO_BUENAVENTURA, 15);
    }
  }

  etiqueta(i: number, total: number) {
    if (i === 0) return 'Inicio';
    if (i === total - 1) return 'Final';
    return `Punto ${i + 1}`;
  }
}

/** 7 decimales, como la columna DECIMAL(10, 7) de punto_ruta. */
function redondear(valor: number) {
  return Math.round(valor * 1e7) / 1e7;
}
