import { Booking, BookingResponseDto, CreateBookingDto } from '../models/bookingModel';

// Converts a model into the shape returned by the API
export function toBookingDto(booking: Booking): BookingResponseDto {
  return {
    id: booking.id,
    roomId: booking.roomId,
    userId: booking.userId,
    date: booking.date,
    startTime: booking.startTime,
    endTime: booking.endTime,
  };
}

// Keeps only the expected fields from a validated request body
export function toCreateBookingDto(body: CreateBookingDto): CreateBookingDto {
  return {
    roomId: body.roomId,
    userId: body.userId,
    date: body.date,
    startTime: body.startTime,
    endTime: body.endTime,
  };
}
