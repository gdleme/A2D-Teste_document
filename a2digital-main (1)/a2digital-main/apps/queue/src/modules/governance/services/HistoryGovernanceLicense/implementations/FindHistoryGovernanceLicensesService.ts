import { Inject, Injectable } from '@nestjs/common';
import { render } from '@react-email/render';
import { differenceInDays } from 'date-fns';
import { MailService } from 'mail';
import type { IHistoryGovernanceLicensesRepository } from 'src/modules/governance/storage/repositories/HistoryGovernanceLicense';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';
import { A2LicenseExpirationEmail } from 'transactional';

import type { IFindHistoryGovernanceLicensesService } from '../interfaces/IFindHistoryGovernanceLicensesService';

@Injectable()
export class FindHistoryGovernanceLicensesService implements IFindHistoryGovernanceLicensesService {
  constructor(
    @Inject('IHistoryGovernanceLicensesRepository')
    private readonly historyGovernanceLicensesRepository: IHistoryGovernanceLicensesRepository,

    @Inject('IUsersRepository')
    private readonly usersRepository: IUsersRepository,

    @Inject(MailService)
    private readonly mailService: MailService
  ) {}
  public async execute(): Promise<object[]> {
    const currentDate = new Date();
    const notificationsToSend: { id: string; recipients: string[]; name: string; title: string; daysRemaining: number }[] = [];

    const historyGovernanceLicenses = await this.historyGovernanceLicensesRepository.findHistoryGovernanceLicenses();

    for await (const historyGovernanceLicense of historyGovernanceLicenses) {
      if (historyGovernanceLicense.governance.isActive) {
        historyGovernanceLicense.expiredAt.setHours(
          currentDate.getHours(),
          currentDate.getMinutes(),
          currentDate.getSeconds(),
          currentDate.getMilliseconds()
        );

        const daysRemaining = differenceInDays(historyGovernanceLicense.expiredAt, currentDate);

        if (historyGovernanceLicense.license.daysBeforeNotification.find((item) => item === daysRemaining)) {
          notificationsToSend.push({
            id: historyGovernanceLicense.idNav,
            daysRemaining,
            title: historyGovernanceLicense.license.title,
            name: historyGovernanceLicense.governance.owner.name,
            recipients: historyGovernanceLicense.governance.governanceNotificationRecipient.map((notification) => notification.email)
          });
        }
      }
    }

    for await (const notification of notificationsToSend) {
      for await (const recipient of notification.recipients) {
        await this.sendNotification(recipient, notification.name, notification.name, notification.daysRemaining);
      }
    }

    return notificationsToSend;
  }

  private async sendNotification(email: string, companyName: string, title: string, daysRemaining: number) {
    const to = [
      {
        email,
        type: 'to'
      }
    ];

    const html = await render(A2LicenseExpirationEmail({ companyName, expirationDays: daysRemaining }), {
      pretty: true
    });

    await this.mailService.send({ html, text: undefined, subject: 'Expiração de licença', to });
  }
}
