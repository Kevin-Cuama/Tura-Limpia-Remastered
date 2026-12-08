// Entorno de producción (ng build).
// En Vercel, las peticiones a /api las reenvía vercel.json al backend público
// (ver "rewrites"), así el navegador no hace peticiones a otro dominio y no
// hay problemas de CORS. Si el backend cambia de URL, se cambia en vercel.json.
export const environment = {
  production: true,
  apiUrl: '/api/v1',
};
