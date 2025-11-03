import type { FliptApiClient } from '@flipt-io/flipt';
import {
  BadRequestException,
  ForbiddenException,
  Inject,
  Injectable,
  type NestMiddleware,
  NotFoundException
} from '@nestjs/common';
import type {
  NextFunction,
  Request,
  Response
} from 'express';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';

@Injectable()
export class FliptMiddleware implements NestMiddleware {
  constructor(
    private readonly fliptClient: FliptApiClient,
    @Inject('IUsersRepository')
    private readonly usersRepository: IUsersRepository
  ) {}

  use(flagKey: string) {
    return async (req: Request, res: Response, next: NextFunction) => {
      const user = await this.usersRepository.findUserById(req.user.idNav);

      if (!user) {
        throw new NotFoundException(`User with id = ${req.user.idNav} not found`);
      }

      try {
        const accessRoute = await this.fliptClient.evaluation.variant({
          namespaceKey: 'default',
          flagKey,
          entityId: user.idNav,
          context: {
            role: user.role,
            companyId: user.company?.externalId,
            updatedAt: user.updatedAt.toISOString()
          }
        });

        if (accessRoute.match === false) {
          throw new BadRequestException(`Flag ${flagKey} desabilitada no Flipt`);
        }

        if (accessRoute.variantKey !== 'access-allowed') {
          throw new ForbiddenException('Acesso negado');
        }

        next();
      } catch (error) {
        if (error.statusCode === 404) {
          throw new NotFoundException(`Flag ${flagKey} não existe no Flipt`);
        }

        throw error;
      }
    };
  }
}
