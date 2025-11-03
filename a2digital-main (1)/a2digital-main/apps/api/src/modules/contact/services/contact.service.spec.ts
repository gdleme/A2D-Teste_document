import { BadRequestException } from '@nestjs/common';
import { ContactService } from './contact.service';

describe('ContactService', () => {
  let contactService: ContactService;
  const mockMailService = {
    send: jest.fn()
  };

  beforeAll(() => {
    contactService = new ContactService(mockMailService);
  });

  afterEach(() => {
    mockMailService.send.mockClear();
  });

  it('should able to send a contact email', async () => {
    const contactData = {
      name: 'John Doe',
      email: 'john@example.com',
      message: 'Hello, this is a test message'
    };

    const contact = await contactService.execute(contactData);

    expect(contact).toBeUndefined();
    expect(mockMailService.send).toHaveBeenCalledWith(
      expect.objectContaining({
        text: expect.stringContaining(contactData.name),
        subject: 'Fale Conosco',
        to: expect.arrayContaining([
          {
            type: 'to',
            email: process.env.SUPPORT_TO_EMAIL
          }
        ])
      })
    );
  });

  it('should throw an error if sending the email fails', async () => {
    const contactData = {
      name: 'John Doe',
      email: 'johndoe@example.com',
      message: 'Hello, this is a test message'
    };

    mockMailService.send.mockRejectedValue(new Error('Mail sending failed.'));

    try {
      await contactService.execute(contactData);
    } catch (error) {
      expect(error).toBeInstanceOf(BadRequestException);
      expect(error).toHaveProperty('message', 'Mail sending failed.');
    }
  });
});
