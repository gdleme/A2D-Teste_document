import {
  BadRequestException,
  Inject,
  Injectable,
  type NestMiddleware,
  UnauthorizedException
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LogEvents } from 'database';
import type { NextFunction, Request, Response } from 'express';
import { LogService } from 'log';
import type { IProjectRepository } from 'src/modules/projects/repositories/IProjectRepository';
import type { IUsersRepository } from 'src/modules/users/repositories/UsersRepository/IUsers.repository';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(
    @Inject(JwtService)
    private readonly jwtService: JwtService,
    @Inject('IUsersRepository')
    private readonly usersRepository: IUsersRepository,
    @Inject('IProjectRepository')
    private readonly projectRepository: IProjectRepository,
    @Inject(LogService)
    private readonly logService: LogService
  ) {}

  async use(req: Request, res: Response, next: NextFunction) {
    const token = req.headers.authorization;

    if (!token) {
      throw new BadRequestException('Authentication token not provided');
    }

    const [bearer, jwtToken] = token.split(' ');

    if (bearer !== 'Bearer' || !jwtToken) {
      throw new BadRequestException('Invalid bearer token');
    }

    try {
      const decodedToken = this.jwtService.verify(jwtToken);

      if (!decodedToken.isAuthenticated) {
        throw new UnauthorizedException('Unauthenticated user');
      }

      req.user = {
        idNav: decodedToken.sub,
        email: decodedToken.email,
        type: decodedToken.type,
        role: decodedToken.role
      };

      const projectsPathWithUUIDRegex =
        /^\/projects\/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;

      if (projectsPathWithUUIDRegex.test(req.path)) {
        const project = await this.projectRepository.findByIdNav(req.path.split('/')[2]);
        if (project) {
          const user = await this.usersRepository.findUserByEmail(decodedToken.email);
          this.logService.createLog({
            userId: user.id,
            userName: user.name,
            companyId: user.company?.id,
            companyName: user.company?.name,
            event: LogEvents.PROJECT_VIEW,
            projectId: project?.id,
            projectName: project?.title
          });
        }
      }

      next();
    } catch (error) {
      throw new UnauthorizedException(error.message);
    }
  }
}
