import { isValidDate, isValidTime, timeToMinutes } from '../src/utils/timeUtils';

describe('timeUtils', () => {
  describe('isValidDate', () => {
    it('should accept a valid date in YYYY-MM-DD format', () => {
      expect(isValidDate('2026-11-27')).toBe(true);
    });

    it('should reject a date in another format', () => {
      expect(isValidDate('27/11/2026')).toBe(false);
      expect(isValidDate('2026-1-5')).toBe(false);
    });

    it('should reject a date that does not exist', () => {
      expect(isValidDate('2026-02-30')).toBe(false);
      expect(isValidDate('2026-13-01')).toBe(false);
    });
  });

  describe('isValidTime', () => {
    it('should accept a valid time in HH:mm format', () => {
      expect(isValidTime('00:00')).toBe(true);
      expect(isValidTime('14:30')).toBe(true);
      expect(isValidTime('23:59')).toBe(true);
    });

    it('should reject an invalid time', () => {
      expect(isValidTime('24:00')).toBe(false);
      expect(isValidTime('9:00')).toBe(false);
      expect(isValidTime('10:60')).toBe(false);
    });
  });

  describe('timeToMinutes', () => {
    it('should convert a time into minutes since midnight', () => {
      expect(timeToMinutes('00:00')).toBe(0);
      expect(timeToMinutes('01:30')).toBe(90);
      expect(timeToMinutes('14:30')).toBe(870);
    });
  });
});
