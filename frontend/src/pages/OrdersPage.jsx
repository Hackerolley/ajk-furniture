import { useEffect, useState } from 'react';
import { formatCurrency } from '../utils/format';
import { api } from '../lib/api';

export default function OrdersPage({ user }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!user) return;
    async function loadOrders() {
      const data = await api('/orders/my');
      setOrders(data.orders || []);
    }
    loadOrders();
  }, [user]);

  if (!user) {
    return (
      <main className="mx-auto max-w-5xl px-6 py-14 text-center sm:px-10">
        <div className="rounded-[32px] border border-border bg-white p-12 text-slate-700 shadow-soft">
          <p className="text-lg font-semibold">Sign in to view your orders.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-14 sm:px-10">
      <div className="space-y-6">
        <div className="flex flex-col gap-3 rounded-[32px] border border-border bg-white p-8 shadow-soft sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-semibold text-slate-900">My Orders</h2>
            <p className="mt-1 text-sm text-slate-500">{orders.length} orders</p>
          </div>
        </div>

        <div className="space-y-4">
          {orders.map((order) => (
            <article key={order.id} className="rounded-[28px] border border-border bg-white p-6 shadow-soft sm:flex sm:items-center sm:justify-between">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">{order.orderNumber}</h3>
                <p className="mt-1 text-sm text-slate-500">{new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="mt-4 flex items-center gap-3 sm:mt-0">
                <span className="rounded-3xl bg-slate-50 px-4 py-2 text-sm text-slate-700">{order.status}</span>
                <strong className="text-lg text-slate-900">{formatCurrency(order.total)}</strong>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
