import { isDbEnabled } from '../config/database.js';
import { Product } from '../models/Product.js';
import { memoryStore } from '../data/memoryStore.js';

export async function getProducts(req, res) {
  const { category, q } = req.query;

  if (isDbEnabled()) {
    const filter = {};
    if (category) filter.category = category;
    if (q) filter.$text = { $search: q };
    const products = await Product.find(filter).sort({ featured: -1, createdAt: -1 });
    return res.json({ products });
  }

  const products = memoryStore.products.filter((product) => {
    const matchesCategory = !category || product.category === category;
    const search = `${product.name} ${product.category} ${product.description}`.toLowerCase();
    return matchesCategory && (!q || search.includes(String(q).toLowerCase()));
  });
  res.json({ products });
}

export async function createProduct(req, res) {
  const payload = { discount: 0, rating: 4.7, reviews: 0, featured: false, ...req.body };
  const product = isDbEnabled()
    ? await Product.create(payload)
    : { id: crypto.randomUUID(), ...payload };

  if (!isDbEnabled()) memoryStore.products.unshift(product);
  res.status(201).json({ product });
}

export async function updateProduct(req, res) {
  if (isDbEnabled()) {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    return product ? res.json({ product }) : res.status(404).json({ message: 'Product not found' });
  }

  const index = memoryStore.products.findIndex((product) => product.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Product not found' });
  memoryStore.products[index] = { ...memoryStore.products[index], ...req.body };
  res.json({ product: memoryStore.products[index] });
}

export async function deleteProduct(req, res) {
  if (isDbEnabled()) {
    await Product.findByIdAndDelete(req.params.id);
    return res.json({ ok: true });
  }

  memoryStore.products = memoryStore.products.filter((product) => product.id !== req.params.id);
  res.json({ ok: true });
}
