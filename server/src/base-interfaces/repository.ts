export interface IBaseRepository<T> {
    getAll(): Promise<T[]>;
    getById(id: number): Promise<T | null>;
    create(data: T): Promise<T>;
    update(id: number, data: T): Promise<number>;
    delete(id: number): Promise<void>;
}
