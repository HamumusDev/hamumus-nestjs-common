import { type DynamicModule, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { buildTypeOrmConfig, type PostgresConfig } from './postgres.config';

@Module({})
export class PostgresModule {
  static forRoot(config: PostgresConfig): DynamicModule {
    return {
      module: PostgresModule,
      imports: [TypeOrmModule.forRoot(buildTypeOrmConfig(config))],
      exports: [TypeOrmModule],
    };
  }
}
