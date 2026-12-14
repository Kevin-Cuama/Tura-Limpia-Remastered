import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { DatePipe } from '@angular/common';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AuthService } from '../../core/services/auth.service';
import { Avisos } from '../../shared/avisos/avisos';
import { Confirmar } from '../../shared/confirmar/confirmar';
import { TemaService } from '../../shared/tema.service';
import { cargando } from '../../core/interceptors/carga.interceptor';

export interface EnlaceMenu {
  ruta: string;
  texto: string;
}

/**
 * Estructura común del panel: menú lateral + barra superior.
 * El botón "Cerrar sesión" vive aquí, así está disponible en todas las pantallas (RF-02).
 */
@Component({
  selector: 'app-panel-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, DatePipe, Avisos, Confirmar],
  templateUrl: './panel-layout.html',
  styleUrl: './panel-layout.scss',
})
export class PanelLayout {
  private readonly auth = inject(AuthService);

  readonly tema = inject(TemaService);
  readonly cargando = cargando;

  readonly administrador = this.auth.administrador;
  readonly hoy = new Date();
  readonly menuAbierto = signal(false);
  private readonly contenido = viewChild.required<ElementRef<HTMLElement>>('contenido');
  private primeraCarga = true;

  // El menú se dibuja como una ruta: cada módulo es una parada
  readonly enlaces: EnlaceMenu[] = [
    { ruta: '/dashboard', texto: 'Panel' },
    { ruta: '/vehiculos', texto: 'Vehículos' },
    { ruta: '/conductores', texto: 'Conductores' },
    { ruta: '/barrios', texto: 'Barrios y sectores' },
    { ruta: '/rutas', texto: 'Rutas' },
    { ruta: '/turnos', texto: 'Turnos' },
    { ruta: '/programacion', texto: 'Programación' },
  ];

  constructor() {
    // En celular, cerrar el menú al cambiar de página
    inject(Router)
      .events.pipe(
        filter((e) => e instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => {
        this.menuAbierto.set(false);
        // Accesibilidad: al cambiar de página, el foco pasa al contenido nuevo
        // (si no, quien usa teclado o lector de pantalla se queda en el menú)
        if (this.primeraCarga) {
          this.primeraCarga = false;
        } else {
          this.irAlContenido();
        }
      });
  }

  /** Lleva el foco al contenido principal (enlace "Saltar al contenido" y cambio de página). */
  irAlContenido(evento?: Event): void {
    evento?.preventDefault();
    this.contenido().nativeElement.focus({ preventScroll: !evento });
  }

  /** Escape cierra el menú en el celular y devuelve el foco al botón. */
  cerrarMenu(): void {
    if (!this.menuAbierto()) return;
    this.menuAbierto.set(false);
    document.querySelector<HTMLElement>('.barra__menu')?.focus();
  }

  cerrarSesion(): void {
    this.auth.cerrarSesion();
  }
}
