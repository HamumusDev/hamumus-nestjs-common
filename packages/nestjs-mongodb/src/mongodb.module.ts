import { type DynamicModule, Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

export interface MongodbConfig {
  uri: string;
  dbName?: string;
}

@Module({})
export class MongodbModule {
  static forRoot(config: MongodbConfig): DynamicModule {
    return {
      module: MongodbModule,
      imports: [
        MongooseModule.forRoot(config.uri, {
          dbName: config.dbName,
        }),
      ],
      exports: [MongooseModule],
    };
  }
}
