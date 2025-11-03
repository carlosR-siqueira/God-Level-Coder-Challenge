"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.databaseConfig = void 0;
const getNumber = (value, defaultValue) => {
    if (!value)
        return defaultValue;
    const parsed = parseInt(value, 10);
    return isNaN(parsed) ? defaultValue : parsed;
};
exports.databaseConfig = {
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: getNumber(process.env.DB_PORT, 5432),
    username: process.env.DB_USERNAME || 'challenge',
    password: process.env.DB_PASSWORD || 'challenge_2024',
    database: process.env.DB_NAME || 'challenge_db',
    entities: [__dirname + '/../**/*.entity{.ts,.js}'],
    synchronize: false,
    logging: process.env.NODE_ENV === 'development',
    migrations: [__dirname + '/../database/migrations/*{.ts,.js}'],
    migrationsRun: false,
    migrationsTableName: 'migrations',
};
//# sourceMappingURL=database.config.js.map