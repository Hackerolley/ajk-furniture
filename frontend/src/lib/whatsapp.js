import { formatCurrency } from '../utils/format';

const STORE_WHATSAPP_NUMBER = '2348146310400';

export function buildWhatsAppOrderUrl(order, items, details) {
  const itemLines = items
    .map((item) => `- ${item.name} x${item.quantity} (${formatCurrency(item.price * item.quantity)})`)
    .join('\n');

  const message = [
    'New AJK FURNITURE order',
    `Order: ${order.orderNumber}`,
    `Customer: ${order.customerName}`,
    `Email: ${order.customerEmail}`,
    '',
    'Cart:',
    itemLines,
    '',
    `Subtotal: ${formatCurrency(order.subtotal)}`,
    `Delivery: ${formatCurrency(order.shippingFee)}`,
    `Total: ${formatCurrency(order.total)}`,
    `Payment: ${details.paymentMethod}`,
    '',
    `Delivery address: ${details.address || 'Not provided'}`
  ].join('\n');

  return `https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
