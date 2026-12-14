import { Routes } from '@angular/router';
import { authGuard, invitadoGuard } from './core/guards/auth.guard';
import { cambiosSinGuardarGuard } from './core/guards/cambios-sin-guardar.guard';

/** Página de un módulo cargada solo cuando se visita (lazy loading). */
const pagina = (titulo: string, cargar: Routes[number]['loadComponent']) => ({
  title: `${titulo} | Tura Limpia`,
  loadComponent: cargar,
});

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
        canDeactivate: [cambiosSinGuardarGuard],
      },
      {
        path: 'vehiculos/:id',
        ...pagina('Vehículo', () =>
          import('./features/vehiculos/vehiculo-formulario').then((m) => m.VehiculoFormulario),
        ),
        canDeactivate: [cambiosSinGuardarGuard],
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
        canDeactivate: [cambiosSinGuardarGuard],
      },
      {
        path: 'conductores/:id',
        ...pagina('Conductor', () =>
          import('./features/conductores/conductor-formulario').then((m) => m.ConductorFormulario),
        ),
        canDeactivate: [cambiosSinGuardarGuard],
      },

      // Entrega 3: barrios, rutas y mapa (RF-09 a RF-13)
      {
        path: 'barrios',
        ...pagina('Barrios y sectores', () => import('./features/barrios/barrios').then((m) => m.Barrios)),
      },
      {
        path: 'rutas',
        ...pagina('Rutas', () => import('./features/rutas/rutas-lista').then((m) => m.RutasLista)),
      },
      {
        path: 'rutas/nueva',
        ...pagina('Crear ruta', () =>
          import('./features/rutas/ruta-formulario').then((m) => m.RutaFormulario),
        ),
      },
      {
        path: 'rutas/:id/mapa',
        ...pagina('Recorrido', () => import('./features/rutas/ruta-mapa').then((m) => m.RutaMapa)),
      },
      {
        path: 'rutas/:id',
        ...pagina('Ruta', () => import('./features/rutas/ruta-formulario').then((m) => m.RutaFormulario)),
      },

      // Entrega 4: turnos y programación (RF-14 a RF-18)
      {
        path: 'turnos',
        ...pagina('Turnos', () => import('./features/turnos/turnos').then((m) => m.Turnos)),
      },
      {
        path: 'programacion',
        ...pagina('Programación', () =>
          import('./features/programacion/programacion-lista').then((m) => m.ProgramacionLista),
        ),
      },
      {
        path: 'programacion/nueva',
        ...pagina('Programar ruta', () =>
          import('./features/programacion/programacion-formulario').then((m) => m.ProgramacionFormulario),
        ),
      },
      {
        path: 'programacion/:id',
        ...pagina('Editar programación', () =>
          import('./features/programacion/programacion-formulario').then((m) => m.ProgramacionFormulario),
        ),
      },

      // Cualquier otra dirección: página "No encontrada" (antes mandaba al panel sin avisar)
      {
        path: '**',
        ...pagina('Página no encontrada', () =>
          import('./features/no-encontrada/no-encontrada').then((m) => m.NoEncontrada),
        ),
      },
    ],
  },
];
