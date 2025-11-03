import type { UserTypes } from 'database';
import type { IListUserReportAccessDTO } from 'src/modules/reports-access/dtos/ReportsAccess.dto';
import type {
  ICreateUserRepositoryDTO,
  IListUserDTO,
  IUpdateUserRepositoryDTO
} from 'src/modules/users/dto';
import type { User } from 'src/modules/users/entities/User.entity';

export interface IUsersRepository {
  hasUserProjects(id: number): Promise<boolean>;
  hasUserGovernances(id: number): Promise<boolean>;
  list(data: IListUserDTO): Promise<User[] | []>;
  create(data: ICreateUserRepositoryDTO): Promise<User>;
  createMany(data: ICreateUserRepositoryDTO[]);
  findUserById(userId: string, include?: Record<string, unknown>): Promise<User | null>;
  findUserByIdNumber(userId: number): Promise<User | null>;
  findUserByEmail(email: string): Promise<User | null>;
  findAll(): Promise<User[]>;
  findUsersByIds(userIds: string[]): Promise<User[]>;
  update(userId: string, data: IUpdateUserRepositoryDTO): Promise<User>;
  delete(userId: string): Promise<void>;
  findUsersByTaskId(taskId: string): Promise<User[]>;
  findUsersCount(): Promise<{ activeCount: number; currentMonth: number; previousMonth: number }>;
  listUserReportAccess(data: IListUserReportAccessDTO): Promise<{ users: User[]; count: number }>;
  findTopUserByLoginCount(type: UserTypes): Promise<(User & { _count: { logs: number } }) | null>;
}
