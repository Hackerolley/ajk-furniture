import { useState } from 'react';
import {
  BarChart3,
  LayoutDashboard,
  Package,
  ShieldCheck,
  Truck,
  Users
} from 'lucide-react';
import { formatCurrency } from '../utils/format';
import { api } from '../lib/api';

const ADMIN_TABS = [
  { id: 'overview', icon: LayoutDashboard, label: 'Overview' },
  { id: 'products', icon: Package, label: 'Products' },
  { id: 'orders', icon: Truck, label: 'Orders' },
  { id: 'customers', icon: Users, label: 'Customers' },
  { id: 'settings', icon: ShieldCheck, label: 'Settings' }
];

export default function AdminDashboard({ user, products, categories, orders, users, reload }) {
  const [tab, setTab] = useState('overview');
  const [productForm, setProductForm] = useState({
    name: '',
    category: categories[0]?.name || 'Sofas',
    price: 0,
    stock: 0,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80',
    description: '',
    material: '',
    color: '',
    dimensions: ''
  });

  if (user?.role !== 'admin') {
    return (
      <main className="mx-auto max-w-5xl px-6 py-16 sm:px-10">
        <div className="rounded-[32px] border border-border bg-white p-12 text-center text-slate-700 shadow-soft">
          Admin access required.
        </div>
      </main>
    );
  }

  const revenue = orders.reduce((sum, order) => sum + order.total, 0);

  async function saveProduct(event) {
    event.preventDefault();
    await api('/products', { method: 'POST', body: JSON.stringify(productForm) });
    setProductForm({ ...productForm, name: '', price: 0, stock: 0, description: '' });
    reload();
  }

  async function updateOrder(id, status) {
    await api(`/orders/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) });
    reload();
  }

  return (
    <main className="mx-auto grid max-w-7xl gap-6 px-6 py-10 lg:grid-cols-[280px_1fr] lg:px-10">
      <aside className="space-y-4 rounded-[32px] border border-border bg-white p-6 shadow-soft">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.3em] text-amber-600">AJK Admin</p>
          <h2 className="text-2xl font-semibold text-slate-900">Dashboard</h2>
        </div>
        <div className="space-y-2">
          {ADMIN_TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`flex w-full items-center gap-3 rounded-2xl px-4 py-4 text-left text-sm font-semibold transition ${tab === item.id ? 'bg-accent text-white' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'}`}
              onClick={() => setTab(item.id)}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </div>
      </aside>

      <section className="space-y-8">
        {tab === 'overview' && (
          <div className="space-y-8">
            <div className="rounded-[32px] border border-border bg-white p-8 shadow-soft">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="text-3xl font-semibold text-slate-900">Overview</h2>
                  <p className="text-sm text-slate-500">Live shop summary</p>
                </div>
              </div>
              <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                <Metric icon={BarChart3} label="Revenue" value={formatCurrency(revenue)} />
                <Metric icon={Package} label="Products" value={products.length} />
                <Metric icon={Truck} label="Orders" value={orders.length} />
                <Metric icon={Users} label="Customers" value={users.filter((item) => item.role === 'customer').length} />
              </div>
            </div>
            <div className="rounded-[32px] border border-border bg-white p-8 shadow-soft">
              <h3 className="text-xl font-semibold text-slate-900">Low Stock</h3>
              <div className="mt-6 space-y-3">
                {products.filter((item) => item.stock <= 8).map((item) => (
                  <div key={item.id} className="flex items-center justify-between rounded-3xl border border-border bg-slate-50 px-4 py-3">
                    <span>{item.name}</span>
                    <strong>{item.stock} left</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'products' && (
          <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
            <form className="space-y-5 rounded-[32px] border border-border bg-white p-8 shadow-soft" onSubmit={saveProduct}>
              <h2 className="text-2xl font-semibold text-slate-900">Add Product</h2>
              <label className="grid gap-2 text-sm text-slate-700">
                Name
                <input
                  value={productForm.name}
                  onChange={(event) => setProductForm({ ...productForm, name: event.target.value })}
                  required
                  className="rounded-3xl border border-border bg-slate-50 px-4 py-4 text-sm text-slate-900 outline-none focus:border-accent focus:ring-2 focus:ring-amber-100"
                />
              </label>
              <label className="grid gap-2 text-sm text-slate-700">
                Category
                <select
                  value={productForm.category}
                  onChange={(event) => setProductForm({ ...productForm, category: event.target.value })}
                  className="rounded-3xl border border-border bg-slate-50 px-4 py-4 text-sm text-slate-900 outline-none focus:border-accent focus:ring-2 focus:ring-amber-100"
                >
                  {categories.map((category) => (
                    <option key={category.id} value={category.name}>{category.name}</option>
                  ))}
                </select>
              </label>
              <label className="grid gap-2 text-sm text-slate-700">
                Price
                <input
                  type="number"
                  value={productForm.price}
                  onChange={(event) => setProductForm({ ...productForm, price: Number(event.target.value) })}
                  required
                  className="rounded-3xl border border-border bg-slate-50 px-4 py-4 text-sm text-slate-900 outline-none focus:border-accent focus:ring-2 focus:ring-amber-100"
                />
              </label>
              <label className="grid gap-2 text-sm text-slate-700">
                Stock
                <input
                  type="number"
                  value={productForm.stock}
                  onChange={(event) => setProductForm({ ...productForm, stock: Number(event.target.value) })}
                  required
                  className="rounded-3xl border border-border bg-slate-50 px-4 py-4 text-sm text-slate-900 outline-none focus:border-accent focus:ring-2 focus:ring-amber-100"
                />
              </label>
              <label className="grid gap-2 text-sm text-slate-700">
                Image URL
                <input
                  value={productForm.image}
                  onChange={(event) => setProductForm({ ...productForm, image: event.target.value })}
                  required
                  className="rounded-3xl border border-border bg-slate-50 px-4 py-4 text-sm text-slate-900 outline-none focus:border-accent focus:ring-2 focus:ring-amber-100"
                />
              </label>
              <label className="grid gap-2 text-sm text-slate-700">
                Description
                <textarea
                  value={productForm.description}
                  onChange={(event) => setProductForm({ ...productForm, description: event.target.value })}
                  className="min-h-[120px] rounded-3xl border border-border bg-slate-50 px-4 py-4 text-sm text-slate-900 outline-none focus:border-accent focus:ring-2 focus:ring-amber-100"
                />
              </label>
              <button type="submit" className="w-full rounded-3xl bg-slate-900 px-6 py-4 text-sm font-semibold text-white transition hover:bg-slate-800">
                Save product
              </button>
            </form>

            <div className="space-y-4 rounded-[32px] border border-border bg-white p-8 shadow-soft">
              <h2 className="text-2xl font-semibold text-slate-900">Inventory</h2>
              <div className="space-y-3">
                {products.map((item) => (
                  <div key={item.id} className="grid gap-3 rounded-3xl border border-border bg-slate-50 p-4 sm:grid-cols-[1.8fr_1fr_1fr_1fr]">
                    <span className="font-semibold text-slate-900">{item.name}</span>
                    <span className="text-sm text-slate-600">{item.category}</span>
                    <strong className="text-sm text-slate-900">{formatCurrency(item.price)}</strong>
                    <span className="text-sm text-slate-600">{item.stock} in stock</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'orders' && (
          <div className="rounded-[32px] border border-border bg-white p-8 shadow-soft">
            <h2 className="text-2xl font-semibold text-slate-900">Orders</h2>
            <div className="mt-6 space-y-3">
              {orders.map((order) => (
                <div key={order.id} className="grid gap-3 rounded-3xl border border-border bg-slate-50 p-4 sm:grid-cols-[1fr_1fr_1fr] sm:items-center">
                  <span>{order.orderNumber}</span>
                  <span>{order.customerName}</span>
                  <strong>{formatCurrency(order.total)}</strong>
                  <select
                    value={order.status}
                    onChange={(event) => updateOrder(order.id, event.target.value)}
                    className="rounded-3xl border border-border bg-white px-4 py-3 text-sm text-slate-900 outline-none"
                  >
                    <option>Pending</option>
                    <option>Processing</option>
                    <option>Shipped</option>
                    <option>Delivered</option>
                    <option>Cancelled</option>
                  </select>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'customers' && (
          <div className="rounded-[32px] border border-border bg-white p-8 shadow-soft">
            <h2 className="text-2xl font-semibold text-slate-900">Customers</h2>
            <div className="mt-6 space-y-3">
              {users.map((item) => (
                <div key={item.id} className="grid gap-3 rounded-3xl border border-border bg-slate-50 p-4 sm:grid-cols-[1.5fr_1fr_1fr]">
                  <span className="font-semibold text-slate-900">{item.name}</span>
                  <span className="text-sm text-slate-600">{item.email}</span>
                  <strong className="text-sm text-slate-900">{item.role}</strong>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'settings' && (
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-[32px] border border-border bg-white p-8 shadow-soft">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-50 text-slate-900">
                <Package size={20} />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-900">Payments</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">Demo checkout is active. Add Stripe keys in the server environment to process real card payments.</p>
            </div>
            <div className="rounded-[32px] border border-border bg-white p-8 shadow-soft">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-50 text-slate-900">
                <Truck size={20} />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-900">Delivery</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">Free delivery over GBP 600. Standard furniture delivery is GBP 39.</p>
            </div>
            <div className="rounded-[32px] border border-border bg-white p-8 shadow-soft">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-50 text-slate-900">
                <ShieldCheck size={20} />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-900">Security</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">Admin routes require JWT authentication and an admin role.</p>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

function Metric({ icon: Icon, label, value }) {
  return (
    <div className="rounded-[28px] border border-border bg-slate-50 p-6">
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-white text-slate-900">
        <Icon size={20} />
      </div>
      <p className="mt-4 text-sm text-slate-500">{label}</p>
      <strong className="mt-2 block text-2xl font-semibold text-slate-900">{value}</strong>
    </div>
  );
}
