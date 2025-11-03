// src/auth/jwt.strategy.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
        ExtractJwt.fromAuthHeaderAsBearerToken(),
        (req) => {
          // Verifica se o token está no cookie
          if (req && req.cookies && req.cookies['auth_token']) {
            return req.cookies['auth_token'];
          }
          return null;
        },
      ]),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('JWT_SECRET') || 'seuSegredoMuitoSecreto',
    });
  }

  async validate(payload: any) {
    try {
      // Verifica se o token está expirado
      const now = Math.floor(Date.now() / 1000);
      if (payload.exp && payload.exp < now) {
        throw new UnauthorizedException('Token expirado');
      }

      return { 
        userId: payload.sub, 
        username: payload.username,
        role: payload.role 
      };
    } catch (error) {
      console.error('Erro na validação do token:', error);
      throw new UnauthorizedException('Token inválido');
    }
  }
}

