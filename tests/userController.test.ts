import request from 'supertest';
import app from '../src/app';
import { users } from '../src/models/userModel';
import { beforeEach, describe, expect, it } from '@jest/globals';
import { bookings } from '../src/models/bookingModel';

describe('Users API', () => {
  beforeEach(() => {
    users.length = 0;
  });

  it('creates a user and generates an id', async () => {
    const response = await request(app)
      .post('/users')
      .send({ name: 'Adam', email: 'adam@example.com' });

    expect(response.status).toBe(201);
    expect(response.body).toEqual({
      id: expect.any(Number),
      name: 'Adam',
      email: 'adam@example.com',
    });
  });

  it('rejects missing fields', async () => {
    const response = await request(app).post('/users').send({ name: 'Adam' });

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('error');
  });

  it('rejects an email already used', async () => {
    await request(app).post('/users').send({ name: 'Adam', email: 'adam@example.com' });

    const response = await request(app)
      .post('/users')
      .send({ name: 'Another user', email: 'adam@example.com' });

    expect(response.status).toBe(409);
  });

  it('lists users and retrieves one by id', async () => {
    const created = await request(app)
      .post('/users')
      .send({ name: 'Adam', email: 'adam@example.com' });

    const list = await request(app).get('/users');
    const detail = await request(app).get(`/users/${created.body.id}`);

    expect(list.status).toBe(200);
    expect(list.body).toEqual([created.body]);
    expect(detail.status).toBe(200);
    expect(detail.body).toEqual(created.body);
  });

  it('returns 404 for an unknown user', async () => {
    const response = await request(app).get('/users/99999');

    expect(response.status).toBe(404);
    expect(response.body).toHaveProperty('error');
  });

  it('updates a user', async () => {
    const created = await request(app)
      .post('/users')
      .send({ name: 'Adam', email: 'adam@example.com' });

    const response = await request(app)
      .put(`/users/${created.body.id}`)
      .send({ name: 'Abdullah', email: 'abdullah@example.com' });

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      id: created.body.id,
      name: 'Abdullah',
      email: 'abdullah@example.com',
    });
  });

  it('deletes a user', async () => {
    const created = await request(app)
      .post('/users')
      .send({ name: 'Adam', email: 'adam@example.com' });

    const deleted = await request(app).delete(`/users/${created.body.id}`);
    const after = await request(app).get(`/users/${created.body.id}`);

    expect(deleted.status).toBe(204);
    expect(after.status).toBe(404);
  });

  it('returns 404 when updating an unknown user', async () => {
    const response = await request(app)
      .put('/users/99999')
      .send({ name: 'Adam', email: 'adam@example.com' });

    expect(response.status).toBe(404);
    expect(response.body).toHaveProperty('error');
  });

  it('rejects an update with an email already used by another user', async () => {
    await request(app).post('/users').send({ name: 'Adam', email: 'adam@example.com' });
    const second = await request(app)
      .post('/users')
      .send({ name: 'Sara', email: 'sara@example.com' });

    const response = await request(app)
      .put(`/users/${second.body.id}`)
      .send({ name: 'Sara', email: 'adam@example.com' });

    expect(response.status).toBe(409);
    expect(response.body).toHaveProperty('error');
  });

  it('rejects an update with invalid data', async () => {
    const created = await request(app)
      .post('/users')
      .send({ name: 'Adam', email: 'adam@example.com' });

    const response = await request(app).put(`/users/${created.body.id}`).send({});

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('error');
  });

  it('returns 404 when deleting an unknown user', async () => {
    const response = await request(app).delete('/users/99999');

    expect(response.status).toBe(404);
    expect(response.body).toHaveProperty('error');
  });
});

describe('GET /users/:id/bookings', () => {
  it('returns 200 and only the bookings belonging to the user', async () => {
    const userRes = await request(app)
      .post('/users')
      .send({ name: 'Alice', email: 'alice@example.com' });
    const userId = userRes.body.id;

    bookings.push(
      {
        id: 1,
        roomId: 10,
        userId,
        date: '2026-12-01',
        startTime: '09:00',
        endTime: '10:00',
      },
      {
        id: 2,
        roomId: 11,
        userId: 999,
        date: '2026-12-01',
        startTime: '10:00',
        endTime: '11:00',
      },
    );

    const res = await request(app).get(`/users/${userId}/bookings`);

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0]).toEqual({
      id: 1,
      roomId: 10,
      userId,
      date: '2026-12-01',
      startTime: '09:00',
      endTime: '10:00',
    });
  });

  it('returns 404 when the user does not exist', async () => {
    const res = await request(app).get('/users/999/bookings');

    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: 'User not found' });
  });
});
