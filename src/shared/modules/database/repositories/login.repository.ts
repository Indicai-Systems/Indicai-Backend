import { Injectable, NotImplementedException } from '@nestjs/common';

import mongoose from 'mongoose';
import { PaginationInterface } from 'src/shared/interfaces/pagination.interface';
import { MongoPrismaService } from '../../prisma/services/mongo-prisma.service';
import { RepositoryInterface } from '../interfaces';
import { LoginModel } from '../models';

@Injectable()
export class LoginRepository implements RepositoryInterface<
  LoginModel,
  mongoose.Types.ObjectId
> {
  constructor(private readonly prismaService: MongoPrismaService) {}
  async find(id: mongoose.Types.ObjectId): Promise<Partial<LoginModel | null>> {
    return await this.prismaService.logins.findFirst({
      where: {
        id: id.toString(),
      },
      select: {
        userUuid: true,
      },
    });
  }

  async findByEmail(
    email: string,
  ): Promise<{ userUuid: string; password: string | null } | null> {
    return await this.prismaService.logins.findUnique({
      where: {
        email,
      },
      select: {
        userUuid: true,
        password: true,
      },
    });
  }

  findMany(params: {
    pagination?: PaginationInterface;
    where?: any;
  }): Promise<Partial<LoginModel>[]> {
    throw new NotImplementedException();
  }

  count(where?: any): Promise<number> {
    throw new NotImplementedException();
  }

  create(data: any): Promise<Partial<LoginModel>> {
    throw new NotImplementedException();
  }

  update(id: mongoose.Types.ObjectId, data: any): Promise<Partial<LoginModel>> {
    throw new NotImplementedException();
  }

  delete(id: mongoose.Types.ObjectId): Promise<void> {
    throw new NotImplementedException();
  }
}
