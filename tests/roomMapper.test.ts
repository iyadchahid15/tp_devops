import { toCreateRoomDto, toRoomCsvRow, toRoomDto } from '../src/mappers/roomMapper';

const room = {
  id: 1,
  name: 'Room A',
  capacity: 12,
  floor: 2,
  equipment: ['projector', 'whiteboard'],
};

describe('roomMapper', () => {
  it('should map a room to a response dto with a copy of equipment', () => {
    const dto = toRoomDto(room);

    expect(dto).toEqual(room);
    expect(dto.equipment).not.toBe(room.equipment);
  });

  it('should trim the name and ignore extra fields when creating', () => {
    const dto = toCreateRoomDto({
      id: 99,
      name: '  Room B ',
      capacity: 5,
      floor: 0,
      equipment: [],
    } as never);

    expect(dto).toEqual({ name: 'Room B', capacity: 5, floor: 0, equipment: [] });
  });

  it('should build a csv row with equipment separated by commas', () => {
    expect(toRoomCsvRow(room)).toBe('1;Room A;12;2;projector,whiteboard');
  });
});
