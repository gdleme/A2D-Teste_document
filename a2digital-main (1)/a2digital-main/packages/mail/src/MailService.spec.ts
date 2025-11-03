import { Test, type TestingModule } from '@nestjs/testing';
import { MailService } from './MailService';

jest.mock('@mailchimp/mailchimp_transactional', () => {
  const mockSend = jest.fn().mockImplementation(() => [
    {
      email: 'test@example.com',
      status: 'sent',
      _id: '123',
      reject_reason: '',
      queued_reason: null
    }
  ]);

  const mockModule = jest.fn().mockReturnValue({
    messages: {
      send: mockSend
    }
  });

  return mockModule;
});

describe('MailService', () => {
  let service: MailService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MailService]
    }).compile();

    service = module.get<MailService>(MailService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('send', () => {
    it('should send a message', async () => {
      const request = {
        subject: 'Test Subject',
        text: 'Test Message',
        html: '<p>Test Message</p>',
        to: [{ email: 'test@example.com', type: 'to' }]
      };

      const response = await service.send(request);

      expect(response).toHaveLength(1);
      expect(response[0].email).toBe('test@example.com');
      expect(response[0].status).toBe('sent');
    });
  });
});
