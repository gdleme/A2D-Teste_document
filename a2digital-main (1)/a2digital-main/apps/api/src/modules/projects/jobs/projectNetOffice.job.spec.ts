import { BadRequestException } from '@nestjs/common';
import type {
  IApiProvider,
  IApiProviderResponse
} from 'src/shared/providers/APIs/models/IApiProvider';
import type { ICreateProjectNetOfficeJobDTO } from '../dtos';
import { ProjectNetOfficeJob } from './projectNetOffice.job';

const apiProviderMock: IApiProvider = {
  get: jest.fn(),
  post: jest.fn()
};

const mockPost = (returnValue: IApiProviderResponse<unknown>) => {
  (apiProviderMock.post as jest.Mock).mockResolvedValue(returnValue);
};

const params: ICreateProjectNetOfficeJobDTO = {
  title: 'any_project_title',
  companyId: '1'
};

describe('ProjectNetOfficeJob', () => {
  let iApiProvider: IApiProvider;

  let projectNetOfficeJob: ProjectNetOfficeJob;

  beforeEach(async () => {
    iApiProvider = apiProviderMock;
    projectNetOfficeJob = new ProjectNetOfficeJob(iApiProvider);
  });

  describe('AddProject', () => {
    it('should be able to create a workspace in netOffice successfully', async () => {
      const mockResponse = {
        statusCode: 200,
        body: {
          response: 'Sucesso',
          id: '1'
        },
        error: null
      };

      mockPost(mockResponse);

      const result = await projectNetOfficeJob.AddProject(params);

      expect(result).toEqual(mockResponse.body);
    });

    it('should not be able to create a workspace in netOffice', async () => {
      const mockResponse = {
        statusCode: 400,
        body: null,
        error: 'error'
      };

      mockPost(mockResponse);

      expect.assertions(2);

      try {
        await projectNetOfficeJob.AddProject(params);
      } catch (error) {
        expect(error).toBeInstanceOf(BadRequestException);
        expect(error).toHaveProperty(
          'message',
          'Important information for creating the project is missing'
        );
      }
    });

    it('should not be able to create a workspace in netOffice returning status 200 with no body', async () => {
      const mockResponse = {
        statusCode: 200,
        body: '',
        error: null
      };

      mockPost(mockResponse);

      expect.assertions(2);

      try {
        await projectNetOfficeJob.AddProject(params);
      } catch (error) {
        expect(error).toBeInstanceOf(BadRequestException);
        expect(error).toHaveProperty('message', 'Project creation failed');
      }
    });
  });
});
