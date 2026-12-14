import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  NotFoundException,
} from '@nestjs/common';
import type { Request, Response } from 'express';

/**
 * Cuando se pide una dirección que no existe en la API, NestJS responde en
 * inglés: "Cannot GET /api/v1/…". Este filtro cambia solo ese mensaje por uno
 * en español que dice qué dirección se pidió y dónde consultar las válidas.
 *
 * Los demás 404 (por ejemplo "El vehículo no existe.") ya vienen en español
 * desde los servicios y se devuelven sin cambios.
 */
@Catch(NotFoundException)
export class RutaNoEncontradaFilter implements ExceptionFilter {
  catch(error: NotFoundException, host: ArgumentsHost) {
    const http = host.switchToHttp();
    const peticion = http.getRequest<Request>();
    const respuesta = http.getResponse<Response>();
    const cuerpo = error.getResponse();

    // El enrutador de NestJS marca las rutas inexistentes con "Cannot <MÉTODO> <ruta>".
    const mensaje =
      typeof cuerpo === 'object'
        ? (cuerpo as { message?: unknown }).message
        : cuerpo;
    const esRutaInexistente =
      typeof mensaje === 'string' && mensaje.startsWith('Cannot ');

    respuesta.status(404).json(
      esRutaInexistente
        ? {
            statusCode: 404,
            error: 'Not Found',
            message: `La dirección ${peticion.method} ${peticion.originalUrl} no existe en la API. Las direcciones válidas están en /api/docs.`,
          }
        : cuerpo,
    );
  }
}
