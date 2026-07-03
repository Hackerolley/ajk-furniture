import { MessageCircle, Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { formatCurrency } from '../utils/format';

export default function CartPage({ cart, updateQty, checkout, user }) {
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Demo card');
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 600 || subtotal === 0 ? 0 : 39;

  return (
    <main className="mx-auto grid max-w-[1220px] gap-8 px-6 py-10 lg:grid-cols-[1.5fr_0.9fr] lg:px-10">
      <section className="space-y-6 rounded-[32px] border border-border bg-white p-8 shadow-soft">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-semibold text-slate-900">Your Cart</h2>
            <p className="mt-1 text-sm text-slate-500">{cart.length} item{cart.length !== 1 ? 's' : ''}</p>
          </div>
        </div>

        {cart.length === 0 ? (
          <p className="rounded-3xl border border-dashed border-border bg-slate-50 p-8 text-center text-slate-600">
            Your cart is empty.
          </p>
        ) : (
          <div className="space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="flex flex-col gap-4 rounded-3xl border border-border bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <img src={item.image} alt={item.name} className="h-24 w-24 rounded-3xl object-cover" />
                  <div className="space-y-1">
                    <h3 className="text-lg font-semibold text-slate-900">{item.name}</h3>
                    <p className="text-sm text-slate-500">{item.category}</p>
                    <strong className="text-sm text-slate-900">{formatCurrency(item.price)}</strong>
                  </div>
                </div>
                <div className="flex items-center gap-2 rounded-3xl border border-border bg-white p-2">
                  <button type="button" className="inline-flex h-11 w-11 items-center justify-center rounded-2xl text-slate-600 transition hover:bg-slate-100" onClick={() => updateQty(item.id, item.quantity - 1)}>
                    <Minus size={16} />
                  </button>
                  <span className="min-w-[46px] text-center text-base font-semibold text-slate-900">{item.quantity}</span>
                  <button type="button" className="inline-flex h-11 w-11 items-center justify-center rounded-2xl text-slate-600 transition hover:bg-slate-100" onClick={() => updateQty(item.id, item.quantity + 1)}>
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <aside className="space-y-6 rounded-[32px] border border-border bg-white p-8 shadow-soft">
        <div className="space-y-3">
          <h2 className="text-3xl font-semibold text-slate-900">Checkout</h2>
          <p className="text-sm text-slate-500">Send your order directly to WhatsApp once you are ready.</p>
        </div>

        <label className="grid gap-2 text-sm text-slate-600">
          Delivery address
          <textarea
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            placeholder="Street, city, postcode"
            className="min-h-[120px] rounded-3xl border border-border bg-slate-50 p-4 text-sm text-slate-900 outline-none focus:border-accent focus:ring-2 focus:ring-amber-100"
          />
        </label>

        <label className="grid gap-2 text-sm text-slate-600">
          Payment method
          <select
            value={paymentMethod}
            onChange={(event) => setPaymentMethod(event.target.value)}
            className="rounded-3xl border border-border bg-slate-50 p-4 text-sm text-slate-900 outline-none focus:border-accent focus:ring-2 focus:ring-amber-100"
          >
            <option>Demo card</option>
            <option>Cash on delivery</option>
            <option>Stripe card</option>
          </select>
        </label>

        <div className="space-y-3 rounded-3xl border border-border bg-slate-50 p-5">
          <div className="flex items-center justify-between text-sm text-slate-600">
            <span>Subtotal</span>
            <strong className="text-slate-900">{formatCurrency(subtotal)}</strong>
          </div>
          <div className="flex items-center justify-between text-sm text-slate-600">
            <span>Delivery</span>
            <strong className="text-slate-900">{formatCurrency(shipping)}</strong>
          </div>
          <div className="flex items-center justify-between text-base font-semibold text-slate-900">
            <span>Total</span>
            <strong>{formatCurrency(subtotal + shipping)}</strong>
          </div>
        </div>

        <button
          type="button"
          className="flex w-full items-center justify-center gap-2 rounded-3xl bg-slate-900 px-6 py-4 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
          disabled={cart.length === 0}
          onClick={() => checkout({ address, paymentMethod, shippingFee: shipping })}
        >
          <MessageCircle size={18} />
          {user ? 'Place order on WhatsApp' : 'Sign in to checkout'}
        </button>

        <p className="text-sm leading-6 text-slate-500">Your cart is sent directly to the store owner on WhatsApp.</p>
      </aside>
    </main>
  );
}
