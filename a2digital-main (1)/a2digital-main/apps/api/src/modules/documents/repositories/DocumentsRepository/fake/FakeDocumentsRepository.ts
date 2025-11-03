import { randomInt, randomUUID } from 'crypto';
import type { Document } from 'database';
import type { CreateDocumentDTO } from 'src/modules/documents/dtos/CreateDocument.dto';
import type { IDocumentsRepository } from '../IDocumentsRepository';

export class FakeDocumentsRepository implements IDocumentsRepository {
  private documents: Document[] = [];

  public async findById(idNav: string): Promise<Document | null> {
    return this.documents.find((document) => document.idNav === idNav);
  }

  public async create(data: CreateDocumentDTO): Promise<Document> {
    const document = {
      id: randomInt(20),
      idNav: randomUUID(),
      url: data.url,
      createdAt: new Date(),
      updatedAt: new Date()
    } as Document;

    this.documents.push(document);

    return document;
  }

  public async findByUrl(url: string): Promise<Document | null> {
    return this.documents.find((document) => document.url === url) || null;
  }

  public async updateUrl(id: number, url: string): Promise<Document | null> {
    const findIndex = this.documents.findIndex((document) => document.id === id);

    if (findIndex < 0) {
      return null;
    }

    this.documents[findIndex] = {
      ...this.documents[findIndex],
      url
    };

    return this.documents[findIndex];
  }

  public async delete(id: number): Promise<void> {
    this.documents = this.documents.filter((item) => item.id !== id);
  }
}
