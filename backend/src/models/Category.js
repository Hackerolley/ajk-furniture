import mongoose from 'mongoose';
import { toJsonTransform } from '../utils/toJson.js';

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  description: String,
  image: String
}, { timestamps: true });

categorySchema.set('toJSON', { virtuals: true, versionKey: false, transform: toJsonTransform });

export const Category = mongoose.model('Category', categorySchema);
