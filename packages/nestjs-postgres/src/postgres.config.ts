import { type TypeOrmModuleOptions } from '@nestjs/typeorm';

export interface PostgresConfig {
  host: string;
  port: number;
  username: string;
  password: string;
  database: string;
  synchronize?: boolean;   // true in dev, false in prod
  ssl?: boolean;
}

export function buildTypeOrmConfig(config: PostgresConfig): TypeOrmModuleOptions {
  return {
    type: 'postgres',
    host: config.host,
    port: config.port,
    username: config.username,
    password: config.password,
    database: config.database,
    synchronize: config.synchronize ?? false,
    ssl: config.ssl ? { rejectUnauthorized: false } : false,
    autoLoadEntities: true,   // picks up entities registered via forFeature()
  };
}
