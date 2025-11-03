import { Body, Controller, HttpStatus, Inject, Post, Res } from '@nestjs/common';
import type { Response } from 'express';
import { SendEmailService } from '../services/sendEmail.service';
import type { SendEmailValidator } from '../validators/sendEmail.validator';

@Controller('send-email')
export class SendEmailController {
  constructor(
    @Inject(SendEmailService)
    private readonly contactService: SendEmailService
  ) {}

  @Post()
  public async create(@Body() body: SendEmailValidator, @Res() res: Response) {
    await this.contactService.execute(body);

    return res.status(HttpStatus.OK).end();
  }
}
