export function validateRoomInput(body: unknown): string | null {
  if (typeof body !== 'object' || body === null) {
    return 'Invalid room data';
  }

  const { name, capacity, floor, equipment } = body as Record<string, unknown>;

  if (typeof name !== 'string' || name.trim() === '') {
    return 'name must be a non-empty string';
  }
  if (!Number.isInteger(capacity) || (capacity as number) <= 0) {
    return 'capacity must be an integer greater than 0';
  }
  if (!Number.isInteger(floor)) {
    return 'floor must be an integer';
  }
  if (!Array.isArray(equipment) || !equipment.every((item) => typeof item === 'string')) {
    return 'equipment must be an array of strings';
  }

  return null;
}
