import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { MailService } from 'mail';
import type { IContactSendDTO } from '../dtos';

@Injectable()
export class ContactService {
  constructor(@Inject(MailService) private readonly mailService: MailService) {}

  public async execute(data: IContactSendDTO) {
    const emailTo = process.env.SUPPORT_TO_EMAIL;
    const contactText = `Nome: ${data.name}\nEmail: ${data.email}\nMensagem: ${data.message}`;

    const sendEmail = {
      text: contactText,
      html: contactText,
      subject: 'Fale Conosco',
      to: [
        {
          type: 'to',
          email: emailTo
        }
      ]
    };

    try {
      await this.mailService.send(sendEmail);
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }
}
