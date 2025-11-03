import { Strategy } from 'passport-local';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private authService: AuthService) {
    super({
      usernameField: 'username',
      passwordField: 'password',
    });
  }

  async validate(username: string, password: string): Promise<any> {
    console.log('Validando credenciais para o usuário:', username);
    
    try {
      const user = await this.authService.validateUser(username, password);
      
      if (!user) {
        console.log('Credenciais inválidas para o usuário:', username);
        throw new UnauthorizedException('Credenciais inválidas');
      }
      
      console.log('Usuário autenticado com sucesso:', username);
      return user;
    } catch (error) {
      console.error('Erro durante a validação do usuário:', error);
      throw error;
    }
  }
}
