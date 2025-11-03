import type { Document } from 'database';
import type { CreateDocumentDTO } from '../../dtos/CreateDocument.dto';

export interface IDocumentsRepository {
  create(data: CreateDocumentDTO): Promise<Document>;
  findById(idNav: string): Promise<Document | null>;
  findByUrl(url: string): Promise<Document | null>;
  updateUrl(id: number, url: string): Promise<Document | null>;
  delete(id: number): Promise<void>;
}
