export interface Room {
  id: number;
  name: string;
  capacity: number;
  floor: number;
  equipment: string[];
}

export interface CreateRoomDto {
  name: string;
  capacity: number;
  floor: number;
  equipment: string[];
}

export type RoomResponseDto = Room;

export const rooms: Room[] = [];
