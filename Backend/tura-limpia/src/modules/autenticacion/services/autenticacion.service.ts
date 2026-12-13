import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcryptjs';
import { randomUUID } from 'node:crypto';
import { TokenRevocadoRepository } from '../repositories/token-revocado.repository.js';
import { AdministradorRepository } from '../../administrador/repositories/administrador.repository.js';
import {
  ERoles,
  PayloadJWT,
} from '../../../core/interfaces/payload-jwt.interface.js';
import { MensajesError } from '../../../core/constants/mensajes-error.js';

/** Inicio y cierre de sesión del administrador (RF-01 y RF-02). */
@Injectable()
export class AutenticacionService {
  constructor(private readonly jwtService: JwtService) {}

  /**
   * Busca al administrador por correo y compara la contraseña con el hash
   * guardado (bcrypt). Si el correo no existe o la contraseña no coincide,
   * responde 401 con el mismo mensaje, para no revelar cuál de los dos falló.
   * Si todo coincide, firma un token JWT con un identificador único (jti).
   */
  async iniciarSesion(correo: string, contrasena: string) {
    const administrador = await AdministradorRepository.buscarPorCorreo(correo);
    if (!administrador) {
      throw new UnauthorizedException(MensajesError.CREDENCIALES_INVALIDAS);
    }

    const esValida = await bcrypt.compare(contrasena, administrador.contrasena);
    if (!esValida) {
      throw new UnauthorizedException(MensajesError.CREDENCIALES_INVALIDAS);
    }

    const payload: PayloadJWT = {
      idUsuario: administrador.id,
      rol: ERoles.ADMINISTRADOR,
    };

    return {
      mensaje: 'Bienvenido administrador',
      // jwtid: identificador único del token, para poder cerrarlo en el logout.
      token: await this.jwtService.signAsync(payload, { jwtid: randomUUID() }),
      administrador: {
        id: administrador.id,
        nombre: administrador.nombre,
        correo: administrador.correo,
      },
    };
  }

  // RF-02: el token queda inválido aunque alguien lo haya guardado.
  /**
   * Cierra la sesión guardando el identificador del token (jti) en la tabla
   * token_revocado hasta que venza. Desde ese momento, AdministradorGuard
   * rechaza ese token aunque alguien lo haya copiado.
   */
  async cerrarSesion(usuario: PayloadJWT) {
    if (usuario.jti && usuario.exp) {
      await TokenRevocadoRepository.revocar(
        usuario.jti,
        new Date(usuario.exp * 1000),
      );
    }
    return {
      mensaje: 'Sesión cerrada correctamente.',
    };
  }
}
