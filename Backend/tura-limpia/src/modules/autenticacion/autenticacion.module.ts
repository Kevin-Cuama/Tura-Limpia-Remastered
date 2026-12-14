import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import type { StringValue } from 'ms';
import { Config } from '../../configs/configuracion.js';
import { AutenticacionController } from './controllers/autenticacion.controller.js';
import { AutenticacionService } from './services/autenticacion.service.js';

/**
 * Sin la clave para firmar los tokens el backend no puede funcionar de forma
 * segura, así que se detiene al arrancar con un mensaje claro.
 */
if (!Config.jwtSecret) {
  throw new Error('Falta la variable JWT_SECRET en el archivo .env');
}

/**
 * Módulo de autenticación: registra JwtModule con la clave y la duración del
 * token (JWT_SECRET y JWT_EXPIRES_IN del .env), el controlador y el servicio.
 */
@Module({
  imports: [
    // global: el JwtService queda disponible para los guards de cualquier módulo
    JwtModule.register({
      global: true,
      secret: Config.jwtSecret,
      signOptions: { expiresIn: Config.jwtExpiresIn as StringValue },
    }),
  ],
  controllers: [AutenticacionController],
  providers: [AutenticacionService],
})
export class AutenticacionModule {}
