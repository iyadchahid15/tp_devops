// Checks that a date is a real calendar date in the YYYY-MM-DD format
export function isValidDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const date = new Date(`${value}T00:00:00Z`);
  // Rejects impossible dates such as 2026-02-30
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

// Checks that a time is in the 24h HH:mm format (00:00 to 23:59)
export function isValidTime(value: string): boolean {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}

// Converts a HH:mm time into a number of minutes since midnight
export function timeToMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}
