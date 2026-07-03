import { useState } from 'react';
import { Heart, Minus, Plus, X } from 'lucide-react';
import { formatCurrency } from '../utils/format';

export default function ProductModal({ product, onClose, addToCart, toggleWishlist, isSaved }) {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="relative mx-auto w-full max-w-5xl overflow-hidden rounded-[32px] bg-white shadow-2xl">
        <button
          type="button"
          className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200"
          onClick={onClose}
          aria-label="Close product details"
        >
          <X size={20} />
        </button>

        <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr]">
          <img src={product.image} alt={product.name} className="h-full w-full object-cover" />

          <div className="space-y-6 p-8">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.28em] text-amber-600">{product.category}</p>
              <h2 className="text-4xl font-semibold text-slate-900">{product.name}</h2>
              <p className="text-sm leading-7 text-slate-600">{product.description}</p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-3xl border border-border bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Material</p>
                <p className="mt-2 text-sm font-semibold text-slate-900">{product.material}</p>
              </div>
              <div className="rounded-3xl border border-border bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Colour</p>
                <p className="mt-2 text-sm font-semibold text-slate-900">{product.color}</p>
              </div>
              <div className="rounded-3xl border border-border bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Dimensions</p>
                <p className="mt-2 text-sm font-semibold text-slate-900">{product.dimensions}</p>
              </div>
              <div className="rounded-3xl border border-border bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Stock</p>
                <p className="mt-2 text-sm font-semibold text-slate-900">{product.stock} available</p>
              </div>
            </div>

            <div className="flex flex-col gap-4 rounded-3xl border border-border bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Price</p>
                <strong className="text-3xl text-slate-900">{formatCurrency(product.price)}</strong>
              </div>
              <div className="inline-flex items-center gap-2 rounded-2xl border border-border bg-white p-2">
                <button
                  type="button"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-2xl text-slate-600 transition hover:bg-slate-100"
                  onClick={() => setQuantity((qty) => Math.max(1, qty - 1))}
                >
                  <Minus size={16} />
                </button>
                <span className="min-w-[48px] text-center text-lg font-semibold text-slate-900">{quantity}</span>
                <button
                  type="button"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-2xl text-slate-600 transition hover:bg-slate-100"
                  onClick={() => setQuantity((qty) => qty + 1)}
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                className="flex-1 rounded-3xl bg-slate-900 px-6 py-4 text-sm font-semibold text-white transition hover:bg-slate-800"
                onClick={() => {
                  addToCart(product, quantity);
                  onClose();
                }}
              >
                Add to cart
              </button>
              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 rounded-3xl border border-border bg-white px-6 py-4 text-sm font-semibold text-slate-900 transition hover:border-accent hover:text-accent"
                onClick={() => toggleWishlist(product)}
              >
                <Heart size={18} fill={isSaved ? 'currentColor' : 'none'} />
                {isSaved ? 'Saved' : 'Save to wishlist'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
