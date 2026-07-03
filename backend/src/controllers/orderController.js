import { isDbEnabled } from '../config/database.js';
import { stripe } from '../config/stripe.js';
import { Order } from '../models/Order.js';
import { memoryStore } from '../data/memoryStore.js';

export async function getOrders(_, res) {
  const orders = isDbEnabled() ? await Order.find().sort({ createdAt: -1 }) : memoryStore.orders;
  res.json({ orders });
}

export async function getMyOrders(req, res) {
  const orders = isDbEnabled()
    ? await Order.find({ userId: req.user.id }).sort({ createdAt: -1 })
    : memoryStore.orders.filter((order) => order.userId === req.user.id);
  res.json({ orders });
}

export async function createOrder(req, res) {
  const { items = [], address = '', paymentMethod = 'Demo card', shippingFee = 0 } = req.body;
  if (!items.length) return res.status(400).json({ message: 'Cart is empty' });

  const subtotal = items.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);
  const total = subtotal + Number(shippingFee);
  const orderPayload = {
    orderNumber: `AJK-${Date.now().toString().slice(-7)}`,
    userId: req.user.id,
    customerName: req.user.name,
    customerEmail: req.user.email,
    items,
    address,
    paymentMethod,
    shippingFee,
    subtotal,
    total,
    status: paymentMethod === 'Cash on delivery' ? 'Processing' : 'Pending'
  };

  if (stripe && paymentMethod === 'Stripe card') {
    orderPayload.paymentStatus = 'Stripe key configured - create PaymentIntent in production checkout flow';
  }

  const order = isDbEnabled()
    ? await Order.create(orderPayload)
    : { id: crypto.randomUUID(), createdAt: new Date().toISOString(), ...orderPayload };

  if (!isDbEnabled()) memoryStore.orders.unshift(order);
  res.status(201).json({ order });
}

export async function updateOrder(req, res) {
  if (isDbEnabled()) {
    const order = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true });
    return order ? res.json({ order }) : res.status(404).json({ message: 'Order not found' });
  }

  const index = memoryStore.orders.findIndex((order) => order.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Order not found' });
  memoryStore.orders[index] = { ...memoryStore.orders[index], ...req.body };
  res.json({ order: memoryStore.orders[index] });
}
