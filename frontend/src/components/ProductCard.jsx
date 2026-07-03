import { Heart, Star } from 'lucide-react';
import { formatCurrency } from '../utils/format';

export default function ProductCard({ product, onSelect, addToCart, toggleWishlist, saved }) {
  return (
    <article className="bg-card border border-border shadow-soft rounded-[28px] overflow-hidden transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl">
      <button
        type="button"
        className="group relative block w-full overflow-hidden"
        onClick={() => onSelect(product)}
      >
        <img
          src={product.image}
          alt={product.name}
          className="h-64 w-full object-cover transition duration-300 group-hover:scale-105"
        />
        {product.discount > 0 && (
          <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white shadow-lg">
            {product.discount}% off
          </span>
        )}
      </button>

      <div className="p-5 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">{product.category}</p>
            <h3 className="mt-2 text-lg font-semibold text-slate-900">{product.name}</h3>
          </div>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-border bg-white text-slate-700 transition hover:border-accent hover:text-accent"
            onClick={() => toggleWishlist(product)}
            aria-label="Toggle wishlist"
          >
            <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
          </button>
        </div>

        <p className="text-sm leading-6 text-slate-600">{product.material} · {product.color}</p>
        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 text-sm text-amber-600">
            <Star size={16} />
            <span>{product.rating}</span>
            <span className="text-slate-400">({product.reviews})</span>
          </div>
          <strong className="text-lg text-slate-900">{formatCurrency(product.price)}</strong>
        </div>

        <button
          type="button"
          className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          onClick={() => addToCart(product)}
        >
          Add to cart
        </button>
      </div>
    </article>
  );
}
