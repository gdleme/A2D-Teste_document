import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Inject,
  Param,
  Post,
  Put,
  Query,
  Req,
  UnauthorizedException,
  UseGuards
} from '@nestjs/common';
import type { Request } from 'express';

import type { UserProjectRole } from 'database';
import { AuthGuard } from 'src/modules/auth/guards/auth.guard';
import type { IUpdateUserProjectDTO } from '../dtos/IUpdateUserProject.dto';
import type { ListProjectFilters } from '../dtos/ListProjectFilters.dto';
import { ProjectFormatter } from '../helpers/project.formatter';

import { type IProjectService, IProjectServiceToken } from '../services/project.interface';

import { ApiTags } from '@nestjs/swagger';
import type {
  CreateDepartmentProject,
  CreateUserProject,
  ListProjectDashboardFilters
} from '../validators/project.validator';

@ApiTags('Projetos')
@Controller('projects')
export class ProjectController {
  constructor(
    @Inject(IProjectServiceToken)
    private projectService: IProjectService
  ) {}

  @Get()
  async findAll(@Req() req: Request) {
    const projects = await this.projectService.listAll({
      user: req.user,
      page: Number(req.query.page) || 1,
      per: Number(req.query.per) || 15,
      companyId: req.query.companyId as string,
      projectIds: (req.query.projectIds || []) as [string]
    });

    return projects.map((project) => ({
      id: project.idNav,
      title: `[${project.comercialTicketNumber}] ${project.title}`,
      status: project.status,
      created_at: project.createdAt,
      updated_at: project.updatedAt
    }));
  }

  @Get(':idNav')
  async findById(@Param('idNav') idNav: string, @Req() req: Request) {
    const { user } = req;

    const project = await this.projectService.findById({
      projectId: idNav,
      user: user
    });

    const dataFormatted = ProjectFormatter.handleUnique(project);

    return { data: dataFormatted };
  }

  @Post('/users')
  public async assignProjectToUsers(@Body() body: CreateUserProject) {
    const projectUsers = await this.projectService.assignUserToProject(body);

    return ProjectFormatter.handleProjectUsers(projectUsers);
  }

  @Post('/departments')
  public async assignProjectToDepartments(@Body() body: CreateDepartmentProject) {
    const projectDepartments = await this.projectService.assignDepartmentToProject(body);

    return ProjectFormatter.handleProjectDepartments(projectDepartments);
  }

  @UseGuards(AuthGuard)
  @Delete(':projectId/:userId/user-project')
  public async delete(
    @Param('userId') userId: string,
    @Param('projectId') projectId: string,
    @Req() req: Request
  ) {
    const { role } = req.user;

    if (role !== 'ADMIN') {
      throw new UnauthorizedException('Only admin can delete project roles');
    }

    await this.projectService.deleteUserProject({
      userId,
      projectId
    });

    return { message: 'User Project role deleted successfully.' };
  }

  @UseGuards(AuthGuard)
  @Post(':projectId/share')
  @HttpCode(HttpStatus.CREATED)
  public async shareProject(
    @Param('projectId') projectId: string,
    @Body() body: { email: string; name: string; message: string; projectRole: UserProjectRole }
  ) {
    await this.projectService.shareProjectById({ id: projectId, ...body });

    return { message: 'Project shared successfully' };
  }

  @Get(':projectId/users')
  @UseGuards(AuthGuard)
  public async listProjectUsers(@Param('projectId') id: string) {
    const userProjects = await this.projectService.listProjectUsers(id);

    return userProjects.map((item) => ({
      id: item.idNav,
      name: item.user.name,
      email: item.user.email,
      user_id: item.user.idNav,
      role: item.role,
      can_generate_reports: item.canGenerateReports,
      expired_at: item.expiredAt,
      created_at: item.createdAt,
      updated_at: item.updatedAt
    }));
  }

  @Put(':projectId/:userId/user-project')
  public async updateUserProject(
    @Param('projectId') projectId: string,
    @Param('userId') userId: string,
    @Body() body: IUpdateUserProjectDTO
  ) {
    return this.projectService.updateUserProject({
      userId: userId,
      role: body.role,
      projectId: projectId,
      canGenerateReports: body.can_generate_reports
    });
  }

  @UseGuards(AuthGuard)
  @Get(':projectId/reports')
  public async listProjectReports(@Param('projectId') projectId: string) {
    const { project, reports } = await this.projectService.listProjectReports(projectId);

    return reports.map((report) => ({
      id: report.idNav,
      status: report.status,
      filters: report.filters,
      project_id: project.idNav,
      scheduling: report.scheduling,
      created_by_id: report.createdByUser.idNav,
      created_by_name: report.createdByUser.name,
      created_at: report.createdAt,
      updated_at: report.updatedAt
    }));
  }

  @UseGuards(AuthGuard)
  @Get(':projectId/dashboard')
  public async getProjectDashboard(
    @Param('projectId') projectId: string,
    @Query() query: ListProjectDashboardFilters
  ) {
    return this.projectService.getProjectDashboard({
      projectId: projectId,
      serviceUF: query.serviceUF || '',
      endAt: query.endAt ? new Date(query.endAt) : undefined,
      startAt: query.startAt ? new Date(query.startAt) : undefined
    });
  }
}
