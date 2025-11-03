import { Inject, Injectable } from '@nestjs/common';
import type { Document } from 'database';
import type { CreateDocumentDTO } from 'src/modules/documents/dtos/CreateDocument.dto';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import type { IDocumentsRepository } from '../IDocumentsRepository';

@Injectable()
export class DocumentsRepository implements IDocumentsRepository {
  constructor(@Inject(PrismaService) private repository: PrismaService) {}

  public async create(data: CreateDocumentDTO): Promise<Document> {
    return this.repository.document.create({ data });
  }

  public async findById(idNav: string): Promise<Document | null> {
    return this.repository.document.findUnique({ where: { idNav } });
  }

  public async findByUrl(
    url: string
  ): Promise<{ id: number; idNav: string; url: string; createdAt: Date; updatedAt: Date }> {
    return this.repository.document.findFirst({ where: { url } });
  }

  public async updateUrl(id: number, url: string): Promise<Document | null> {
    return this.repository.document.update({ where: { id }, data: { url } });
  }

  public async delete(id: number): Promise<void> {
    await this.repository.document.delete({ where: { id } });
  }
}
