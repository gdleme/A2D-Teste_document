import type {
  ICreateManyResponse,
  ICreateUserRepositoryDTO,
  IListUserDTO,
  IUpdateUserRepositoryDTO
} from 'src/modules/users/dto';
import type { User } from 'src/modules/users/entities/User.entity';

export interface IUsersRepository {
  list(data: IListUserDTO): Promise<User[] | []>;
  create(data: ICreateUserRepositoryDTO): Promise<User>;
  createMany(data: ICreateUserRepositoryDTO[]): Promise<ICreateManyResponse>;
  findUserById(userId: string): Promise<User | null>;
  findByCompanyId(companyId: number): Promise<User[]>;
  findById(id: number): Promise<User | null>;
  findUserByEmail(email: string): Promise<User | null>;
  update(userId: string, data: IUpdateUserRepositoryDTO): Promise<User>;
  delete(userId: string): Promise<void>;
  findOrCreateA2UserByEmail(email: string, name?: string): Promise<User>;
  findOrCreateUserByEmail(email: string, name: string): Promise<User>;
}
