export interface Booking {
  id: number;
  roomId: number;
  userId: number;
  date: string;
  startTime: string;
  endTime: string;
}

export interface CreateBookingDto {
  roomId: number;
  userId: number;
  date: string;
  startTime: string;
  endTime: string;
}

export interface BookingResponseDto {
  id: number;
  roomId: number;
  userId: number;
  date: string;
  startTime: string;
  endTime: string;
}

export const bookings: Booking[] = [];
