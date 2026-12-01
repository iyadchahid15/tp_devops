import { User, UserResponseDto } from '../models/userModel';

export function toUserDto(user: User): UserResponseDto {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
  };
}
