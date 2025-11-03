import { UserRequestDTO } from '../dtos/userRequest.dto';

declare global {
  namespace Express {
    interface Request {
      user: UserRequestDTO;
    }
  }
}
