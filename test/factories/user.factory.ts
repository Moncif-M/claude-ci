import type { User } from '../../src/types';

export function buildUser(overrides: Partial<User> = {}): User {
  return { id: 1, email: 'user@example.com', role: 'customer', ...overrides };
}
