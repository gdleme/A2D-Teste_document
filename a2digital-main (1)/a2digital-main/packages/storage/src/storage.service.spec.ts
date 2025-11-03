import { Readable } from 'stream';
import {
  type BlobDeleteIfExistsResponse,
  BlobServiceClient,
  type BlockBlobClient,
  type ContainerClient
} from '@azure/storage-blob';
import { BadRequestException } from '@nestjs/common';
import { uuid } from 'uuidv4';
import { StorageService } from './storage.service';

jest.mock('@azure/storage-blob');

describe('StorageService', () => {
  const fileName = 'file.txt';
  const containerName = 'test-container';
  const file: Express.Multer.File = {
    buffer: Buffer.from('file content'),
    originalname: fileName,
    fieldname: '',
    encoding: '',
    mimetype: '',
    size: 0,
    stream: new Readable(),
    destination: '',
    filename: '',
    path: ''
  };
  let storageService: StorageService;
  let mockBlobServiceClient: jest.Mocked<BlobServiceClient>;
  let mockContainerClient: jest.Mocked<ContainerClient>;
  let mockBlockBlobClient: jest.Mocked<BlockBlobClient>;

  beforeEach(() => {
    mockBlockBlobClient = {
      uploadData: jest.fn().mockResolvedValue({ requestId: uuid() }),
      download: jest.fn().mockResolvedValue({ readableStreamBody: jest.fn() }),
      deleteIfExists: jest.fn().mockResolvedValue({ succeeded: true }),
      generateSasUrl: jest.fn().mockResolvedValue('any_url')
    } as unknown as jest.Mocked<BlockBlobClient>;

    mockContainerClient = {
      exists: jest.fn().mockResolvedValue(true),
      create: jest.fn(),
      listBlobsFlat: jest.fn().mockReturnValue([{ name: fileName }]),
      getBlockBlobClient: jest.fn().mockReturnValue(mockBlockBlobClient)
    } as unknown as jest.Mocked<ContainerClient>;

    mockBlobServiceClient = {
      getContainerClient: jest.fn().mockReturnValue(mockContainerClient)
    } as unknown as jest.Mocked<BlobServiceClient>;

    (BlobServiceClient.fromConnectionString as jest.Mock).mockReturnValue(mockBlobServiceClient);

    storageService = new StorageService();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('getBlobClient', () => {
    it('should return blob client for given container and image name', async () => {
      const containerName = 'test-container';
      const imageName = 'image.jpg';

      const result = await storageService.getBlobClient(containerName, imageName);

      expect(result).toEqual(mockBlockBlobClient);
      expect(mockBlobServiceClient.getContainerClient).toHaveBeenCalledWith(containerName);
      expect(mockContainerClient.exists).toHaveBeenCalled();
      expect(mockContainerClient.create).not.toHaveBeenCalled();
      expect(mockContainerClient.getBlockBlobClient).toHaveBeenCalledWith(imageName);
    });

    it('should throw BadRequestException if error occurs during getBlobClient', async () => {
      const errorMessage = 'Connection error';
      mockBlobServiceClient.getContainerClient.mockImplementationOnce(() => {
        throw new BadRequestException(errorMessage);
      });

      try {
        await storageService.getBlobClient(containerName, fileName);
      } catch (error) {
        expect(error).toBeInstanceOf(BadRequestException);
        expect(error).toHaveProperty('message', `Error getting blob client: ${errorMessage}.`);
      }
    });
  });

  describe('uploadFile', () => {
    it('should upload file to blob storage and return success response', async () => {
      const result = await storageService.uploadFile(file, containerName);

      expect(result.fileName).toContain('file.txt');
      expect(mockBlobServiceClient.getContainerClient).toHaveBeenCalledWith(containerName);
      expect(mockBlockBlobClient.uploadData).toHaveBeenCalledWith(file.buffer);
    });

    it('should throw BadRequestException if upload fails', async () => {
      const errorMessage = 'Upload failed';
      mockBlockBlobClient.uploadData.mockRejectedValue(new BadRequestException(errorMessage));

      try {
        await storageService.uploadFile(file, containerName);
      } catch (error) {
        expect(error).toBeInstanceOf(BadRequestException);
        expect(error).toHaveProperty(
          'message',
          `Failed to upload file ${fileName}: ${errorMessage}.`
        );
      }
    });
  });

  describe('getFile', () => {
    it('should return readable stream for given file name and container', async () => {
      const result = await storageService.getFile(fileName, containerName);

      expect(result).toBeDefined();
      expect(mockBlobServiceClient.getContainerClient).toHaveBeenCalledWith(containerName);
      expect(mockContainerClient.getBlockBlobClient).toHaveBeenCalledWith(fileName);
      expect(mockBlockBlobClient.download).toHaveBeenCalled();
    });

    it('should throw BadRequestException if error occurs during getFile', async () => {
      const errorMessage = 'Download failed';
      mockBlockBlobClient.download.mockRejectedValue(new BadRequestException(errorMessage));

      try {
        await storageService.getFile(fileName, containerName);
      } catch (error) {
        expect(error).toBeInstanceOf(BadRequestException);
        expect(error).toHaveProperty('message', `Failed to get file ${fileName}: ${errorMessage}.`);
      }
    });
  });

  describe('deleteFile', () => {
    it('should delete file from blob storage and return success message', async () => {
      const result = await storageService.deleteFile(fileName, containerName);

      expect(result).toEqual(`File ${fileName} deleted successfully.`);
      expect(mockBlobServiceClient.getContainerClient).toHaveBeenCalledWith(containerName);
      expect(mockContainerClient.getBlockBlobClient).toHaveBeenCalledWith(fileName);
      expect(mockBlockBlobClient.deleteIfExists).toHaveBeenCalled();
    });

    it('should throw BadRequestException if delete fails', async () => {
      mockBlockBlobClient.deleteIfExists.mockResolvedValue({
        succeeded: false
      } as unknown as BlobDeleteIfExistsResponse);

      try {
        await storageService.deleteFile(fileName, containerName);
      } catch (error) {
        expect(error).toBeInstanceOf(BadRequestException);
        expect(error).toHaveProperty(
          'message',
          `Failed to delete file ${fileName}: File deletion was unsuccessful.`
        );
      }
    });

    it('should throw BadRequestException if error occurs during deleteFile', async () => {
      const errorMessage = 'Delete failed';
      mockBlockBlobClient.deleteIfExists.mockRejectedValue(new BadRequestException(errorMessage));

      try {
        await storageService.deleteFile(fileName, containerName);
      } catch (error) {
        expect(error).toBeInstanceOf(BadRequestException);
        expect(error).toHaveProperty(
          'message',
          `Failed to delete file ${fileName}: ${errorMessage}.`
        );
      }
    });
  });

  describe('generateTemporaryUrl', () => {
    it('should generate temporary URL for the given file name and container', async () => {
      const result = await storageService.generateTemporaryUrl(fileName, containerName);

      expect(result).toEqual('any_url');
      expect(mockBlobServiceClient.getContainerClient).toHaveBeenCalledWith(containerName);
      expect(mockContainerClient.getBlockBlobClient).toHaveBeenCalledWith(fileName);
      expect(mockBlockBlobClient.generateSasUrl).toHaveBeenCalled();
    });

    it('should throw BadRequestException if error occurs during generateTemporaryUrl', async () => {
      const errorMessage = 'Failed to generate URL';
      mockBlockBlobClient.generateSasUrl.mockRejectedValue(new BadRequestException(errorMessage));

      try {
        await storageService.generateTemporaryUrl(fileName, containerName);
      } catch (error) {
        expect(error).toBeInstanceOf(BadRequestException);
        expect(error).toHaveProperty(
          'message',
          `Failed to generate temporary URL: ${errorMessage}.`
        );
      }
    });
  });

  describe('listFiles', () => {
    it('should return list of files in container', async () => {
      const result = await storageService.listFiles(containerName);

      expect(result).toHaveLength(1);
      expect(result).toStrictEqual(
        expect.arrayContaining([
          expect.objectContaining({
            fileName: fileName,
            fileExtension: 'txt',
            url: 'any_url'
          })
        ])
      );
      expect(mockBlobServiceClient.getContainerClient).toHaveBeenCalledWith(containerName);
      expect(mockContainerClient.listBlobsFlat).toHaveBeenCalled();
    });

    it('should throw BadRequestException if error occurs during listFiles', async () => {
      const errorMessage = 'List files failed';
      mockContainerClient.listBlobsFlat.mockImplementationOnce(() => {
        throw new BadRequestException(errorMessage);
      });

      try {
        await storageService.listFiles(containerName);
      } catch (error) {
        expect(error).toBeInstanceOf(BadRequestException);
        expect(error).toHaveProperty('message', `Failed to list files: ${errorMessage}.`);
      }
    });
  });

  describe('getFileNameAndExtension', () => {
    it('should return file name and extension', () => {
      const fileName = 'file.txt';
      const result = storageService.getFileNameAndExtension(fileName);

      expect(result).toEqual({ name: 'file', extension: 'txt' });
    });

    it('should handle file name without extension', () => {
      const fileName = 'file';
      const result = storageService.getFileNameAndExtension(fileName);

      expect(result).toEqual({ name: 'file', extension: '' });
    });

    it('should handle file name with multiple dots', () => {
      const fileName = 'file.with.multiple.dots.txt';
      const result = storageService.getFileNameAndExtension(fileName);

      expect(result).toEqual({ name: 'file-with-multiple-dots', extension: 'txt' });
    });
  });
});
