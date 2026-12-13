import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TemaService } from './shared/tema.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: '<router-outlet />',
})
export class App {
  // Aplica el tema guardado desde la primera pantalla (también en el inicio de sesión)
  private readonly tema = inject(TemaService);
}
