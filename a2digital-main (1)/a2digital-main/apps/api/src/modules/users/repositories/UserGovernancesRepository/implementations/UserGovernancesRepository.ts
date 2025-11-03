import { Inject, Injectable } from '@nestjs/common';
import type { ICreateUserGovernanceDTO } from 'src/modules/users/dto/ICreateUserGovernance.dto';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { IUserGovernancesRepository } from '../IUserGovernancesRepository';

@Injectable()
export class UserGovernancesRepository implements IUserGovernancesRepository {
  constructor(@Inject(PrismaService) private prisma: PrismaService) {}

  public async createMany(createUserGovernanceDTO: ICreateUserGovernanceDTO[]): Promise<void> {
    await this.prisma.userGovernance.createMany({
      data: createUserGovernanceDTO,
      skipDuplicates: true
    });
  }
}
