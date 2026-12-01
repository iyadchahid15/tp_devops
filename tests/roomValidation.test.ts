import { validateRoomInput } from '../src/utils/roomValidation';

describe('validateRoomInput', () => {
  const valid = {
    name: 'Room A',
    capacity: 10,
    floor: 1,
    equipment: ['projector'],
  };

  it('should return null for valid data', () => {
    expect(validateRoomInput(valid)).toBeNull();
  });

  it('should reject a missing body', () => {
    expect(validateRoomInput(null)).toBe('Invalid room data');
    expect(validateRoomInput('text')).toBe('Invalid room data');
  });

  it('should reject an empty name', () => {
    expect(validateRoomInput({ ...valid, name: '  ' })).toBe('name must be a non-empty string');
  });

  it('should reject a capacity that is not a positive integer', () => {
    expect(validateRoomInput({ ...valid, capacity: 0 })).not.toBeNull();
    expect(validateRoomInput({ ...valid, capacity: 2.5 })).not.toBeNull();
    expect(validateRoomInput({ ...valid, capacity: '10' })).not.toBeNull();
  });

  it('should reject a floor that is not an integer', () => {
    expect(validateRoomInput({ ...valid, floor: 1.5 })).toBe('floor must be an integer');
  });

  it('should reject equipment that is not an array of strings', () => {
    expect(validateRoomInput({ ...valid, equipment: 'tv' })).not.toBeNull();
    expect(validateRoomInput({ ...valid, equipment: [1] })).not.toBeNull();
  });
});
