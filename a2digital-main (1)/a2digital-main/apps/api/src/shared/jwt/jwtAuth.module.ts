import { Module, forwardRef } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { ProjectModule } from 'src/modules/projects/project.module';
import { ProjectRepository } from 'src/modules/projects/repositories/implementations/ProjectRepository';
import { UserModule } from 'src/modules/users/user.module';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  imports: [
    ConfigModule.forRoot({}),
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: process.env.JWT_EXPIRATION }
    })
  ],
  providers: [
    PrismaService,
    {
      provide: 'IProjectRepository',
      useClass: ProjectRepository
    }
  ],
  exports: [JwtModule, 'IProjectRepository']
})
export class JwtAuthModule {}
