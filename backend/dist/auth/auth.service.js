"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
let AuthService = class AuthService {
    constructor(jwtService) {
        this.jwtService = jwtService;
    }
    async validateUser(username, pass) {
        console.log(`Validando usuário: ${username}`);
        console.log(`Senha fornecida: ${pass ? '***' : 'não fornecida'}`);
        const isValidUser = username === 'admin' && pass === 'admin123';
        if (isValidUser) {
            console.log(`Usuário ${username} autenticado com sucesso`);
            const _a = { username, password: pass }, { password } = _a, result = __rest(_a, ["password"]);
            return result;
        }
        console.log(`Falha na autenticação para o usuário: ${username}`);
        return null;
    }
    async login(loginDto) {
        console.log('Tentativa de login para:', loginDto.username);
        const user = await this.validateUser(loginDto.username, loginDto.password);
        if (!user) {
            console.log('Credenciais inválidas para:', loginDto.username);
            throw new common_1.UnauthorizedException('Credenciais inválidas');
        }
        const payload = {
            username: user.username,
            sub: '1',
            role: 'admin'
        };
        console.log('Gerando token JWT para:', user.username);
        const token = this.jwtService.sign(payload, {
            expiresIn: '24h'
        });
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
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map