import { api } from './api';

interface SendEmailData {
  name: string;
  message: string;
  emailTo: string;
  emailFrom: string;
}

export const sendEmail = async (data: SendEmailData): Promise<void> => {
  await api.post('/send-email', data);
};
