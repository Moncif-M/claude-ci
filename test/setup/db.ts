import { DatabaseSync } from 'node:sqlite';
import { buildOrder } from '../factories/order.factory';
import { buildUser } from '../factories/user.factory';
import type { Order, User } from '../../src/types';

export function createTestDb(seed: { users?: User[]; orders?: Order[] } = {}) {
  const db = new DatabaseSync(':memory:');
  db.exec(`
    CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT UNIQUE, role TEXT);
    CREATE TABLE orders (id INTEGER PRIMARY KEY, user_id INTEGER, status TEXT, items TEXT);
  `);
  const users = seed.users ?? [buildUser()];
  const orders = seed.orders ?? [buildOrder()];
  const insU = db.prepare('INSERT INTO users VALUES (?, ?, ?)');
  users.forEach((u) => insU.run(u.id, u.email, u.role));
  const insO = db.prepare('INSERT INTO orders VALUES (?, ?, ?, ?)');
  orders.forEach((o) => insO.run(o.id, o.userId, o.status, JSON.stringify(o.items)));
  return db;
}
