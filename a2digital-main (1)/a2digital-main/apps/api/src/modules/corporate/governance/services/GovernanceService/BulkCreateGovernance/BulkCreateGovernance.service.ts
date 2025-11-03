import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';
import { XlsxService } from 'src/shared/xlsx/services/xlsx.service';
import { GovernanceService } from '../governance.service';
import type { IBulkCreateGovernanceService } from './IBulkCreateGovernance.service';

@Injectable()
export class BulkCreateGovernanceService implements IBulkCreateGovernanceService {
  constructor(
    @Inject('IUsersRepository')
    private readonly usersRepository: IUsersRepository,

    @Inject(GovernanceService)
    private readonly governanceService: GovernanceService,

    @Inject(XlsxService)
    private readonly xlsxService: XlsxService
  ) {}
  public async execute(
    params: IBulkCreateGovernanceService.Params
  ): Promise<IBulkCreateGovernanceService.Result> {
    const { userId, file } = params;

    if (!file) {
      throw new BadRequestException('Missing file');
    }

    const user = await this.usersRepository.findUserById(userId);

    if (!user) {
      throw new BadRequestException(`User with id = ${userId} not found`);
    }

    const data: { 'ID Net Office': string; CNPJ: string; Notificação: string }[] =
      await this.xlsxService.readFile(file);

    const responseData = {
      success: 0,
      errors: []
    };

    for await (const row of data) {
      const cnpj = row['CNPJ'];
      const netOfficeClientId = row['ID Net Office'];
      const notificationRecipients = row['Notificação'];

      if (!cnpj) {
        responseData.errors.push({ cnpj, error: 'Cnpj column is missing' });
        continue;
      }

      if (!netOfficeClientId) {
        responseData.errors.push({ cnpj, error: 'ID Net Office column is missing' });
        continue;
      }

      try {
        await this.governanceService.create({
          user,
          netOfficeClientId: netOfficeClientId.trim(),
          cnpj: cnpj
            .toString()
            .trim()
            .replace(/[^0-9]/g, ''),
          notificationRecipients: notificationRecipients
            ? String(notificationRecipients)
                .split(',')
                .map((notification) => notification.trim())
            : []
        });

        responseData.success = responseData.success + 1;
      } catch (error) {
        responseData.errors.push({ cnpj, error: error.message });
      }
    }

    return responseData;
  }
}
