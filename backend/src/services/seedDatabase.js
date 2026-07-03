import bcrypt from 'bcryptjs';
import { Category } from '../models/Category.js';
import { Product } from '../models/Product.js';
import { User } from '../models/User.js';
import { seed } from '../seed.js';

export async function seedDatabase() {
  if (await Category.countDocuments() === 0) {
    await Category.insertMany(seed.categories.map(({ id, ...category }) => category));
  }

  if (await Product.countDocuments() === 0) {
    await Product.insertMany(seed.products.map(({ id, ...product }) => product));
  }

  if (await User.countDocuments() === 0) {
    const users = await Promise.all(seed.users.map(async ({ id, password, ...user }) => ({
      ...user,
      passwordHash: await bcrypt.hash(password, 10)
    })));
    await User.insertMany(users);
  }
}
