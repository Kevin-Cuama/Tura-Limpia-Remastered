import { Routes } from '@angular/router';
import { authGuard, invitadoGuard } from './core/guards/auth.guard';

/** Página de un módulo cargada solo cuando se visita (lazy loading). */
const pagina = (titulo: string, cargar: Routes[number]['loadComponent']) => ({
  title: `${titulo} | Tura Limpia`,
  loadComponent: cargar,
});

// Módulos que todavía no se construyen: muestran una página "en construcción"
// para que el menú y los accesos del dashboard ya funcionen.
const modulosPendientes = [
  { path: 'barrios', titulo: 'Barrios y sectores', requisitos: 'RF-09' },
  { path: 'rutas', titulo: 'Rutas', requisitos: 'RF-10 a RF-13' },
  { path: 'turnos', titulo: 'Turnos', requisitos: 'RF-14' },
  { path: 'programacion', titulo: 'Programación', requisitos: 'RF-15 a RF-18' },
];

export const routes: Routes = [
  {
    path: 'login',
    canActivate: [invitadoGuard],
    title: 'Iniciar sesión | Tura Limpia',
    loadComponent: () => import('./features/auth/login/login').then((m) => m.Login),
  },
  {
    // Todo lo que está aquí adentro exige sesión iniciada (RF-03)
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./layout/panel-layout/panel-layout').then((m) => m.PanelLayout),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        ...pagina('Panel', () => import('./features/dashboard/dashboard').then((m) => m.Dashboard)),
      },

      // Entrega 2: vehículos y conductores (RF-05 a RF-08)
      {
        path: 'vehiculos',
        ...pagina('Vehículos', () =>
          import('./features/vehiculos/vehiculos-lista').then((m) => m.VehiculosLista),
        ),
      },
      {
        path: 'vehiculos/nuevo',
        ...pagina('Registrar vehículo', () =>
          import('./features/vehiculos/vehiculo-formulario').then((m) => m.VehiculoFormulario),
        ),
      },
      {
        path: 'vehiculos/:id',
        ...pagina('Vehículo', () =>
          import('./features/vehiculos/vehiculo-formulario').then((m) => m.VehiculoFormulario),
        ),
      },
      {
        path: 'conductores',
        ...pagina('Conductores', () =>
          import('./features/conductores/conductores-lista').then((m) => m.ConductoresLista),
        ),
      },
      {
        path: 'conductores/nuevo',
        ...pagina('Registrar conductor', () =>
          import('./features/conductores/conductor-formulario').then((m) => m.ConductorFormulario),
        ),
      },
      {
        path: 'conductores/:id',
        ...pagina('Conductor', () =>
          import('./features/conductores/conductor-formulario').then((m) => m.ConductorFormulario),
        ),
      },

      // Entregas 3 y 4: se construyen en los siguientes sprints
      ...modulosPendientes.map((modulo) => ({
        path: modulo.path,
        title: `${modulo.titulo} | Tura Limpia`,
        data: { titulo: modulo.titulo, requisitos: modulo.requisitos },
        loadComponent: () =>
          import('./features/modulo-pendiente/modulo-pendiente').then((m) => m.ModuloPendiente),
      })),
    ],
  },
  { path: '**', redirectTo: 'dashboard' },
];
