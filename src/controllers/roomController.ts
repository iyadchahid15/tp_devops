import { Request, Response, Router } from 'express';
import { CreateRoomDto, Room, rooms } from '../models/roomModel';
import { toCreateRoomDto, toRoomDto } from '../mappers/roomMapper';
import { validateRoomInput } from '../utils/roomValidation';
import { parseId } from '../utils/helpers';
import { filterRooms, RoomFilters } from '../utils/roomFilters';
import { bookings } from '../models/bookingModel';

export const roomController = Router();

let nextId = 1;

/**
 * Creates a room
 */
roomController.post('/', (req: Request, res: Response) => {
  const error = validateRoomInput(req.body);
  if (error) {
    res.status(400).json({ error });
    return;
  }

  const dto = toCreateRoomDto(req.body as CreateRoomDto);
  const room: Room = { id: nextId++, ...dto };
  rooms.push(room);

  res.status(201).json(toRoomDto(room));
});

/**
 * Returns all the rooms, optionally filtered
 */
roomController.get('/', (req: Request, res: Response) => {
  const { minCapacity, floor, equipment, name } = req.query;
  const filters: RoomFilters = {};

  if (minCapacity !== undefined) {
    const value = Number(minCapacity);
    if (!Number.isInteger(value)) {
      res.status(400).json({ error: 'minCapacity must be an integer' });
      return;
    }
    filters.minCapacity = value;
  }

  if (floor !== undefined) {
    const value = Number(floor);
    if (!Number.isInteger(value)) {
      res.status(400).json({ error: 'floor must be an integer' });
      return;
    }
    filters.floor = value;
  }

  if (typeof equipment === 'string') filters.equipment = equipment;
  if (typeof name === 'string') filters.name = name;

  res.status(200).json(filterRooms(rooms, filters).map(toRoomDto));
});

/**
 * Returns one room by id
 */
roomController.get('/:id', (req: Request, res: Response) => {
  const room = rooms.find((r) => r.id === parseId(req.params.id));
  if (!room) {
    res.status(404).json({ error: 'Room not found' });
    return;
  }
  res.status(200).json(toRoomDto(room));
});

/**
 * Updates a room
 */
roomController.put('/:id', (req: Request, res: Response) => {
  const room = rooms.find((r) => r.id === parseId(req.params.id));
  if (!room) {
    res.status(404).json({ error: 'Room not found' });
    return;
  }

  const error = validateRoomInput(req.body);
  if (error) {
    res.status(400).json({ error });
    return;
  }

  Object.assign(room, toCreateRoomDto(req.body as CreateRoomDto));
  res.status(200).json(toRoomDto(room));
});

/**
 * Deletes a room (409 if it still has bookings)
 */
roomController.delete('/:id', (req: Request, res: Response) => {
  const index = rooms.findIndex((r) => r.id === parseId(req.params.id));
  if (index === -1) {
    res.status(404).json({ error: 'Room not found' });
    return;
  }

  if (bookings.some((b) => b.roomId === rooms[index].id)) {
    res.status(409).json({ error: 'Room has existing bookings' });
    return;
  }

  rooms.splice(index, 1);
  res.status(204).send();
});
