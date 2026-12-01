import { validateBookingInput } from '../src/utils/bookingValidation';

describe('validateBookingInput', () => {
  const valid = {
    roomId: 1,
    userId: 1,
    date: '2026-11-27',
    startTime: '10:00',
    endTime: '11:00',
  };

  it('should return null for valid data', () => {
    expect(validateBookingInput(valid)).toBeNull();
  });

  it('should reject data that is not an object', () => {
    expect(validateBookingInput(null)).toBe('Invalid booking data');
    expect(validateBookingInput('text')).toBe('Invalid booking data');
    expect(validateBookingInput([])).toBe('Invalid booking data');
  });

  it('should reject a roomId or userId that is not an integer', () => {
    expect(validateBookingInput({ ...valid, roomId: '1' })).toBe('roomId must be an integer');
    expect(validateBookingInput({ ...valid, userId: undefined })).toBe('userId must be an integer');
  });

  it('should reject a date in a wrong format', () => {
    expect(validateBookingInput({ ...valid, date: '27/11/2026' })).not.toBeNull();
  });

  it('should reject a start or end time in a wrong format', () => {
    expect(validateBookingInput({ ...valid, startTime: '10h00' })).toBe(
      'startTime must be in HH:mm format',
    );
    expect(validateBookingInput({ ...valid, endTime: 11 })).toBe('endTime must be in HH:mm format');
  });

  it('should reject an end time that is not after the start time', () => {
    expect(validateBookingInput({ ...valid, endTime: '09:00' })).toBe(
      'endTime must be after startTime',
    );
    expect(validateBookingInput({ ...valid, endTime: '10:00' })).toBe(
      'endTime must be after startTime',
    );
  });
});
