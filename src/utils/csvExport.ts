import { Room } from '../models/roomModel';
import { User } from '../models/userModel';
import { Booking } from '../models/bookingModel';

function escapeCsvValue(value: string | number): string {
  const str = String(value);
  if (str.includes(';') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function roomsToCsv(rooms: Room[]): string {
  const header = 'id;name;capacity;floor;equipment';
  const rows = rooms.map((room) =>
    [
      room.id,
      escapeCsvValue(room.name),
      room.capacity,
      room.floor,
      escapeCsvValue(room.equipment.join(',')),
    ].join(';'),
  );
  return [header, ...rows].join('\n');
}

export function usersToCsv(users: User[]): string {
  const header = 'id;name;email';
  const rows = users.map((user) =>
    [user.id, escapeCsvValue(user.name), escapeCsvValue(user.email)].join(';'),
  );
  return [header, ...rows].join('\n');
}

export function bookingsToCsv(bookings: Booking[]): string {
  const header = 'id;roomId;userId;date;startTime;endTime';
  const rows = bookings.map((booking) =>
    [
      booking.id,
      booking.roomId,
      booking.userId,
      escapeCsvValue(booking.date),
      escapeCsvValue(booking.startTime),
      escapeCsvValue(booking.endTime),
    ].join(';'),
  );
  return [header, ...rows].join('\n');
}
