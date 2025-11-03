import type { IScopeRepository } from '../repositories/IScopeRepository';
import { ScopeRepository } from '../repositories/implementations/ScopeRepository';
import type { IScopesService } from './IScopes.service';
import { ScopesService } from './scopes.service';

describe('ScopesService', () => {
  let service: IScopesService;
  let scopeRepository: IScopeRepository;

  beforeEach(() => {
    scopeRepository = new ScopeRepository(undefined);

    service = new ScopesService(scopeRepository);
  });

  describe('FindAll', () => {
    it('should call repository with correct params', async () => {
      const params: IScopesService.FindAllParams = {
        page: 1,
        per: 10,
        user: { id: '123', type: 'CUSTOMER', role: 'ADMIN' } as any
      };
      const fakeScopes = [{ id: 'scope-1' }, { id: 'scope-2' }] as any;

      scopeRepository.findAllByFilters = jest.fn().mockResolvedValue(fakeScopes);

      const result = await service.findAll(params);

      expect(scopeRepository.findAllByFilters).toHaveBeenCalledWith(params);
      expect(result).toEqual(fakeScopes);
    });

    it('should return empty array when repository returns empty', async () => {
      const params: IScopesService.FindAllParams = { page: 1, per: 10, user: null as any };

      scopeRepository.findAllByFilters = jest.fn().mockResolvedValue([]);

      const result = await service.findAll(params);

      expect(result).toEqual([]);
    });
  });
});
