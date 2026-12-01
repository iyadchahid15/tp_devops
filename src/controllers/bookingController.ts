import { Request, Response, Router } from 'express';
import { Booking, bookings, CreateBookingDto } from '../models/bookingModel';
import { rooms } from '../models/roomModel';
import { users } from '../models/userModel';
import { toBookingDto, toCreateBookingDto } from '../mappers/bookingMapper';
import { validateBookingInput } from '../utils/bookingValidation';
import { hasOverlap } from '../utils/bookingOverlap';
import { parseId } from '../utils/helpers';

export const bookingController = Router();

let nextId = 1;

interface BookingError {
  status: number;
  error: string;
}

/**
 * Checks the business rules of a valid booking:
 * the room and the user must exist (404) and the slot must be free (409).
 * ignoredId is the id of the booking being updated, so it does not conflict with itself
 */
function checkBookingRules(dto: CreateBookingDto, ignoredId?: number): BookingError | null {
  if (!rooms.some((room) => room.id === dto.roomId)) {
    return { status: 404, error: 'Room not found' };
  }
  if (!users.some((user) => user.id === dto.userId)) {
    return { status: 404, error: 'User not found' };
  }
  if (hasOverlap(bookings, dto, ignoredId)) {
    return { status: 409, error: 'Booking overlaps an existing booking' };
  }
  return null;
}

/**
 * Creates a booking
 */
bookingController.post('/', (req: Request, res: Response) => {
  const error = validateBookingInput(req.body);
  if (error) {
    res.status(400).json({ error });
    return;
  }

  const dto = toCreateBookingDto(req.body as CreateBookingDto);
  const ruleError = checkBookingRules(dto);
  if (ruleError) {
    res.status(ruleError.status).json({ error: ruleError.error });
    return;
  }

  const booking: Booking = { id: nextId++, ...dto };
  bookings.push(booking);

  res.status(201).json(toBookingDto(booking));
});

/**
 * Returns all the bookings
 */
bookingController.get('/', (_req: Request, res: Response) => {
  res.status(200).json(bookings.map(toBookingDto));
});

/**
 * Returns one booking by id
 */
bookingController.get('/:id', (req: Request, res: Response) => {
  const booking = bookings.find((b) => b.id === parseId(req.params.id));
  if (!booking) {
    res.status(404).json({ error: 'Booking not found' });
    return;
  }
  res.status(200).json(toBookingDto(booking));
});

/**
 * Updates a booking (extend or move the slot).
 * Fields that are not sent keep their current value
 */
bookingController.put('/:id', (req: Request, res: Response) => {
  const booking = bookings.find((b) => b.id === parseId(req.params.id));
  if (!booking) {
    res.status(404).json({ error: 'Booking not found' });
    return;
  }

  const updated = { ...toCreateBookingDto(booking), ...req.body };
  const error = validateBookingInput(updated);
  if (error) {
    res.status(400).json({ error });
    return;
  }

  const dto = toCreateBookingDto(updated as CreateBookingDto);
  const ruleError = checkBookingRules(dto, booking.id);
  if (ruleError) {
    res.status(ruleError.status).json({ error: ruleError.error });
    return;
  }

  Object.assign(booking, dto);
  res.status(200).json(toBookingDto(booking));
});

/**
 * Cancels (deletes) a booking
 */
bookingController.delete('/:id', (req: Request, res: Response) => {
  const index = bookings.findIndex((b) => b.id === parseId(req.params.id));
  if (index === -1) {
    res.status(404).json({ error: 'Booking not found' });
    return;
  }

  bookings.splice(index, 1);
  res.status(204).send();
});
