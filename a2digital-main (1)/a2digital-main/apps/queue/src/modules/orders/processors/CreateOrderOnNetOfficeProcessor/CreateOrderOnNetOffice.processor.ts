import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject } from '@nestjs/common';
import type { Job } from 'bullmq';
import { OrderService } from '../../services';

@Processor('CreateOrderOnNetOffice')
export class CreateOrderOnNetOfficeProcessor extends WorkerHost {
  constructor(
    @Inject(OrderService)
    private readonly orderService: OrderService
  ) {
    super();
  }

  async process(job: Job): Promise<any> {
    const { orderId } = job.data;

    if (orderId) {
      await this.orderService.createOrderOnNetOffice(orderId);
    } else {
      this.orderService.createOrderOnNetOfficeConnector();
    }
  }
}
