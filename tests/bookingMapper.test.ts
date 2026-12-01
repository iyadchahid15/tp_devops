import { toBookingDto, toCreateBookingDto } from '../src/mappers/bookingMapper';

const booking = {
  id: 1,
  roomId: 2,
  userId: 3,
  date: '2026-11-27',
  startTime: '10:00',
  endTime: '11:00',
};

describe('bookingMapper', () => {
  it('should map a booking to a response dto', () => {
    expect(toBookingDto(booking)).toEqual(booking);
  });

  it('should ignore extra fields when creating', () => {
    const dto = toCreateBookingDto({ ...booking, extra: 'ignored' } as never);

    expect(dto).toEqual({
      roomId: 2,
      userId: 3,
      date: '2026-11-27',
      startTime: '10:00',
      endTime: '11:00',
    });
  });
});
