import ProductCard from './ProductCard';

export default function ProductGrid({ title, products, onSelect, addToCart, toggleWishlist, wishlist }) {
  return (
    <main className="mx-auto max-w-[1220px] px-6 py-10">
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900">{title}</h2>
          <p className="mt-1 text-sm text-slate-500">{products.length} items available</p>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onSelect={onSelect}
            addToCart={addToCart}
            toggleWishlist={toggleWishlist}
            saved={wishlist.some((item) => item.id === product.id)}
          />
        ))}
      </div>
    </main>
  );
}
