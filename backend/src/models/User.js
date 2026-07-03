import mongoose from 'mongoose';
import { toJsonTransform } from '../utils/toJson.js';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['customer', 'admin'], default: 'customer' }
}, { timestamps: true });

userSchema.set('toJSON', { virtuals: true, versionKey: false, transform: toJsonTransform });

export const User = mongoose.model('User', userSchema);
