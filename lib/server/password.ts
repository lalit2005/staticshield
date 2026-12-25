import { createHmac } from 'node:crypto';
import bcrypt from 'bcryptjs';
import { requireEnv } from './env';

// The keyed hash means a leaked database alone is not enough to guess
// passwords, and keeps the input under bcrypt's 72 byte limit.
const pepper = (password: string) =>
  createHmac('sha256', requireEnv('HASH_SECRET'))
    .update(password)
    .digest('base64');

export const hashPassword = (password: string) =>
  bcrypt.hash(pepper(password), 10);

export const checkPassword = (password: string, hash: string) =>
  bcrypt.compare(pepper(password), hash);
