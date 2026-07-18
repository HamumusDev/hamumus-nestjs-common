import { type FilterQuery, type Model, type UpdateQuery } from 'mongoose';

import { type BaseDocument, type BaseSchema } from './base.schema';

export abstract class BaseRepository<T extends BaseSchema> {
  constructor(protected readonly model: Model<T>) {}

  findAll(filter: FilterQuery<T> = {}): Promise<BaseDocument<T>[]> {
    return this.model.find({ ...filter, isDeleted: false }).exec();
  }

  findOne(filter: FilterQuery<T>): Promise<BaseDocument<T> | null> {
    return this.model.findOne({ ...filter, isDeleted: false }).exec();
  }

  findById(id: string): Promise<BaseDocument<T> | null> {
    return this.model.findById(id).exec();
  }

  create(data: Partial<T>): Promise<BaseDocument<T>> {
    return this.model.create(data);
  }

  update(id: string, data: UpdateQuery<T>): Promise<BaseDocument<T> | null> {
    return this.model
      .findByIdAndUpdate(id, data, { new: true })
      .exec();
  }

  async softDelete(id: string): Promise<void> {
    await this.model.findByIdAndUpdate(id, {
      isDeleted: true,
      deletedAt: new Date(),
    });
  }

  count(filter: FilterQuery<T> = {}): Promise<number> {
    return this.model.countDocuments({ ...filter, isDeleted: false }).exec();
  }
}
