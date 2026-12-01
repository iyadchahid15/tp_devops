export function parseId(value: string | string[]): number {
  const raw = Array.isArray(value) ? value[0] : value;
  return Number(raw);
}
