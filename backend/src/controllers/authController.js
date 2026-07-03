import bcrypt from 'bcryptjs';
import { isDbEnabled } from '../config/database.js';
import { User } from '../models/User.js';
import { memoryStore } from '../data/memoryStore.js';
import { publicUser } from '../utils/publicUser.js';
import { signToken } from '../utils/token.js';

async function findUserByEmail(email) {
  if (isDbEnabled()) return User.findOne({ email: email.toLowerCase() });
  return memoryStore.users.find((user) => user.email.toLowerCase() === email.toLowerCase());
}

export async function login(req, res) {
  const { email = '', password = '' } = req.body;
  const user = await findUserByEmail(email);
  if (!user) return res.status(401).json({ message: 'Invalid email or password' });

  const passwordOk = isDbEnabled()
    ? await bcrypt.compare(password, user.passwordHash)
    : password === user.password;

  if (!passwordOk) return res.status(401).json({ message: 'Invalid email or password' });

  const safe = isDbEnabled() ? user.toJSON() : publicUser(user);
  res.json({ user: safe, token: signToken(safe) });
}

export async function register(req, res) {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email, and password are required' });
  }

  if (await findUserByEmail(email)) {
    return res.status(409).json({ message: 'Email is already registered' });
  }

  if (isDbEnabled()) {
    const created = await User.create({
      name,
      email: email.toLowerCase(),
      passwordHash: await bcrypt.hash(password, 10),
      role: 'customer'
    });
    const safe = created.toJSON();
    return res.status(201).json({ user: safe, token: signToken(safe) });
  }

  const user = { id: crypto.randomUUID(), name, email: email.toLowerCase(), password, role: 'customer' };
  memoryStore.users.push(user);
  const safe = publicUser(user);
  res.status(201).json({ user: safe, token: signToken(safe) });
}
