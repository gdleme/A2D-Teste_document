import { randomUUID } from 'node:crypto';
import { BlobSASPermissions, BlobServiceClient, type BlockBlobClient } from '@azure/storage-blob';
import { BadRequestException, Injectable } from '@nestjs/common';

export interface SuccessResponse {
  id: string;
  fileName: string;
  fileExtension: string;
  url: string;
}

export interface FileData {
  name: string;
  extension: string;
}

@Injectable()
export class StorageService {
  private readonly azureConnection = process.env.AZURE_STORAGE_CONNECTION;

  async getBlobClient(containerName: string, imageName: string): Promise<BlockBlobClient> {
    try {
      const blobClientService = BlobServiceClient.fromConnectionString(this.azureConnection);
      const containerClient = blobClientService.getContainerClient(containerName);

      if (!(await containerClient.exists())) {
        await containerClient.create();
      }

      const blobClient = containerClient.getBlockBlobClient(imageName);

      return blobClient;
    } catch (error) {
      throw new BadRequestException(`Error getting blob client: ${error.message}.`);
    }
  }

  async uploadFile(file: Express.Multer.File, containerName: string): Promise<SuccessResponse> {
    const fileName = randomUUID() + '_' + file.originalname;

    try {
      const blobClient = await this.getBlobClient(containerName, fileName);

      const uploadFile = await blobClient.uploadData(file.buffer);
      const temporaryUrl = await this.generateTemporaryUrl(fileName, containerName);
      const { extension } = this.getFileNameAndExtension(file.originalname);

      return {
        id: uploadFile.requestId,
        url: temporaryUrl,
        fileExtension: extension,
        fileName: fileName
      };
    } catch (error) {
      throw new BadRequestException(
        `Failed to upload file ${file.originalname}: ${error.message}.`
      );
    }
  }

  async uploadBuffer(file: Buffer, fileName: string, containerName: string) {
    const name = fileName.replace(/\s/g, '-');

    try {
      const blobClient = await this.getBlobClient(containerName, name);

      const uploadFile = await blobClient.uploadData(file);
      const temporaryUrl = await this.generateTemporaryUrl(name, containerName);

      return { id: uploadFile.requestId, url: temporaryUrl };
    } catch (error) {
      throw new BadRequestException(`Failed to upload file ${name}: ${error.message}.`);
    }
  }

  async getFile(fileName: string, containerName: string) {
    try {
      const blobClient = await this.getBlobClient(containerName, fileName);
      const blobDownloaded = await blobClient.download();
      const type = blobDownloaded.contentType;
      const content = await blobDownloaded.readableStreamBody;
      const name = blobClient.name;

      return { content, name, type };
    } catch (error) {
      throw new BadRequestException(`Failed to get file ${fileName}: ${error.message}.`);
    }
  }

  async deleteFile(fileName: string, containerName: string): Promise<string> {
    try {
      const blobClient = await this.getBlobClient(containerName, fileName);
      const result = await blobClient.deleteIfExists();

      if (result.succeeded) {
        return `File ${fileName} deleted successfully.`;
      } else {
        throw new BadRequestException('File deletion was unsuccessful');
      }
    } catch (error) {
      throw new BadRequestException(`Failed to delete file ${fileName}: ${error.message}.`);
    }
  }

  async generateTemporaryUrl(fileName: string, containerName: string): Promise<string> {
    try {
      const blobClient = await this.getBlobClient(containerName, fileName);

      const startDate = new Date();
      const expiryDate = new Date(startDate);
      expiryDate.setMinutes(startDate.getMinutes() + 100);
      startDate.setMinutes(startDate.getMinutes() - 100);

      const sharedAccessPolicy = {
        permissions: BlobSASPermissions.parse('r'), // Permissão de leitura
        startsOn: startDate,
        expiresOn: expiryDate
      };

      const token = await blobClient.generateSasUrl(sharedAccessPolicy);

      return token;
    } catch (error) {
      throw new BadRequestException(`Failed to generate temporary URL: ${error.message}.`);
    }
  }

  async listFiles(containerName: string): Promise<SuccessResponse[]> {
    try {
      const blobServiceClient = BlobServiceClient.fromConnectionString(this.azureConnection);
      const containerClient = blobServiceClient.getContainerClient(containerName);

      const files: SuccessResponse[] = [];

      for await (const blob of containerClient.listBlobsFlat()) {
        const temporaryUrl = await this.generateTemporaryUrl(blob.name, containerName);
        const { extension } = this.getFileNameAndExtension(blob.name);

        files.push({
          id: randomUUID(),
          fileName: blob.name,
          fileExtension: extension,
          url: temporaryUrl
        });
      }

      return files;
    } catch (error) {
      throw new BadRequestException(`Failed to list files: ${error.message}.`);
    }
  }

  getFileNameAndExtension(fileName: string): FileData {
    const parts = fileName.split('.');
    const extension = parts.length > 1 ? parts.pop()! : '';
    const name = parts.join('-');

    return { name, extension };
  }
}
