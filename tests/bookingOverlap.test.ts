import { hasOverlap, slotsOverlap } from '../src/utils/bookingOverlap';

const slot = { roomId: 1, date: '2026-11-27', startTime: '10:00', endTime: '11:00' };

describe('slotsOverlap', () => {
  it('should detect slots that partly overlap', () => {
    expect(slotsOverlap(slot, { ...slot, startTime: '10:30', endTime: '12:00' })).toBe(true);
    expect(slotsOverlap(slot, { ...slot, startTime: '09:00', endTime: '10:30' })).toBe(true);
  });

  it('should detect a slot inside or around another one', () => {
    expect(slotsOverlap(slot, { ...slot, startTime: '10:15', endTime: '10:45' })).toBe(true);
    expect(slotsOverlap(slot, { ...slot, startTime: '09:00', endTime: '12:00' })).toBe(true);
    expect(slotsOverlap(slot, slot)).toBe(true);
  });

  it('should accept slots that only touch each other', () => {
    expect(slotsOverlap(slot, { ...slot, startTime: '11:00', endTime: '12:00' })).toBe(false);
    expect(slotsOverlap(slot, { ...slot, startTime: '09:00', endTime: '10:00' })).toBe(false);
  });

  it('should accept the same time in another room or on another date', () => {
    expect(slotsOverlap(slot, { ...slot, roomId: 2 })).toBe(false);
    expect(slotsOverlap(slot, { ...slot, date: '2026-11-28' })).toBe(false);
  });
});

describe('hasOverlap', () => {
  const bookings = [
    { id: 1, userId: 1, ...slot },
    { id: 2, userId: 2, ...slot, startTime: '14:00', endTime: '15:00' },
  ];

  it('should return true when the slot overlaps an existing booking', () => {
    expect(hasOverlap(bookings, { ...slot, startTime: '14:30', endTime: '16:00' })).toBe(true);
  });

  it('should return false when the slot is free', () => {
    expect(hasOverlap(bookings, { ...slot, startTime: '11:00', endTime: '14:00' })).toBe(false);
    expect(hasOverlap([], slot)).toBe(false);
  });

  it('should ignore the booking being updated', () => {
    const extended = { ...slot, endTime: '11:30' };

    expect(hasOverlap(bookings, extended)).toBe(true);
    expect(hasOverlap(bookings, extended, 1)).toBe(false);
  });
});
