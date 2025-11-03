import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async validateUser(username: string, pass: string): Promise<any> {
    console.log(`Validando usuário: ${username}`);
    console.log(`Senha fornecida: ${pass ? '***' : 'não fornecida'}`);
    
    // Em um ambiente real, você buscaria o usuário no banco de dados
    // Aqui estamos usando um usuário fixo para exemplo
    const isValidUser = username === 'admin' && pass === 'admin123';
    
    if (isValidUser) {
      console.log(`Usuário ${username} autenticado com sucesso`);
      const { password, ...result } = { username, password: pass };
      return result;
    }
    
    console.log(`Falha na autenticação para o usuário: ${username}`);
    return null;
  }

  async login(loginDto: LoginDto) {
    console.log('Tentativa de login para:', loginDto.username);
    const user = await this.validateUser(loginDto.username, loginDto.password);
    
    if (!user) {
      console.log('Credenciais inválidas para:', loginDto.username);
      throw new UnauthorizedException('Credenciais inválidas');
    }

    const payload = { 
      username: user.username, 
      sub: '1', // Em produção, use o ID real do usuário
      role: 'admin'
    };
    
    console.log('Gerando token JWT para:', user.username);
    const token = this.jwtService.sign(payload, { 
      expiresIn: '24h' // Expira em 24 horas
    });
    
    // Retorna tanto o token quanto o payload para referência
    const response = {
      success: true,
      token,
      user: {
        id: '1',
        username: user.username,
        role: 'admin',
        name: 'Administrador',
        email: 'admin@example.com'
      }
    };
    
    console.log('Login bem-sucedido para:', user.username);
    return response;
  }
}
