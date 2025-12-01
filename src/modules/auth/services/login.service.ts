import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { randomUUID } from 'crypto';
import { UserTypeEnum } from 'src/shared/enums/user-type.enum';
import { LoginInput } from '../dto/login.input';
import { LoginOutput } from '../dto/login.output';
import { UserTokenRepository } from 'src/shared/modules/cache/repositories';
import {
  ClientRepository,
  LoginRepository,
  VendorRepository,
} from 'src/shared/modules/database/repositories';

@Injectable()
export class LoginService {
  constructor(
    private readonly repository: LoginRepository,
    private readonly clientRepository: ClientRepository,
    private readonly vendorRepository: VendorRepository,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly userTokenRepository: UserTokenRepository,
  ) {}

  async execute(input: LoginInput): Promise<LoginOutput> {
    const { email, password } = input;

    const login = await this.repository.findByEmail(email);
    if (!login || !login.password) {
      throw new NotFoundException('Credenciais incorretas');
    }

    const isMatch = await bcrypt.compare(password, login.password);

    if (!isMatch) {
      throw new NotFoundException('Credenciais incorretas');
    }

    const randomUuid = randomUUID();

    const roles = [
      ...((await this.clientRepository.find(login.userUuid))
        ? [UserTypeEnum.CLIENT]
        : []),
      ...((await this.vendorRepository.find(login.userUuid))
        ? [UserTypeEnum.VENDOR]
        : []),
    ];

    const payload = {
      access_token: await this.jwtService.signAsync(
        { sub: login.userUuid, roles },
        {
          secret: this.configService.get<string>('ACCESS_TOKEN_SECRET'),
          expiresIn: '15min',
        },
      ),
      refresh_token: await this.jwtService.signAsync(
        { sub: login.userUuid, id: randomUuid },
        {
          secret: this.configService.get<string>('REFRESH_TOKEN_SECRET'),
          expiresIn: '3d',
        },
      ),
    };

    const userToken = await this.userTokenRepository.set(
      `user:token:${login.userUuid}`,
      randomUuid,
      259200,
    );

    if (!userToken) {
      throw new InternalServerErrorException('Erro ao autenticar')
    }
    
    return payload;
  }
}
