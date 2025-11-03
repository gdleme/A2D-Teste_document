import { Module } from '@nestjs/common';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import {
  IUserProjectsRepositoryToken,
  PostgresUserProjectsRepository
} from './repositories/UserProjectsRepository';
import { UsersRepository } from './repositories/UsersRepository/implementations/Users.repository';

@Module({
  providers: [
    PrismaService,
    {
      provide: 'IUsersRepository',
      useClass: UsersRepository
    },
    {
      provide: IUserProjectsRepositoryToken,
      useClass: PostgresUserProjectsRepository
    }
  ],
  exports: ['IUsersRepository', IUserProjectsRepositoryToken]
})
export class UserModule {}
