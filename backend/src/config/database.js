import mongoose from 'mongoose';
import { env } from './env.js';

let dbEnabled = false;

export async function connectDatabase() {
  if (!env.mongoUri) return false;
  await mongoose.connect(env.mongoUri);
  dbEnabled = true;
  return true;
}

export function isDbEnabled() {
  return dbEnabled;
}
