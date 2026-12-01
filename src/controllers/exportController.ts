import { Request, Response, Router } from 'express';
import { rooms } from '../models/roomModel';
import { users } from '../models/userModel';
import { bookings } from '../models/bookingModel';
import { bookingsToCsv, roomsToCsv, usersToCsv } from '../utils/csvExport';

export const exportController = Router();

/**
 * Exports all rooms as CSV
 */
exportController.get('/rooms', (_req: Request, res: Response) => {
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.status(200).send(roomsToCsv(rooms));
});

/**
 * Exports all users as CSV
 */
exportController.get('/users', (_req: Request, res: Response) => {
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.status(200).send(usersToCsv(users));
});

/**
 * Exports all bookings as CSV
 */
exportController.get('/bookings', (_req: Request, res: Response) => {
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.status(200).send(bookingsToCsv(bookings));
});
