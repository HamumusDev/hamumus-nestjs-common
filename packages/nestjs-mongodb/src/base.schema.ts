import { Prop, Schema } from '@nestjs/mongoose';
import { type HydratedDocument } from 'mongoose';

@Schema({ timestamps: true })
export abstract class BaseSchema {
  @Prop({ default: false })
  isDeleted: boolean;

  @Prop({ default: null })
  deletedAt: Date | null;

  createdAt: Date;
  updatedAt: Date;
}

export type BaseDocument<T extends BaseSchema> = HydratedDocument<T>;
