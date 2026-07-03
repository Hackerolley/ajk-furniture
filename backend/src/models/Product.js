import mongoose from 'mongoose';
import { toJsonTransform } from '../utils/toJson.js';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  discount: { type: Number, default: 0 },
  stock: { type: Number, default: 0 },
  image: String,
  description: String,
  material: String,
  color: String,
  dimensions: String,
  rating: { type: Number, default: 4.7 },
  reviews: { type: Number, default: 0 },
  featured: { type: Boolean, default: false }
}, { timestamps: true });

productSchema.index({ name: 'text', category: 'text', description: 'text' });
productSchema.set('toJSON', { virtuals: true, versionKey: false, transform: toJsonTransform });

export const Product = mongoose.model('Product', productSchema);
