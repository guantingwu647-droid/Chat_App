import { IBaseRepository } from '#base-interfaces/repository.js';
import { Model, ModelStatic } from 'sequelize';

export class BaseRepository<T extends Model> implements IBaseRepository<T> {
    constructor(protected readonly db: ModelStatic<T>) {}
    getAll(): Promise<T[]> {
        return this.db.findAll();
    }
    getById(id: number): Promise<T | null> {
        return this.db.findByPk(id);
    }
    create(data: Partial<T>): Promise<T> {
        return this.db.create(data as any);
    }
    async update(id: number, data: Partial<T>): Promise<number> {
        const [updated] = await this.db.update(data, { where: { id } as any });
        return updated;
    }
    async delete(id: number): Promise<void> {
        await this.db.destroy({ where: { id } as any });
    }
}
