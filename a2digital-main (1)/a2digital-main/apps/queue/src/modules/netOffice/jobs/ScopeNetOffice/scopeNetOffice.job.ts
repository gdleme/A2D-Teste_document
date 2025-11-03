import { type INetOfficeService, INetOfficeServiceToken } from '@a2digital/netoffice';
import { InjectQueue } from '@nestjs/bullmq';
import { Inject, Injectable } from '@nestjs/common';
import type { Queue } from 'bullmq';
import type { IProjectRepository } from 'src/modules/projects/repositories/IProjectRepository';
import type { IScopeRepository } from 'src/modules/scopes/repositories/IScopeRepository';
import { ScopeNetOfficeService } from '../../services';

@Injectable()
export class ScopeNetOfficeJob {
  constructor(
    @Inject(ScopeNetOfficeService)
    private readonly scopeService: ScopeNetOfficeService,
    @Inject('IProjectRepository')
    private projectRepository: IProjectRepository,
    @Inject('IScopeRepository')
    private scopeRepository: IScopeRepository,
    @Inject(INetOfficeServiceToken) private readonly netOfficeService: INetOfficeService,
    @InjectQueue('CreateScopeNetOffice') private readonly createScopeNetOfficeQueue: Queue,
    @InjectQueue('UpdateScopeNetOffice') private readonly updateScopeNetOfficeQueue: Queue
  ) {}

  public async executeJob() {
    const projects = await this.projectRepository.findAll();

    try {
      for (const project of projects) {
        const tickets = await this.netOfficeService.getTickets({
          relacaoId: project.externalId,
          status: 9
        });

        if (!tickets) {
          continue;
        }

        for (const ticket of tickets) {
          if (ticket.conexoes_origem_negocio) {
            await Promise.all(
              ticket.conexoes_origem_negocio.map(async (business) => {
                const scope = await this.netOfficeService.getBusiness(business);

                if (!scope) {
                  return;
                }

                for (const item of scope.itens) {
                  const existingScope = await this.scopeRepository.findByExternalId(item.id);

                  if (!existingScope) {
                    await this.createScopeNetOfficeQueue.add('CreateScopeNetOffice', {
                      item,
                      projectId: project.id
                    });
                  } else if (existingScope.title !== item.produto) {
                    await this.updateScopeNetOfficeQueue.add('UpdateScopeNetOffice', {
                      item,
                      scopeId: existingScope.idNav
                    });
                  }
                }
              })
            );
          }
        }
      }
    } catch (e) {
      console.error('Erro ao executar o job ScopeNetOffice', e);
    }
  }
}
