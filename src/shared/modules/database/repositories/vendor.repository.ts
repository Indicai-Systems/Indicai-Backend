import { Injectable, NotImplementedException } from '@nestjs/common';
import { PaginationInterface } from 'src/shared/interfaces/pagination.interface';
import { SqlPrismaService } from '../../prisma/services';
import { RepositoryInterface } from '../interfaces';
import { VendorModel } from '../models';

@Injectable()
export class VendorRepository implements RepositoryInterface<
  VendorModel,
  string
> {
  constructor(private readonly prismaService: SqlPrismaService) {}
  async find(id: string): Promise<Partial<VendorModel | null>> {
    return await this.prismaService.vendors.findUnique({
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
  }): Promise<Partial<VendorModel>[]> {
    throw new NotImplementedException();
  }

  count(where?: any): Promise<number> {
    throw new NotImplementedException();
  }

  create(data: any): Promise<Partial<VendorModel>> {
    throw new NotImplementedException();
  }

  update(id: string, data: any): Promise<Partial<VendorModel>> {
    throw new NotImplementedException();
  }

  delete(id: string): Promise<void> {
    throw new NotImplementedException();
  }
}
