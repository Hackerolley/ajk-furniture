import ProductGrid from '../components/ProductGrid';

export default function WishlistPage({ wishlist, onSelect, addToCart, toggleWishlist }) {
  return (
    <ProductGrid
      title="Saved Pieces"
      products={wishlist}
      onSelect={onSelect}
      addToCart={addToCart}
      toggleWishlist={toggleWishlist}
      wishlist={wishlist}
    />
  );
}
