import request from 'supertest';
import app from '../src/app';
import { bookings } from '../src/models/bookingModel';

describe('Rooms API', () => {
  it('should create a room and return 201', async () => {
    const response = await request(app)
      .post('/rooms')
      .send({ name: 'Room A', capacity: 12, floor: 2, equipment: ['projector'] });

    expect(response.status).toBe(201);
    expect(response.body).toMatchObject({
      name: 'Room A',
      capacity: 12,
      floor: 2,
      equipment: ['projector'],
    });
    expect(typeof response.body.id).toBe('number');
  });

  it('should return 400 when capacity is not greater than 0', async () => {
    const response = await request(app)
      .post('/rooms')
      .send({ name: 'Room B', capacity: 0, floor: 1, equipment: [] });

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('error');
  });

  it('should return the list of rooms', async () => {
    const response = await request(app).get('/rooms');

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  it('should return a room by id', async () => {
    const created = await request(app)
      .post('/rooms')
      .send({ name: 'Room C', capacity: 8, floor: 1, equipment: [] });

    const response = await request(app).get(`/rooms/${created.body.id}`);

    expect(response.status).toBe(200);
    expect(response.body.name).toBe('Room C');
  });

  it('should return 404 when the room does not exist', async () => {
    const response = await request(app).get('/rooms/9999');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: 'Room not found' });
  });

  it('should update a room', async () => {
    const created = await request(app)
      .post('/rooms')
      .send({ name: 'Room D', capacity: 6, floor: 0, equipment: [] });

    const response = await request(app)
      .put(`/rooms/${created.body.id}`)
      .send({ name: 'Room D2', capacity: 10, floor: 3, equipment: ['tv'] });

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({ name: 'Room D2', capacity: 10 });
  });

  it('should return 400 when updating with invalid data', async () => {
    const created = await request(app)
      .post('/rooms')
      .send({ name: 'Room E', capacity: 5, floor: 1, equipment: [] });

    const response = await request(app)
      .put(`/rooms/${created.body.id}`)
      .send({ name: '', capacity: 5, floor: 1, equipment: [] });

    expect(response.status).toBe(400);
  });

  it('should return 404 when updating a missing room', async () => {
    const response = await request(app)
      .put('/rooms/9999')
      .send({ name: 'X', capacity: 5, floor: 1, equipment: [] });

    expect(response.status).toBe(404);
  });

  it('should delete a room', async () => {
    const created = await request(app)
      .post('/rooms')
      .send({ name: 'Room F', capacity: 4, floor: 1, equipment: [] });

    const response = await request(app).delete(`/rooms/${created.body.id}`);

    expect(response.status).toBe(204);

    const after = await request(app).get(`/rooms/${created.body.id}`);
    expect(after.status).toBe(404);
  });

  it('should return 404 when deleting a missing room', async () => {
    const response = await request(app).delete('/rooms/9999');

    expect(response.status).toBe(404);
  });

  it('should filter rooms by minCapacity and equipment', async () => {
    await request(app)
      .post('/rooms')
      .send({ name: 'Filter Big', capacity: 50, floor: 7, equipment: ['beamer'] });
    await request(app)
      .post('/rooms')
      .send({ name: 'Filter Small', capacity: 2, floor: 7, equipment: ['beamer'] });

    const response = await request(app).get('/rooms?minCapacity=20&equipment=beamer');

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(1);
    expect(response.body[0].name).toBe('Filter Big');
  });

  it('should filter rooms by name ignoring case and by floor', async () => {
    const response = await request(app).get('/rooms?name=FILTER&floor=7');

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(2);
  });

  it('should return 400 when minCapacity is not a number', async () => {
    const response = await request(app).get('/rooms?minCapacity=abc');

    expect(response.status).toBe(400);
  });

  it('should return 400 when floor is not a number', async () => {
    const response = await request(app).get('/rooms?floor=abc');

    expect(response.status).toBe(400);
  });

  it('should return 409 when deleting a room that has bookings', async () => {
    const created = await request(app)
      .post('/rooms')
      .send({ name: 'Room G', capacity: 4, floor: 1, equipment: [] });

    bookings.push({
      id: 1,
      roomId: created.body.id,
      userId: 1,
      date: '2026-11-27',
      startTime: '10:00',
      endTime: '11:00',
    });

    const response = await request(app).delete(`/rooms/${created.body.id}`);

    expect(response.status).toBe(409);

    bookings.length = 0;
  });
});
