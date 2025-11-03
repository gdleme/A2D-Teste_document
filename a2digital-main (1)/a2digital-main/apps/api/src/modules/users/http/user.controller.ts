import {
  BadRequestException,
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
  Res,
  UnauthorizedException,
  UploadedFile,
  UseGuards,
  UseInterceptors
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { Roles, UserTypes } from 'database';
import type { Request, Response } from 'express';
import type { IListUserDTO } from '../dto';
import { BulkCreateUserFormatter } from '../helpers/bulkCreateUsersFormatter';
import { UserFormatter } from '../helpers/user.formatter';
import { usersMappers } from '../helpers/users.mappers';

import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from 'src/modules/auth/guards/auth.guard';
// biome-ignore lint/style/useImportType: <explanation>
import { FindOneParams } from 'src/shared/dtos/FindOneParams.dto';
import {
  InternalServerSwagger,
  NotFoundSwagger,
  SuccessfullySwagger,
  UnauthorizedSwagger
} from 'src/shared/swagger';
import { type IUserService, IUserServiceToken } from '../services/user.interface';
// biome-ignore lint/style/useImportType: <explanation>
import { CreateUserValidator, UpdateUserValidator } from '../validators/user.validator';

@Controller('users')
@ApiTags('Usuarios')
export class UserController {
  constructor(
    @Inject(IUserServiceToken)
    private readonly userService: IUserService,

    @Inject(UserFormatter)
    private readonly userFormatter: UserFormatter,

    @Inject(BulkCreateUserFormatter)
    private readonly bulkCreateUserFormatter: BulkCreateUserFormatter
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiResponse(SuccessfullySwagger('User created successfully'))
  @ApiResponse(UnauthorizedSwagger())
  @ApiResponse(NotFoundSwagger('User OR Company not found'))
  @ApiResponse(InternalServerSwagger())
  async create(@Body() body: CreateUserValidator) {
    await this.userService.create(body);

    return { message: 'User created successfully' };
  }

  @Put(':id')
  @ApiResponse(SuccessfullySwagger('User updated successfully', 200))
  @ApiResponse(UnauthorizedSwagger())
  @ApiResponse(NotFoundSwagger('User OR Company not found'))
  @ApiResponse(InternalServerSwagger())
  async update(
    @Param() params: FindOneParams,
    @Body() data: UpdateUserValidator,
    @Req() req: Request
  ) {
    const { role } = req.user;

    if (role !== Roles.ADMIN) {
      throw new UnauthorizedException('You are not allowed to update this user');
    }

    await this.userService.update({ id: params.id, ...data });

    return { message: 'User updated successfully' };
  }

  @Get()
  @ApiResponse({
    status: 200,
    description: 'List of users',
    type: [Object]
  })
  @ApiResponse(UnauthorizedSwagger())
  @ApiResponse(InternalServerSwagger())
  async findAll(@Query() query: IListUserDTO, @Req() req: Request) {
    const { name = '', page = '1', per = '15', include } = query;

    const { idNav: userId, type: userType } = req.user;

    const users = await this.userService.findAll({
      per,
      page,
      name,
      userId,
      userType,
      include
    });

    return usersMappers(users);
  }

  @Get('generate-csv')
  async generateBulkCreationCsv(@Req() req: Request, @Res() res: Response) {
    const csvBuffer = await this.userService.generateBulkCreationCsv(UserTypes[req.user.type]);

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=mass-user-creation.csv');

    res.end(csvBuffer);
  }

  @Get(':id')
  @ApiResponse({ status: 200, description: 'User details', type: [Object] })
  @ApiResponse(UnauthorizedSwagger())
  @ApiResponse(NotFoundSwagger('User with id = 123e4567-e89b-12d3-a456-426614174000 not found'))
  @ApiResponse(InternalServerSwagger())
  async findOne(@Param('id') id: string, @Req() req: Request) {
    const includes = req.query.includes ? req.query.includes.toString().split(',') : [];

    const user = await this.userService.findById(id === 'me' ? req.user.idNav : id, includes);

    return this.userFormatter.handle(user);
  }

  @Post('bulk-create')
  @UseInterceptors(FileInterceptor('file'))
  async bulkCreate(@Req() req: Request, @UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('No files sent');
    }

    const bulkCreateUser = await this.userService.bulkCreation(file, req.user);

    const bulkCreateUserFormatter = this.bulkCreateUserFormatter.handle(bulkCreateUser);

    return bulkCreateUserFormatter;
  }

  @Delete(':id')
  @ApiResponse({ status: 204, description: 'User deleted' })
  @ApiResponse(UnauthorizedSwagger())
  @ApiResponse(NotFoundSwagger('User with id = 123e4567-e89b-12d3-a456-426614174000 not found'))
  @ApiResponse(InternalServerSwagger())
  async remove(@Res() res: Response, @Param() { id }: FindOneParams) {
    await this.userService.delete(id);

    return res.status(HttpStatus.NO_CONTENT).end();
  }

  @Get('me/reports')
  @UseGuards(AuthGuard)
  public async getReports(@Req() req: Request) {
    const reports = await this.userService.listReportsByUserId(req.user.idNav);

    return reports.map((report) => ({
      id: report.idNav,
      status: report.status,
      filters: report.filters,
      scheduling: report.scheduling,
      created_by_name: report.createdByUser.name,
      created_at: report.createdAt,
      updated_at: report.updatedAt
    }));
  }
}
