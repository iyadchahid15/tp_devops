import { Request, Response, Router } from 'express';
import { CreateUserDto, User, users } from '../models/userModel';
import { toUserDto } from '../mappers/userMapper';
import { toBookingDto } from '../mappers/bookingMapper';
import { validateUserInput } from '../utils/userValidation';
import { parseId } from '../utils/helpers';
import { bookings } from '../models/bookingModel';

export const userController = Router();

let nextId = 1;

// POST /users
userController.post('/', (req: Request, res: Response) => {
  const error = validateUserInput(req.body);
  if (error) {
    res.status(400).json({ error });
    return;
  }

  const { name, email } = req.body as CreateUserDto;
  const cleanEmail = email.trim();

  if (users.some((user) => user.email.toLowerCase() === cleanEmail.toLowerCase())) {
    res.status(409).json({ error: 'Email already in use' });
    return;
  }

  const user: User = {
    id: nextId++,
    name: name.trim(),
    email: cleanEmail,
  };
  users.push(user);
  res.status(201).json(toUserDto(user));
});

// GET /users
userController.get('/', (_req: Request, res: Response) => {
  res.status(200).json(users.map(toUserDto));
});

// GET /users/:id
userController.get('/:id', (req: Request, res: Response) => {
  const user = users.find((item) => item.id === parseId(req.params.id));

  if (!user) {
    res.status(404).json({ error: 'User not found' });
    return;
  }

  res.status(200).json(toUserDto(user));
});

// PUT /users/:id
userController.put('/:id', (req: Request, res: Response) => {
  const user = users.find((item) => item.id === parseId(req.params.id));

  if (!user) {
    res.status(404).json({ error: 'User not found' });
    return;
  }

  const error = validateUserInput(req.body);
  if (error) {
    res.status(400).json({ error });
    return;
  }

  const { name, email } = req.body as CreateUserDto;
  const cleanEmail = email.trim();

  if (
    users.some(
      (item) => item.id !== user.id && item.email.toLowerCase() === cleanEmail.toLowerCase(),
    )
  ) {
    res.status(409).json({ error: 'Email already in use' });
    return;
  }

  user.name = name.trim();
  user.email = cleanEmail;
  res.status(200).json(toUserDto(user));
});

// DELETE /users/:id
userController.delete('/:id', (req: Request, res: Response) => {
  const index = users.findIndex((item) => item.id === parseId(req.params.id));

  if (index === -1) {
    res.status(404).json({ error: 'User not found' });
    return;
  }

  if (bookings.some((booking) => booking.userId === users[index].id)) {
    res.status(409).json({ error: 'User has existing bookings' });
    return;
  }

  users.splice(index, 1);
  res.status(204).send();
});

// GET /users/:id/bookings
userController.get('/:id/bookings', (req: Request, res: Response) => {
  const user = users.find((item) => item.id === parseId(req.params.id));

  if (!user) {
    res.status(404).json({ error: 'User not found' });
    return;
  }

  const userBookings = bookings.filter((booking) => booking.userId === user.id).map(toBookingDto);

  res.status(200).json(userBookings);
});
