export function validateUserInput(body: unknown): string | null {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return 'Invalid user data';
  }

  const { name, email } = body as Record<string, unknown>;

  if (typeof name !== 'string' || name.trim() === '') {
    return 'name must be a non-empty string';
  }

  if (typeof email !== 'string' || email.trim() === '') {
    return 'email must be a non-empty string';
  }

  return null;
}
