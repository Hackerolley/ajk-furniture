import mongoose from 'mongoose';
import { toJsonTransform } from '../utils/toJson.js';

const orderItemSchema = new mongoose.Schema({
  id: String,
  name: String,
  category: String,
  price: Number,
  quantity: Number,
  image: String
}, { _id: false });

const orderSchema = new mongoose.Schema({
  orderNumber: { type: String, required: true, unique: true },
  userId: { type: String, required: true },
  customerName: String,
  customerEmail: String,
  items: [orderItemSchema],
  address: String,
  paymentMethod: String,
  paymentStatus: String,
  shippingFee: Number,
  subtotal: Number,
  total: Number,
  status: {
    type: String,
    enum: ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'],
    default: 'Pending'
  }
}, { timestamps: true });

orderSchema.set('toJSON', { virtuals: true, versionKey: false, transform: toJsonTransform });

export const Order = mongoose.model('Order', orderSchema);
