import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { AdministradorGuard } from '../../../core/guards/administrador.guard.js';
import { LimiteIntentosInterceptor } from '../../../core/interceptors/limite-intentos.interceptor.js';
import type { RequestAutenticado } from '../../../core/interfaces/payload-jwt.interface.js';
import { IniciarSesionDto } from '../dtos/iniciar-sesion.dto.js';
import { AutenticacionService } from '../services/autenticacion.service.js';

/** Rutas de inicio y cierre de sesión del administrador (RF-01 y RF-02). */
@Controller('api/v1')
export class AutenticacionController {
  constructor(private readonly autenticacionService: AutenticacionService) {}

  /**
   * POST /api/v1/login (pública). Recibe correo y contraseña y devuelve el
   * token y los datos del administrador. Responde 200 en vez de 201 porque
   * no crea nada. Máximo 5 intentos fallidos por minuto para el mismo correo
   * y la misma IP (LimiteIntentosInterceptor).
   */
  @Post('login')
  @HttpCode(HttpStatus.OK)
  @UseInterceptors(LimiteIntentosInterceptor)
  iniciarSesion(@Body() parametros: IniciarSesionDto) {
    return this.autenticacionService.iniciarSesion(
      parametros.correo,
      parametros.contrasena,
    );
  }

  /**
   * POST /api/v1/logout. Necesita el token de la sesión que se va a cerrar:
   * AdministradorGuard lo valida y deja sus datos en request.usuario.
   */
  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @UseGuards(AdministradorGuard)
  cerrarSesion(@Req() request: RequestAutenticado) {
    return this.autenticacionService.cerrarSesion(request.usuario);
  }
}
