import { Component, inject } from '@angular/core';
import { Location } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

/**
 * Se muestra cuando se escribe una dirección del panel que no existe.
 * Antes se mandaba al dashboard sin avisar, y el usuario no sabía por qué.
 */
@Component({
  selector: 'app-no-encontrada',
  imports: [RouterLink],
  templateUrl: './no-encontrada.html',
  styleUrl: './no-encontrada.scss',
})
export class NoEncontrada {
  private readonly location = inject(Location);

  /** Dirección que se intentó abrir, para mostrársela al usuario. */
  readonly direccion = inject(Router).url;

  volver(): void {
    this.location.back();
  }
}
