/**
 * Indicadores del dashboard (RF-19).
 * Respuesta de GET /api/v1/dashboard/indicadores (protegido con AdministradorGuard).
 * Se calculan en el backend con los datos reales de la base en cada petición.
 */
export interface IndicadoresDashboard {
  vehiculos: {
    total: number;
    disponibles: number;
    enServicio: number;
    mantenimiento: number;
    fueraDeServicio: number;
  };
  conductores: {
    total: number;
    activos: number;
    inactivos: number;
  };
  rutas: {
    total: number;
    activas: number;
    suspendidas: number;
    programadas: number;
  };
  programaciones: {
    activas: number;
    serviciosHoy: number;
  };
  generadoEn: string;
}

/** Perfil que devuelve GET /api/v1/administrador/perfil */
export interface PerfilAdministrador {
  id: number;
  nombre: string;
  correo: string;
}
