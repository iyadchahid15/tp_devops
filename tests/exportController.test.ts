import request from 'supertest';
import app from '../src/app';
import { rooms } from '../src/models/roomModel';
import { users } from '../src/models/userModel';
import { bookings } from '../src/models/bookingModel';

beforeEach(() => {
  rooms.length = 0;
  users.length = 0;
  bookings.length = 0;
});

describe('GET /export/*', () => {
  it('exports rooms in CSV format with semicolon separator and comma-joined equipment', async () => {
    rooms.push(
      { id: 1, name: 'Room A', capacity: 12, floor: 2, equipment: ['projector', 'whiteboard'] },
      { id: 2, name: 'Room; B', capacity: 6, floor: 1, equipment: [] },
    );

    const res = await request(app).get('/export/rooms');

    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toContain('text/csv');
    expect(res.text).toBe(
      [
        'id;name;capacity;floor;equipment',
        '1;Room A;12;2;projector,whiteboard',
        '2;"Room; B";6;1;',
      ].join('\n'),
    );
  });

  it('exports users in CSV format', async () => {
    users.push({ id: 1, name: 'Alice', email: 'alice@example.com' });

    const res = await request(app).get('/export/users');

    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toContain('text/csv');
    expect(res.text).toBe(['id;name;email', '1;Alice;alice@example.com'].join('\n'));
  });

  it('exports bookings in CSV format', async () => {
    bookings.push({
      id: 1,
      roomId: 2,
      userId: 3,
      date: '2026-12-01',
      startTime: '09:00',
      endTime: '11:00',
    });

    const res = await request(app).get('/export/bookings');

    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toContain('text/csv');
    expect(res.text).toBe(
      ['id;roomId;userId;date;startTime;endTime', '1;2;3;2026-12-01;09:00;11:00'].join('\n'),
    );
  });

  it('returns only CSV headers when collections are empty', async () => {
    const res = await request(app).get('/export/rooms');

    expect(res.status).toBe(200);
    expect(res.text).toBe('id;name;capacity;floor;equipment');
  });
});
