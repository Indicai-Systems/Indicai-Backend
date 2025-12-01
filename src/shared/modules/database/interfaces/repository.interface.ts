import { PaginationInterface } from "src/shared/interfaces";

export interface RepositoryInterface<T, IdType> {
  find(id: IdType): Promise<Partial<T> | null>;
  findMany(params: {
    pagination?: PaginationInterface;
    where?: any;
  }): Promise<Partial<T>[]>;
  count(where?: any): Promise<number>;
  create(data: any): Promise<Partial<T>>;
  update(id: IdType, data: any): Promise<Partial<T>>;
  delete(id: IdType): Promise<void>;
}