import mailchimpTx, { type MessageAttachment } from '@mailchimp/mailchimp_transactional';
import { Injectable } from '@nestjs/common';
import type { AxiosError } from 'axios';

interface MailServiceSend {
  text?: string;
  html?: unknown;
  from?: string;
  subject: string;
  attachments?: MessageAttachment[];
  to: { email: string; type: string }[];
}

@Injectable()
export class MailService {
  async sendWithTemplate(
    to,
    template_name,
    merges,
    attachments?
  ): Promise<mailchimpTx.MessagesSendResponse[] | AxiosError<any> | any> {
    const apiKey = process.env.MAILCHIMP_API_KEY || '';
    const emailAuthor = process.env.FROM_EMAIL;
    const mailchimp = mailchimpTx(apiKey);

    const message: any = {
      from_email: emailAuthor,
      to,
      global_merge_vars: merges,
      merge: true
    };

    if (attachments && attachments.length > 0) {
      message.attachments = attachments;
    }

    const withTemplate = {
      template_name,
      template_content: [],
      message
    };

    const response = await mailchimp.messages.sendTemplate(withTemplate);

    return response;
  }

  async send({
    subject,
    text,
    html,
    to,
    from,
    attachments = []
  }: MailServiceSend): Promise<mailchimpTx.MessagesSendResponse[] | AxiosError<any> | any> {
    const apiKey = process.env.MAILCHIMP_API_KEY || '';
    const emailAuthor = process.env.FROM_EMAIL;
    const mailchimp = mailchimpTx(apiKey);

    const message = {
      from_email: from ?? emailAuthor,
      subject,
      text,
      html,
      to
    } as mailchimpTx.MessagesMessage;

    if (attachments && attachments.length > 0) {
      message.attachments = attachments;
    }

    const response = await mailchimp.messages.send({ message });

    return response;
  }
}
