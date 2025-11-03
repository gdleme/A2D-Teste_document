import { Controller, Inject, Param, Sse } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { fromEvent, map } from 'rxjs';

@Controller('/notification')
export class NotificationsController {
  constructor(@Inject(EventEmitter2) private readonly eventEmitter: EventEmitter2) {}

  @Sse('/to/:email')
  async sse(@Param('email') email: string) {
    const EVENT = `notification-to-${email}`;

    return fromEvent(this.eventEmitter, EVENT).pipe(map((data) => ({ data }) as MessageEvent));
  }
}
