import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Inject,
  Param,
  Post,
  Req,
  Res,
  UploadedFile,
  UseGuards,
  UseInterceptors
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Request, Response } from 'express';

import { ApiTags } from '@nestjs/swagger';
import { AuthGuard } from 'src/modules/auth/guards/auth.guard';
import { DocumentService } from '../services/document.service';

@ApiTags('Documentos')
@Controller('documents')
export class DocumentController {
  constructor(@Inject(DocumentService) private documentService: DocumentService) {}

  @Post(':idNav')
  @UseInterceptors(FileInterceptor('document'))
  public async uploadDocument(
    @Req() req: Request,
    @UploadedFile() document: Express.Multer.File,
    @Body() body: { taskId: string },
    @Param('idNav') idNav: string,
    @Res() response: Response
  ) {
    const { user } = req;

    await this.documentService.uploadDocument({
      userType: user.type,
      document,
      idNav,
      taskId: body.taskId
    });

    return response.status(HttpStatus.NO_CONTENT).end();
  }

  @Delete('delete/:documentId')
  public async deleteDocument(@Param('documentId') documentId: string, @Res() response: Response) {
    await this.documentService.deleteDocument(documentId);

    return response.status(HttpStatus.NO_CONTENT).end();
  }

  @Get('download/:url')
  public async downloadDocument(@Param('url') url: string, @Res() response: Response) {
    const result = await this.documentService.downloadDocument(url);

    return response.status(HttpStatus.OK).json(result);
  }

  @Get(':id/download')
  @UseGuards(AuthGuard)
  public async downloadById(@Param('id') id: string, @Res() response: Response) {
    const result = await this.documentService.downloadById(id);

    return response.status(HttpStatus.OK).json(result);
  }
}
