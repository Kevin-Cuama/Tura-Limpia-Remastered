import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

/**
 * Documentación interactiva de la API (Swagger / OpenAPI) en /api/docs.
 *
 * Lista todos los endpoints con sus parámetros y los datos que reciben, y
 * permite probarlos desde el navegador: se inicia sesión con POST /login, se
 * copia el token y se pega en el botón "Authorize".
 *
 * Los datos de cada petición salen de los DTO gracias al plugin de Swagger
 * configurado en nest-cli.json, así que no hay que repetirlos a mano.
 */
export function configurarSwagger(app: INestApplication) {
  const configuracion = new DocumentBuilder()
    .setTitle('Tura Limpia API')
    .setDescription(
      'API del panel administrativo de Tura Limpia: vehículos, conductores, barrios, ' +
        'rutas con su recorrido, turnos, programación y dashboard. Todas las rutas, ' +
        'salvo POST /api/v1/login y GET /api/v1/salud, exigen el token del administrador.',
    )
    .setVersion('1.0')
    .addBearerAuth()
    .addSecurityRequirements('bearer')
    .build();

  const documento = SwaggerModule.createDocument(app, configuracion);

  // Agrupa los endpoints por módulo (vehiculos, conductores, rutas…) usando la
  // parte de la ruta que sigue a /api/v1/, sin tener que decorar cada controlador.
  for (const [ruta, operaciones] of Object.entries(documento.paths)) {
    const parte = ruta.split('/')[3] ?? 'general';
    const modulo =
      parte === 'login' || parte === 'logout' ? 'autenticacion' : parte;
    for (const operacion of Object.values(operaciones)) {
      if (
        operacion &&
        typeof operacion === 'object' &&
        'responses' in operacion
      ) {
        operacion.tags = [modulo];
      }
    }
  }

  SwaggerModule.setup('api/docs', app, documento, {
    customSiteTitle: 'Tura Limpia API',
    swaggerOptions: { persistAuthorization: true },
  });
}
