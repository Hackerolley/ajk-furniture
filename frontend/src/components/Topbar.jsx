import { Menu, ShoppingCart } from 'lucide-react';

export default function Topbar({ page, navItems, cartTotal, onNavigate, onOpenMobileNav }) {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1220px] items-center justify-between gap-4 px-6 py-4 sm:px-10">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-border bg-white text-slate-700 md:hidden"
            onClick={onOpenMobileNav}
            aria-label="Open navigation"
          >
            <Menu size={20} />
          </button>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-3xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            onClick={() => onNavigate('shop')}
          >
            <span className="rounded-full bg-amber-500 px-2 py-1 text-[10px] uppercase tracking-[0.35em] text-slate-950">AJK</span>
            FURNITURE
          </button>
        </div>

        <nav className="hidden items-center gap-2 md:flex">
          {navItems.map(([id, label]) => (
            <button
              type="button"
              key={id}
              className={`rounded-3xl px-4 py-3 text-sm font-semibold transition ${page === id ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'}`}
              onClick={() => onNavigate(id)}
            >
              {label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-3xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          onClick={() => onNavigate('cart')}
        >
          <ShoppingCart size={16} />
          {cartTotal ? new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(cartTotal) : '0.00'}
        </button>
      </div>
    </header>
  );
}
