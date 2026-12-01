import { isValidDate, isValidTime, timeToMinutes } from './timeUtils';

// Returns an error message if the booking data is invalid, or null if it is valid
export function validateBookingInput(body: unknown): string | null {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return 'Invalid booking data';
  }

  const { roomId, userId, date, startTime, endTime } = body as Record<string, unknown>;

  if (!Number.isInteger(roomId)) {
    return 'roomId must be an integer';
  }
  if (!Number.isInteger(userId)) {
    return 'userId must be an integer';
  }
  if (typeof date !== 'string' || !isValidDate(date)) {
    return 'date must be a valid date in YYYY-MM-DD format';
  }
  if (typeof startTime !== 'string' || !isValidTime(startTime)) {
    return 'startTime must be in HH:mm format';
  }
  if (typeof endTime !== 'string' || !isValidTime(endTime)) {
    return 'endTime must be in HH:mm format';
  }
  if (timeToMinutes(endTime) <= timeToMinutes(startTime)) {
    return 'endTime must be after startTime';
  }

  return null;
}
