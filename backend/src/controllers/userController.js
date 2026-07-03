import { isDbEnabled } from '../config/database.js';
import { User } from '../models/User.js';
import { memoryStore } from '../data/memoryStore.js';
import { publicUser } from '../utils/publicUser.js';

export async function getUsers(_, res) {
  const users = isDbEnabled()
    ? await User.find().sort({ createdAt: -1 })
    : memoryStore.users.map(publicUser);
  res.json({ users });
}
