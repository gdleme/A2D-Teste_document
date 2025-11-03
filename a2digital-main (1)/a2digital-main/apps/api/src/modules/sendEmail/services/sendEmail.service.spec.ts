import { BadRequestException } from '@nestjs/common';
import type { MailService } from 'mail';
import type { ISendEmailDTO } from '../dtos';
import { SendEmailService } from './sendEmail.service';

describe('SendEmailService', () => {
  const mockData: ISendEmailDTO = {
    name: 'John Doe',
    emailFrom: 'john.doe@example.com',
    emailTo: 'recipient@example.com',
    message: 'Hello, this is a test email!'
  };

  let sendEmailService: SendEmailService;
  let mailServiceMock: jest.Mocked<MailService>;

  beforeEach(() => {
    mailServiceMock = {
      send: jest.fn()
    } as jest.Mocked<MailService>;

    sendEmailService = new SendEmailService(mailServiceMock);
  });

  describe('execute', () => {
    it('should send email successfully', async () => {
      await sendEmailService.execute(mockData);

      expect(mailServiceMock.send).toHaveBeenCalledWith({
        html: '',
        text: expect.stringContaining('Nome: John Doe'),
        subject: 'Contato - john.doe@example.com',
        to: [
          {
            type: 'to',
            email: 'recipient@example.com'
          }
        ]
      });
    });

    it('should throw BadRequestException on email send failure', async () => {
      mailServiceMock.send.mockRejectedValue(new Error('Email sending failed'));

      expect.assertions(2);

      try {
        await sendEmailService.execute(mockData);
      } catch (error) {
        expect(error).toBeInstanceOf(BadRequestException);
        expect(error).toHaveProperty('message', 'Email sending failed');
      }
    });
  });
});
