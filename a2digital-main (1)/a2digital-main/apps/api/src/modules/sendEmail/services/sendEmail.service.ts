import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { MailService } from 'mail';
import type { ISendEmailDTO } from '../dtos';

@Injectable()
export class SendEmailService {
  constructor(@Inject(MailService) private readonly mailService: MailService) {}

  public async execute(data: ISendEmailDTO) {
    const emailText = `Nome: ${data.name}\nDe: ${data.emailFrom}\nPara: ${data.emailTo}\nMensagem: ${data.message}`;

    try {
      await this.mailService.send({
        html: '',
        text: emailText,
        subject: `Contato - ${data.emailFrom}`,
        to: [
          {
            type: 'to',
            email: data.emailTo
          }
        ]
      });
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }
}
