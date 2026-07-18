import { type FindManyOptions, type FindOneOptions, Repository } from 'typeorm';

import { type BaseEntity } from './base.entity';

export abstract class BaseRepository<T extends BaseEntity> {
  constructor(protected readonly repo: Repository<T>) {}

  findAll(options?: FindManyOptions<T>): Promise<T[]> {
    return this.repo.find(options);
  }

  findOne(options: FindOneOptions<T>): Promise<T | null> {
    return this.repo.findOne(options);
  }

  findById(id: string): Promise<T | null> {
    return this.repo.findOne({ where: { id } as never });
  }

  create(data: Partial<T>): Promise<T> {
    const entity = this.repo.create(data as never);
    return this.repo.save(entity as never);
  }

  async update(id: string, data: Partial<T>): Promise<T | null> {
    await this.repo.update(id, data as never);
    return this.findById(id);
  }

  async softDelete(id: string): Promise<void> {
    await this.repo.softDelete(id);
  }

  count(options?: FindManyOptions<T>): Promise<number> {
    return this.repo.count(options);
  }
}
