import { Booking } from '../models/bookingModel';
import { timeToMinutes } from './timeUtils';

// The part of a booking that matters to detect an overlap
export type TimeSlot = Pick<Booking, 'roomId' | 'date' | 'startTime' | 'endTime'>;

// Two slots overlap if they are in the same room, on the same date,
// and each one starts before the other one ends (touching slots do not overlap)
export function slotsOverlap(a: TimeSlot, b: TimeSlot): boolean {
  return (
    a.roomId === b.roomId &&
    a.date === b.date &&
    timeToMinutes(a.startTime) < timeToMinutes(b.endTime) &&
    timeToMinutes(b.startTime) < timeToMinutes(a.endTime)
  );
}

// Returns true if the slot overlaps one of the bookings.
// ignoredId is used when updating a booking, so it does not conflict with itself
export function hasOverlap(bookings: Booking[], slot: TimeSlot, ignoredId?: number): boolean {
  return bookings.some((booking) => booking.id !== ignoredId && slotsOverlap(booking, slot));
}
