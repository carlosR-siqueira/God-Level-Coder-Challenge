import { TypeOrmModuleOptions } from '@nestjs/typeorm';

// Função auxiliar para converter string para número com valor padrão
const getNumber = (value: string | undefined, defaultValue: number): number => {
  if (!value) return defaultValue;
  const parsed = parseInt(value, 10);
  return isNaN(parsed) ? defaultValue : parsed;
};

export const databaseConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: getNumber(process.env.DB_PORT, 5432),
  username: process.env.DB_USERNAME || 'challenge',
  password: process.env.DB_PASSWORD || 'challenge_2024',
  database: process.env.DB_NAME || 'challenge_db',
  entities: [__dirname + '/../**/*.entity{.ts,.js}'],
  synchronize: false, // Desativado por segurança em produção
  logging: process.env.NODE_ENV === 'development',
  migrations: [__dirname + '/../database/migrations/*{.ts,.js}'],
  migrationsRun: false,
  migrationsTableName: 'migrations',
};
