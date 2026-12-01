import request from 'supertest';
import app from '../src/app';
import { bookings } from '../src/models/bookingModel';

describe('Bookings API', () => {
  let roomId: number;
  let otherRoomId: number;
  let userId: number;

  const booking = () => ({
    roomId,
    userId,
    date: '2026-11-27',
    startTime: '10:00',
    endTime: '11:00',
  });

  beforeAll(async () => {
    const room = await request(app)
      .post('/rooms')
      .send({ name: 'Booking Room', capacity: 10, floor: 1, equipment: [] });
    const otherRoom = await request(app)
      .post('/rooms')
      .send({ name: 'Other Room', capacity: 10, floor: 1, equipment: [] });
    const user = await request(app)
      .post('/users')
      .send({ name: 'Maxime', email: 'maxime.booking@example.com' });

    roomId = room.body.id;
    otherRoomId = otherRoom.body.id;
    userId = user.body.id;
  });

  beforeEach(() => {
    bookings.length = 0;
  });

  describe('POST /bookings', () => {
    it('should create a booking and return 201', async () => {
      const response = await request(app).post('/bookings').send(booking());

      expect(response.status).toBe(201);
      expect(response.body).toEqual({ id: expect.any(Number), ...booking() });
    });

    it('should return 400 when a field is missing', async () => {
      const response = await request(app).post('/bookings').send({ roomId, userId });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
    });

    it('should return 400 when endTime is not after startTime', async () => {
      const response = await request(app)
        .post('/bookings')
        .send({ ...booking(), startTime: '11:00', endTime: '10:00' });

      expect(response.status).toBe(400);
      expect(response.body).toEqual({ error: 'endTime must be after startTime' });
    });

    it('should return 404 when the room does not exist', async () => {
      const response = await request(app)
        .post('/bookings')
        .send({ ...booking(), roomId: 9999 });

      expect(response.status).toBe(404);
      expect(response.body).toEqual({ error: 'Room not found' });
    });

    it('should return 404 when the user does not exist', async () => {
      const response = await request(app)
        .post('/bookings')
        .send({ ...booking(), userId: 9999 });

      expect(response.status).toBe(404);
      expect(response.body).toEqual({ error: 'User not found' });
    });

    it('should return 409 when the booking overlaps an existing one', async () => {
      await request(app).post('/bookings').send(booking());

      const response = await request(app)
        .post('/bookings')
        .send({ ...booking(), startTime: '10:30', endTime: '12:00' });

      expect(response.status).toBe(409);
      expect(response.body).toHaveProperty('error');
    });

    it('should accept a booking that only touches an existing one', async () => {
      await request(app).post('/bookings').send(booking());

      const response = await request(app)
        .post('/bookings')
        .send({ ...booking(), startTime: '11:00', endTime: '12:00' });

      expect(response.status).toBe(201);
    });

    it('should accept the same slot in another room', async () => {
      await request(app).post('/bookings').send(booking());

      const response = await request(app)
        .post('/bookings')
        .send({ ...booking(), roomId: otherRoomId });

      expect(response.status).toBe(201);
    });
  });

  describe('GET /bookings', () => {
    it('should return the list of bookings', async () => {
      const created = await request(app).post('/bookings').send(booking());

      const response = await request(app).get('/bookings');

      expect(response.status).toBe(200);
      expect(response.body).toEqual([created.body]);
    });

    it('should return a booking by id', async () => {
      const created = await request(app).post('/bookings').send(booking());

      const response = await request(app).get(`/bookings/${created.body.id}`);

      expect(response.status).toBe(200);
      expect(response.body).toEqual(created.body);
    });

    it('should return 404 when the booking does not exist', async () => {
      const response = await request(app).get('/bookings/9999');

      expect(response.status).toBe(404);
      expect(response.body).toEqual({ error: 'Booking not found' });
    });
  });

  describe('PUT /bookings/:id', () => {
    it('should extend a booking without conflicting with itself', async () => {
      const created = await request(app).post('/bookings').send(booking());

      const response = await request(app)
        .put(`/bookings/${created.body.id}`)
        .send({ ...booking(), endTime: '11:30' });

      expect(response.status).toBe(200);
      expect(response.body).toEqual({ ...created.body, endTime: '11:30' });
    });

    it('should move a booking when only the new slot is sent', async () => {
      const created = await request(app).post('/bookings').send(booking());

      const response = await request(app)
        .put(`/bookings/${created.body.id}`)
        .send({ date: '2026-11-28', startTime: '14:00', endTime: '15:00' });

      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        ...created.body,
        date: '2026-11-28',
        startTime: '14:00',
        endTime: '15:00',
      });
    });

    it('should return 409 when the new slot overlaps another booking', async () => {
      await request(app).post('/bookings').send(booking());
      const second = await request(app)
        .post('/bookings')
        .send({ ...booking(), startTime: '11:00', endTime: '12:00' });

      const response = await request(app)
        .put(`/bookings/${second.body.id}`)
        .send({ startTime: '10:30', endTime: '12:00' });

      expect(response.status).toBe(409);
    });

    it('should return 400 when the new data is invalid', async () => {
      const created = await request(app).post('/bookings').send(booking());

      const response = await request(app)
        .put(`/bookings/${created.body.id}`)
        .send({ startTime: '25:00' });

      expect(response.status).toBe(400);
    });

    it('should return 404 when the booking does not exist', async () => {
      const response = await request(app).put('/bookings/9999').send(booking());

      expect(response.status).toBe(404);
    });
  });

  describe('DELETE /bookings/:id', () => {
    it('should delete a booking and return 204', async () => {
      const created = await request(app).post('/bookings').send(booking());

      const response = await request(app).delete(`/bookings/${created.body.id}`);

      expect(response.status).toBe(204);

      const after = await request(app).get(`/bookings/${created.body.id}`);
      expect(after.status).toBe(404);
    });

    it('should return 404 when the booking does not exist', async () => {
      const response = await request(app).delete('/bookings/9999');

      expect(response.status).toBe(404);
    });
  });
});
