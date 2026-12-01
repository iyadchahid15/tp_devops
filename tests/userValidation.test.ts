import { describe, expect, it } from '@jest/globals';
import { validateUserInput } from '../src/utils/userValidation';

describe('validateUserInput', () => {
  it('accepts a name and an email', () => {
    expect(validateUserInput({ name: 'Adam', email: 'adam@example.com' })).toBeNull();
  });

  it('rejects a missing name', () => {
    expect(validateUserInput({ email: 'adam@example.com' })).not.toBeNull();
  });

  it('rejects a blank email', () => {
    expect(validateUserInput({ name: 'Adam', email: '   ' })).not.toBeNull();
  });

  it('rejects data that is not an object', () => {
    expect(validateUserInput(null)).not.toBeNull();
  });
});
