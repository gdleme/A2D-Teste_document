import { Inject, Injectable } from '@nestjs/common';
import type { Billing } from 'database';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { ICreateBillingDTO } from '../../dtos/ICreateBilling.dto';
import type { IUpdateBillingDTO } from '../../dtos/IUpdateBilling.dto';
import type { IBillingsRepository } from './IBillings.repository';

@Injectable()
export class BillingsRepository implements IBillingsRepository {
  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}

  public async create(data: ICreateBillingDTO): Promise<Billing> {
    return this.prisma.billing.create({ data });
  }

  public async findByProjectIdAndTaskId(
    projectId: number,
    taskId: number
  ): Promise<Billing | null> {
    return this.prisma.billing.findFirst({ where: { projectId, tasks: { some: { id: taskId } } } });
  }

  public async update(params: IUpdateBillingDTO): Promise<Billing> {
    return this.prisma.billing.update({ where: { id: params.id }, data: params });
  }
}
