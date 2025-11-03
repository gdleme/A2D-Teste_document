/* eslint-disable @typescript-eslint/no-unused-vars */
import { InjectQueue } from '@nestjs/bullmq';
import { Inject, Injectable } from '@nestjs/common';
import { render } from '@react-email/render';
import type { Queue } from 'bullmq';
import { type Lead, Processings } from 'database';
import { MailService } from 'mail';
import type { UpdateLeadDTO } from 'src/modules/leads/storage/dto';
import { StorageService } from 'storage';
import { TimContactForm, TimNewRequestForProposal, TimNewRequestForProposalClient } from 'transactional';

import type { ILeadsRepository } from '../../../storage/repositories/interfaces/ILeadsRepository';
import type { ILeadsService } from '../interfaces/ILeadsService';

@Injectable()
export class LeadsService implements ILeadsService {
  constructor(
    @Inject('ILeadsRepository')
    private readonly leadsRepoistory: ILeadsRepository,
    @InjectQueue('ProcessLead')
    private readonly processLeadQueue: Queue,
    @Inject(MailService)
    private readonly mailService: MailService,
    @Inject(StorageService)
    private readonly storageService: StorageService
  ) {}

  public async processPendingLeads() {
    const pendingLeads = await this.leadsRepoistory.findPendingLeads();
    pendingLeads.forEach(async (lead) => {
      await this.processLeadQueue.add('ProcessLead', lead);
    });
  }

  public async processPendingLead(lead: Lead) {
    try {
      await this.leadsRepoistory.updateLead({
        id: lead.id,
        status: Processings.IN_PROGRESS
      });

      if (lead.source === 'LEAD') {
        await this.sendMailToContact(lead);
      } else {
        await this.sendMailToProposalDepartment(lead);

        await this.sendMailToCustomer(lead);
      }

      await this.leadsRepoistory.updateLead({
        id: lead.id,
        status: Processings.FINISHED
      });
    } catch (error) {
      await this.leadsRepoistory.updateLead({
        id: lead.id,
        status: Processings.PENDING
      });

      throw new Error(error);
    }
  }

  public normalizeDateString(dateString): Date {
    const date = new Date(dateString);

    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  }

  public async getNumber(lead: Lead) {
    if (lead.id > 1) {
      const previousLead = await this.leadsRepoistory.findLead(lead.id - 1);

      if (this.normalizeDateString(previousLead.createdAt) < this.normalizeDateString(lead.createdAt)) {
        await this.leadsRepoistory.updateLead({
          id: lead.id,
          proposalNumber: 1
        });

        return '0001';
      } else {
        await this.leadsRepoistory.updateLead({
          id: lead.id,
          proposalNumber: previousLead.proposalNumber + 1
        });

        return String(previousLead.proposalNumber + 1).padStart(4, '0');
      }
    } else {
      await this.leadsRepoistory.updateLead({
        id: lead.id,
        proposalNumber: 1
      });

      return '0001';
    }
  }
  public getDDMMAAAA(date: Date): string {
    const dateObj = new Date(date);
    const day = String(dateObj.getDate()).padStart(2, '0');
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const year = dateObj.getFullYear();

    return `${day}${month}${year}`;
  }

  public async streamToBuffer(readableStream): Promise<Buffer> {
    if (!readableStream) {
      throw new Error('No readable stream available');
    }

    return new Promise<Buffer>((resolve, reject) => {
      const chunks: Buffer[] = [];

      readableStream.on('data', (chunk) => {
        chunks.push(Buffer.from(chunk));
      });

      readableStream.on('end', () => {
        const buffer = Buffer.concat(chunks);
        resolve(buffer);
      });

      readableStream.on('error', (err) => {
        reject(err);
      });
    });
  }

  public async getAttachment(fileUrl: string) {
    const url = new URL(fileUrl);
    const [containerName, ...fileNameParts] = url.pathname.split('/').filter(Boolean);
    const fileName = fileNameParts.join('/');
    const { name, content, type } = await this.storageService.getFile(fileName, containerName);
    const base64Content = (await this.streamToBuffer(content)).toString('base64');

    return { name, type, content: base64Content };
  }

  public getServicesList(services: string) {
    const servicesList = services.split('|');
    let servicesHtml = '';
    servicesList.forEach((service) => {
      servicesHtml += `<li>${service}</li>`;
    });

    return servicesList;
  }

  public async sendMailToProposalDepartment(lead: Lead) {
    const to = [
      {
        email: process.env.PROPOSAL_DEPARTMENT_EMAIL,
        type: 'to'
      }
    ];
    const attachments = [];

    if (lead.attachment !== '') {
      const { name, type, content } = await this.getAttachment(lead.attachment);

      attachments.push({
        type,
        name,
        content
      });
    }

    const html = await render(
      TimNewRequestForProposal({
        email: lead.email,
        state: lead.state,
        city: lead.city,
        kit: lead.kitRequested,
        company: lead.company,
        number: await this.getNumber(lead),
        createdAt: this.getDDMMAAAA(lead.createdAt),
        fullName: `${lead.firstname} ${lead.lastname}`,
        services: this.getServicesList(lead.serviceRequested),
        document: lead.cnpj === '' ? 'Não informado' : lead.cnpj,
        attachment: attachments.length === 0 ? 'Não informado' : attachments[0].name
      }),
      { pretty: true }
    );

    await this.mailService.send({ html, text: undefined, subject: 'Nova solicitação de proposta', to, attachments });
  }

  public async sendMailToCustomer(lead: Lead) {
    const to = [
      {
        email: lead.email,
        type: 'to'
      }
    ];

    const html = await render(
      TimNewRequestForProposalClient({
        kit: lead.kitRequested,
        number: await this.getNumber(lead),
        createdAt: this.getDDMMAAAA(lead.createdAt),
        services: this.getServicesList(lead.serviceRequested)
      }),
      { pretty: true }
    );

    await this.mailService.send({ html, to, subject: 'Tim - Nova solicitação de proposta - Cliente', text: undefined });
  }

  public async setNotificationAsSent(leadId: number): Promise<Lead> {
    const lead: UpdateLeadDTO = {
      id: leadId,
      status: Processings.FINISHED
    };

    return await this.leadsRepoistory.updateLead(lead);
  }

  private async sendMailToContact(lead: Lead) {
    const to = [
      {
        email: process.env.SUPPORT_TO_EMAIL,
        type: 'to'
      }
    ];

    const html = await render(
      TimContactForm({
        email: lead.email,
        firstName: lead.firstname,
        lastName: lead.lastname,
        state: lead.state,
        phone: lead.telephone,
        type: lead.contactType
      }),
      { pretty: true }
    );

    await this.mailService.send({
      html,
      to,
      subject: 'Tim - Solicitação de contato'
    });
  }
}
