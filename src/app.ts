import express, { Application, Request, Response } from 'express';
import { roomController } from './controllers/roomController';
import { userController } from './controllers/userController';
import { bookingController } from './controllers/bookingController';
import { exportController } from './controllers/exportController';

const app: Application = express();
app.use(express.json());

app.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/rooms', roomController);

app.use('/users', userController);

app.use('/bookings', bookingController);

app.use('/export', exportController);

export default app;
