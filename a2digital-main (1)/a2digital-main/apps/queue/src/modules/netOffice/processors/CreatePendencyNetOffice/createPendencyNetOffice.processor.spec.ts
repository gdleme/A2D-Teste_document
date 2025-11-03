import { randomUUID } from 'crypto';
import { Test, type TestingModule } from '@nestjs/testing';
import type { Job } from 'bullmq';
import type { TaskPendency } from 'database';
import { PendencyNetOfficeService } from '../../services';
import { CreatePendencyNetOfficeProcessor } from './createPendencyNetOffice.processor';

describe('CreatePendencyNetOfficeProcessor', () => {
  let processor: CreatePendencyNetOfficeProcessor;
  const mockPendencyService = {
    createPendency: jest.fn()
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CreatePendencyNetOfficeProcessor,
        {
          provide: PendencyNetOfficeService,
          useValue: mockPendencyService
        }
      ]
    }).compile();

    processor = module.get<CreatePendencyNetOfficeProcessor>(CreatePendencyNetOfficeProcessor);
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();
  });

  it('process › should create a pendency', async () => {
    const mockJobData = {
      data: {
        item: {
          id: '1',
          file: '',
          secao: 'os',
          secao_id: 'any_task_external_id',
          board_step: '0',
          board_position: '0',
          funcionarios_id: '267',
          status: '1',
          json_data: '',
          ca_525: '2024-01-29',
          ca_526: 'any_pendency_title',
          ca_527: 'pendencia',
          ca_1750: ''
        }
      }
    } as Job;

    const currentDate = new Date();

    const mockResult: TaskPendency = {
      id: Math.floor(Math.random() * 20),
      idNav: randomUUID(),
      title: mockJobData.data.item.title,
      issueAt: new Date(),
      taskId: 1,
      externalId: mockJobData.data.item.id,
      createdAt: currentDate,
      updatedAt: currentDate
    };

    mockPendencyService.createPendency.mockResolvedValue(mockResult);

    const result = await processor.process(mockJobData);

    expect(mockPendencyService.createPendency).toHaveBeenCalledWith(mockJobData.data.item);
    expect(result).toBe(mockResult);
  });
});
