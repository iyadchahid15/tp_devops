import { CreateRoomDto, Room, RoomResponseDto } from '../models/roomModel';

// Converts a model into the shape returned by the API
export function toRoomDto(room: Room): RoomResponseDto {
  return {
    id: room.id,
    name: room.name,
    capacity: room.capacity,
    floor: room.floor,
    equipment: [...room.equipment],
  };
}

// Keeps only the expected fields from a validated request body
export function toCreateRoomDto(body: CreateRoomDto): CreateRoomDto {
  return {
    name: body.name.trim(),
    capacity: body.capacity,
    floor: body.floor,
    equipment: [...body.equipment],
  };
}

// Converts a room into one CSV line: id;name;capacity;floor;equipment
export function toRoomCsvRow(room: Room): string {
  return [room.id, room.name, room.capacity, room.floor, room.equipment.join(',')].join(';');
}
