import { Body, Controller, HttpStatus, Inject, Post, Res } from '@nestjs/common';
import type { Response } from 'express';
import { ContactService } from '../services/contact.service';
import type { ContactValidator } from '../validators/contact.validator';

@Controller('contact')
export class ContactController {
  constructor(
    @Inject(ContactService)
    private readonly contactService: ContactService
  ) {}

  @Post()
  public async create(@Body() body: ContactValidator, @Res() res: Response) {
    await this.contactService.execute(body);

    return res.status(HttpStatus.OK).end();
  }
}
