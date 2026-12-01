import { Room } from '../models/roomModel';

export interface RoomFilters {
  minCapacity?: number;
  equipment?: string;
  floor?: number;
  name?: string;
}

// Returns only the rooms matching ALL the given filters
export function filterRooms(rooms: Room[], filters: RoomFilters): Room[] {
  return rooms.filter((room) => {
    if (filters.minCapacity !== undefined && room.capacity < filters.minCapacity) {
      return false;
    }
    if (filters.floor !== undefined && room.floor !== filters.floor) {
      return false;
    }
    if (filters.equipment !== undefined && !room.equipment.includes(filters.equipment)) {
      return false;
    }
    if (
      filters.name !== undefined &&
      !room.name.toLowerCase().includes(filters.name.toLowerCase())
    ) {
      return false;
    }
    return true;
  });
}
