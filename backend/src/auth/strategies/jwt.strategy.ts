import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'cambiar-esto-en-produccion',
    });
  }

  async validate(payload: any) {
    // Lo que devuelve esta función queda disponible como "request.user"
    // en cualquier ruta protegida
    return { userId: payload.sub, email: payload.email, role: payload.role };
  }
}