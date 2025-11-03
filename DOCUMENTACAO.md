# 🍽️ Restaurant Analytics - Sistema de Análise de Vendas

## Apresentação do Projeto

Bem-vindo ao **Restaurant Analytics**, uma solução completa para gestão e análise de vendas em estabelecimentos de alimentação. Este projeto foi desenvolvido para fornecer insights valiosos sobre o desempenho das vendas, permitindo uma tomada de decisão baseada em dados.

### Objetivos
- Fornecer uma visão abrangente das vendas
- Identificar tendências e padrões de consumo
- Facilitar a tomada de decisão estratégica
- Otimizar operações e aumentar a eficiência

### Tecnologias Utilizadas
- **Backend**: 
  - NestJS com TypeScript
  - Endpoints RESTful
  - Sistema de validação de dados
  - Mapeamento automático de DTOs
- **Frontend**:
  - Next.js 13+ com App Router
  - TypeScript para type safety
  - TailwindCSS para estilização
  - React Query para gerenciamento de estado e cache
- **Banco de Dados**: PostgreSQL
- **Autenticação**: JWT
- **Documentação**: Swagger/OpenAPI
- **Containerização**: Docker

## 🚀 Funcionalidades Principais

### 1. Gestão de Vendas
- Cadastro e consulta de vendas
- Filtros avançados por data, loja e canal
- Atualização de status em tempo real
- Histórico completo de transações

### 2. Relatórios e Análises
- Vendas por período personalizado
- Análise de desempenho por loja
- Comparativo entre canais de venda
- Métricas de conversão e ticket médio

### 3. Segurança
- Autenticação JWT
- Controle de acesso baseado em perfis
- Proteção contra injeção SQL
- Validação de dados em todas as requisições

---

## Histórico de Desenvolvimento

### 30/10/2025 - Início do Projeto
- Configuração inicial do projeto
- Estruturação do backend em NestJS
- Estruturação do frontend em Next.js
- Definição da arquitetura e tecnologias

### 03/11/2025 - Sprint 1: Configuração e Filtros
- ✅ Configuração dos ambientes de desenvolvimento
  - Backend rodando na porta 3000
  - Frontend rodando na porta 3001
  - Configuração do CORS para permitir comunicação entre serviços
  
- ✅ Implementação do Sistema de Autenticação
  - Autenticação via JWT
  - Proteção de rotas no backend
  - Armazenamento seguro do token no frontend
  
- ✅ Desenvolvimento dos Filtros de Dados
  - Implementação do filtro por data
  - Implementação do filtro por status
  - Implementação do filtro por canal
  - Sistema de mapeamento de status para compatibilidade API/UI
  
- ✅ Melhorias na Interface
  - Componente DashboardFilters para filtros unificados
  - Feedback visual durante carregamento
  - Tratamento de erros e mensagens ao usuário
  
- 🔄 Em Andamento
  - Refinamento do sistema de filtros
  - Otimização das chamadas à API
  - Melhorias na experiência do usuário

### Status dos Filtros
- Data Range: ✅ Funcionando
- Status:
  - Valores suportados: pending, confirmed, preparing, ready, delivered, cancelled, refunded
  - Mapeamento implementado: COMPLETED → delivered, CANCELLED → cancelled
  - Interface atualizada para exibir valores formatados
- Canal de Vendas: ✅ Funcionando
- Nome do Cliente: ✅ Funcionando

## 📊 Demonstração dos Recursos

### 1. Painel de Controle
Visualização em tempo real das principais métricas:
- Total de vendas do dia
- Ticket médio
- Vendas por canal
- Status das entregas

### 2. Relatórios Personalizáveis
- Exportação em múltiplos formatos (PDF, Excel)
- Filtros avançados
- Gráficos interativos
- Comparativo entre períodos

### 3. Mobile Responsivo
- Interface adaptável para diferentes dispositivos
- Acesso rápido às principais informações
- Notificações em tempo real

## 🔐 Segurança e Controle de Acesso

### Autenticação e Autorização
- **Login Seguro**: Autenticação JWT com tempo de expiração
- **Controle de Acesso**: Diferentes níveis de permissão
- **Proteção de Dados**: Criptografia de informações sensíveis
- **Auditoria**: Logs de atividades do sistema

### Endpoints Protegidos
- Todas as rotas de vendas exigem autenticação
- Validação de permissões em operações sensíveis
- Rate limiting para prevenir abusos

## 💡 Destaques Técnicos

### Arquitetura do Sistema
- **Backend Modular**: Estrutura organizada em módulos
- **Clean Architecture**: Separação clara de responsabilidades
- **Injeção de Dependências**: Facilita testes e manutenção
- **Migrations**: Controle de versão do banco de dados

### Boas Práticas
- Código limpo e documentado
- Tratamento de erros consistente
- Padrões RESTful
- Documentação automática com Swagger

### Serviço (`SalesService`)
Métodos implementados:
- `findAll()` - Lista todas as vendas
- `findOne(id)` - Busca uma venda por ID
- `findByDateRange(startDate, endDate)` - Filtra vendas por período
- `findByStore(storeId)` - Filtra vendas por loja
- `findByChannel(channelId)` - Filtra vendas por canal
- `findByStatus(status)` - Filtra vendas por status
- `findByStatusPaginated(status, page, limit)` - Paginação de vendas por status

### Controlador (`SalesController`)
Endpoints disponíveis:

#### 🔍 Consultas Básicas
- `GET /sales` - Lista todas as vendas
- `GET /sales/:id` - Busca uma venda específica

#### 📅 Filtros
- `GET /sales/date-range?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD` - Vendas por período
- `GET /sales/store/:storeId` - Vendas por loja
- `GET /sales/channel/:channelId` - Vendas por canal
- `GET /sales/status/:status` - Vendas por status
- `GET /sales/status/:status/paginated?page=1&limit=10` - Vendas paginadas por status

## 📈 Módulo de Relatórios

### Serviço (`SalesReportService`)
- `getSalesByPeriod(startDate, endDate)` - Relatório de vendas por período
- `getSalesSummaryByStatus()` - Resumo de vendas por status
- `getSalesByChannel()` - Vendas agrupadas por canal

### Controlador (`SalesReportController`)
- `GET /reports/sales/by-period` - Relatório de vendas por período
- `GET /reports/sales/summary-by-status` - Resumo por status
- `GET /reports/sales/by-channel` - Vendas por canal

## 📚 Documentação da API

### Swagger UI
- Acesso: `http://localhost:3000/api`
- Autenticação: Bearer Token JWT
- Documentação interativa com exemplos
- Esquemas de requisição/resposta

### Detalhes da Documentação
- Descrições detalhadas de cada endpoint
- Exemplos de requisições e respostas
- Códigos de status HTTP documentados
- Validação de parâmetros
- Esquemas de erros

### Como Usar
1. Faça login em `/auth/login` para obter o token JWT
2. Clique no botão "Authorize" no Swagger UI
3. Insira: `Bearer seu-token-jwt-aqui`
4. Explore os endpoints disponíveis

### Endpoints em Produção
- `GET /metadata/statuses` - Lista todos os status disponíveis
  - Retorna: ["CANCELLED", "COMPLETED"]
  - Uso: Alimenta os filtros de status no frontend

- `GET /dashboard` - Dashboard principal com filtros
  - Parâmetros:
    - startDate (YYYY-MM-DD)
    - endDate (YYYY-MM-DD)
    - status (lowercase: pending, confirmed, etc)
    - salesChannelId (opcional)
    - customerName (opcional)

- `GET /sales/date-range` - Vendas por período com filtros
  - Mesmos parâmetros do endpoint dashboard

### Guia de Mapeamento de Status
Frontend → Backend
```
COMPLETED → delivered
CANCELLED → cancelled
PENDING   → pending
```

Backend → Frontend
```
delivered  → Completed
cancelled → Cancelled
pending   → Pending
```

## 🎯 Resultados e Benefícios

### Para Gestores
- Visão clara do desempenho das lojas
- Identificação de oportunidades de melhoria
- Redução de custos operacionais
- Aumento da eficiência nas operações
- Filtros avançados para análise de dados:
  - Filtro por período personalizado
  - Filtro por status de venda
  - Filtro por canal de venda
  - Busca por nome do cliente

### Para Atendentes
- Interface intuitiva e fácil de usar
- Processo de venda otimizado
- Acesso rápido a informações importantes
- Redução de erros operacionais



### Bugs Conhecidos e Soluções
1. Status Filter (Resolvido ✅)
   - Problema: API esperava status em lowercase, frontend enviava em uppercase
   - Solução: Implementado sistema de mapeamento em constants.ts
   - Arquivo: frontend/src/lib/constants.ts

2. CORS e Portas (Resolvido ✅)
   - Frontend: porta 3001
   - Backend: porta 3000
   - CORS configurado para permitir comunicação


## 🛠️ Como Executar o Projeto

### Requisitos Mínimos
- Node.js 16+ (LTS recomendado)
- PostgreSQL 13+ ou Docker
- NPM ou Yarn

### Configuração de Ambiente (Dev)
- Frontend (Next.js) roda em `http://localhost:3001`
- Backend (NestJS) roda em `http://localhost:3000`
- CORS já permite `http://localhost:3001`

Variáveis de ambiente esperadas no backend:

```
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=challenge
DB_PASSWORD=challenge_2024
DB_NAME=challenge_db
JWT_SECRET=supersecret_dev_key
NODE_ENV=development
```

Variáveis de ambiente no frontend:

```
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### Configuração Rápida

1. **Configurar o projeto**
   ```bash
   # No diretório backend
   cd backend
   npm install
   npm run start:dev # Inicia na porta 3000
   
   # Em outro terminal, no diretório frontend
   cd frontend
   npm install
   # Criar .env.local com:
   # NEXT_PUBLIC_API_URL=http://localhost:3000
   npm run dev # Inicia na porta 3001
   ```

2. **Instalar dependências**
   ```bash
   npm install
   ```

3. **Configurar ambiente**
   Copie o arquivo `.env.example` para `.env` e ajuste as configurações

4. **Iniciar banco de dados**
   ```bash
   docker-compose up -d
   ```

5. **Executar migrações**
   ```bash
   npm run typeorm migration:run
   ```

6. **Iniciar o servidor**
   ```bash
   npm run start:dev
   ```

7. **Acessar documentação**
   Abra o navegador em: [http://localhost:3000/api](http://localhost:3000/api)

### Executando o Frontend (Dev)
```bash
cd frontend
npm install
npm run dev # sobe em http://localhost:3001
```

### Executando o Projeto
```bash
# Instalar dependências
npm install

# Iniciar banco de dados (Docker)
docker-compose up -d

# Executar migrações
npm run typeorm migration:run

# Iniciar servidor em modo desenvolvimento
npm run start:dev
```

