import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { JwtAuthModule } from 'src/shared/jwt/jwtAuth.module';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { StorageModule } from 'storage';
import { ProjectModule } from '../projects/project.module';
import { TaskModule } from '../tasks/task.module';
import { DocumentController } from './http/document.controller';
import { DocumentsRepository } from './repositories/DocumentsRepository/implementations/DocumentsRepository';
import { DocumentService } from './services/document.service';

@Module({
  imports: [
    JwtAuthModule,
    ProjectModule,
    TaskModule,
    ClientsModule.register([
      {
        name: 'NOTIFICATIONS_SERVICE',
        transport: Transport.REDIS,
        options: {
          host: process.env.REDIS_HOST,
          port: Number.parseInt(process.env.REDIS_PORT),
          username: process.env.REDIS_USERNAME,
          password: process.env.REDIS_PASSWORD
        }
      }
    ]),
    StorageModule
  ],
  controllers: [DocumentController],
  providers: [
    PrismaService,
    DocumentService,
    {
      provide: 'IDocumentsRepository',
      useClass: DocumentsRepository
    }
  ],
  exports: ['IDocumentsRepository']
})
export class DocumentModule {}
