import {
  Armchair,
  BedDouble,
  Boxes,
  Package,
  Search,
  SlidersHorizontal,
  Sofa,
  Table2
} from 'lucide-react';
import ProductGrid from '../components/ProductGrid';

const CATEGORY_ICONS = {
  Sofas: Sofa,
  Beds: BedDouble,
  Tables: Table2,
  Chairs: Armchair
};

export default function ShopPage({
  products,
  categories,
  selectedCategory,
  setSelectedCategory,
  query,
  setQuery,
  sort,
  setSort,
  onSelect,
  addToCart,
  toggleWishlist,
  wishlist
}) {
  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_var(--tw-gradient-stops))] from-slate-900 via-slate-900/95 to-slate-950 px-6 py-20 text-white sm:px-10 lg:px-16">
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="relative mx-auto max-w-6xl space-y-8">
          <span className="inline-flex rounded-full bg-amber-400/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-amber-100">Real furniture for lived-in homes</span>
          <div className="max-w-2xl space-y-6">
            <h1 className="text-5xl font-semibold leading-tight tracking-tight sm:text-6xl">AJK FURNITURE</h1>
            <p className="max-w-xl text-base leading-7 text-slate-100/85">
              Shop sofas, beds, dining sets, storage, office furniture, outdoor pieces, lighting, and decor with practical delivery and order tracking.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                className="rounded-3xl bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
                onClick={() => setSelectedCategory('Sofas')}
              >
                Shop Sofas
              </button>
              <button
                type="button"
                className="rounded-3xl border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
                onClick={() => setSelectedCategory('Beds')}
              >
                Bedroom Range
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="overflow-x-auto bg-slate-50 px-6 py-6 sm:px-10 lg:px-16">
        <div className="flex gap-3 min-w-max">
          <button
            type="button"
            className={`inline-flex items-center gap-2 rounded-3xl border px-4 py-3 text-sm font-semibold transition ${selectedCategory === 'all' ? 'border-accent bg-accent text-white' : 'border-border bg-white text-slate-700 hover:border-slate-400'}`}
            onClick={() => setSelectedCategory('all')}
          >
            <Boxes size={18} />
            All
          </button>
          {categories.map((category) => {
            const Icon = CATEGORY_ICONS[category.name] || Package;
            return (
              <button
                key={category.id}
                type="button"
                className={`inline-flex items-center gap-2 rounded-3xl border px-4 py-3 text-sm font-semibold transition ${selectedCategory === category.name ? 'border-accent bg-accent text-white' : 'border-border bg-white text-slate-700 hover:border-slate-400'}`}
                onClick={() => setSelectedCategory(category.name)}
              >
                <Icon size={18} />
                {category.name}
              </button>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-[1220px] px-6 sm:px-10 lg:px-16">
        <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="rounded-3xl border border-border bg-white p-4 shadow-soft">
            <label className="flex items-center gap-3 rounded-3xl border border-border bg-slate-50 px-4 py-3 text-sm text-slate-600">
              <Search size={18} className="text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search furniture"
                className="w-full bg-transparent text-sm text-slate-900 outline-none"
              />
            </label>
          </div>
          <div className="rounded-3xl border border-border bg-white p-4 shadow-soft">
            <label className="flex items-center gap-3 text-sm text-slate-600">
              <SlidersHorizontal size={18} className="text-slate-400" />
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="w-full bg-transparent text-sm text-slate-900 outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
                <option value="rating">Top rated</option>
              </select>
            </label>
          </div>
        </div>
      </section>

      <ProductGrid
        title="Furniture Collection"
        products={products}
        onSelect={onSelect}
        addToCart={addToCart}
        toggleWishlist={toggleWishlist}
        wishlist={wishlist}
      />
    </div>
  );
}
