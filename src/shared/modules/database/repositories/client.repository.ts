import { Injectable, NotImplementedException } from '@nestjs/common';
import { PaginationInterface } from 'src/shared/interfaces/pagination.interface';
import { SqlPrismaService } from '../../prisma/services';
import { ClientModel } from '../models';
import { RepositoryInterface } from '../interfaces';

@Injectable()
export class ClientRepository implements RepositoryInterface<
  ClientModel,
  string
> {
  constructor(private readonly prismaService: SqlPrismaService) {}
  async find(id: string): Promise<Partial<ClientModel | null>> {
    return await this.prismaService.clients.findUnique({
      where: {
        pk_uuid: id,
      },
      select: {
        pk_uuid: true,
      },
    });
  }

  findMany(params: {
    pagination?: PaginationInterface;
    where?: any;
  }): Promise<Partial<ClientModel>[]> {
    throw new NotImplementedException();
  }

  count(where?: any): Promise<number> {
    throw new NotImplementedException();
  }

  create(data: any): Promise<Partial<ClientModel>> {
    throw new NotImplementedException();
  }

  update(id: string, data: any): Promise<Partial<ClientModel>> {
    throw new NotImplementedException();
  }

  delete(id: string): Promise<void> {
    throw new NotImplementedException();
  }
}
