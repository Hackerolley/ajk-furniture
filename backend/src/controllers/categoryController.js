import { isDbEnabled } from '../config/database.js';
import { Category } from '../models/Category.js';
import { memoryStore } from '../data/memoryStore.js';

export async function getCategories(_, res) {
  const categories = isDbEnabled() ? await Category.find().sort('name') : memoryStore.categories;
  res.json({ categories });
}

export async function createCategory(req, res) {
  const category = isDbEnabled()
    ? await Category.create(req.body)
    : { id: crypto.randomUUID(), ...req.body };

  if (!isDbEnabled()) memoryStore.categories.push(category);
  res.status(201).json({ category });
}
