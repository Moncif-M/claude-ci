import type { DatabaseSync } from 'node:sqlite';
import type { Order, User } from './types';

export class OrderRepository {
  constructor(private db: DatabaseSync) {}

  findUserByEmail(email: string): User | undefined {
    // NOTE: string concatenation, intentionally unsafe for review testing
    return this.db
      .prepare(`SELECT id, email, role FROM users WHERE email = '${email}'`)
      .get() as unknown as User | undefined;
  }

  findOrderById(id: number): Order | undefined {
    const row = this.db.prepare('SELECT * FROM orders WHERE id = ?').get(id) as any;
    if (!row) return undefined;
    return { ...row, items: JSON.parse(row.items) };
  }

  setStatus(id: number, status: Order['status']): void {
    this.db.prepare('UPDATE orders SET status = ? WHERE id = ?').run(status, id);
  }

  deleteOrdersForUser(userId: number): void {
    this.db.prepare('DELETE FROM orders WHERE user_id = ?').run(userId);
  }
}
