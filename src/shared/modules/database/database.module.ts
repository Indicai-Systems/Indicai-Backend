import { Module } from '@nestjs/common';
import { ClientRepository, LoginRepository, VendorRepository } from './repositories';


@Module({
  providers: [LoginRepository, VendorRepository, ClientRepository],
  exports: [LoginRepository, VendorRepository, ClientRepository],
})
export class DatabaseModule {}
