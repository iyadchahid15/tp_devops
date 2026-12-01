import { toUserDto } from '../src/mappers/userMapper';
import { describe, expect, it } from '@jest/globals';

describe('toUserDto', () => {
  it('returns only the public user fields', () => {
    const user = {
      id: 1,
      name: 'Adam',
      email: 'adam@example.com',
      password: 'secret',
    };

    expect(toUserDto(user)).toEqual({
      id: 1,
      name: 'Adam',
      email: 'adam@example.com',
    });
  });
});
