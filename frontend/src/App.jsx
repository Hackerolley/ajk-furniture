import { useEffect, useMemo, useState } from 'react';
import { api } from './lib/api';
import { buildWhatsAppOrderUrl } from './lib/whatsapp';
import ShopPage from './pages/ShopPage';
import WishlistPage from './pages/WishlistPage';
import CartPage from './pages/CartPage';
import OrdersPage from './pages/OrdersPage';
import AccountPage from './pages/AccountPage';
import AdminDashboard from './pages/AdminDashboard';
import ProductModal from './components/ProductModal';
import Topbar from './components/Topbar';
import Drawer from './components/Drawer';
import Toast from './components/Toast';

const VALID_PAGES = ['shop', 'wishlist', 'cart', 'orders', 'admin', 'account'];

function getStoredUser() {
  return JSON.parse(localStorage.getItem('ajk_user') || 'null');
}

function getInitialPage(storedUser) {
  const hashPage = window.location.hash.replace('#', '');
  if (!VALID_PAGES.includes(hashPage)) return 'shop';
  if (hashPage === 'admin' && storedUser?.role !== 'admin') return 'account';
  return hashPage;
}

export default function App() {
  const storedUser = getStoredUser();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('ajk_cart') || '[]'));
  const [wishlist, setWishlist] = useState(() => JSON.parse(localStorage.getItem('ajk_wishlist') || '[]'));
  const [user, setUser] = useState(storedUser);
  const [page, setPage] = useState(() => getInitialPage(storedUser));
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('featured');
  const [mobileNav, setMobileNav] = useState(false);
  const [toast, setToast] = useState('');

  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    loadCatalog();
  }, []);

  useEffect(() => {
    const handleHashChange = () => setPage(getInitialPage(getStoredUser()));
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    localStorage.setItem('ajk_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('ajk_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (page === 'admin') loadAdminData();
  }, [page, user]);

  async function loadCatalog() {
    const [productData, categoryData] = await Promise.all([api('/products'), api('/categories')]);
    setProducts(productData.products);
    setCategories(categoryData.categories);
  }

  async function loadAdminData() {
    if (!isAdmin) return;
    const [orderData, userData] = await Promise.all([api('/orders'), api('/users')]);
    setOrders(orderData.orders);
    setUsers(userData.users);
  }

  function notify(message) {
    setToast(message);
    window.setTimeout(() => setToast(''), 2200);
  }

  function navigatePage(nextPage) {
    window.location.hash = nextPage === 'shop' ? '' : nextPage;
    setPage(nextPage);
  }

  function addToCart(product, quantity = 1) {
    setCart((items) => {
      const existing = items.find((item) => item.id === product.id);
      if (existing) {
        return items.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...items, { ...product, quantity }];
    });
    notify(`${product.name} added to cart`);
  }

  function updateQty(id, quantity) {
    if (quantity < 1) {
      setCart((items) => items.filter((item) => item.id !== id));
      return;
    }
    setCart((items) => items.map((item) => (item.id === id ? { ...item, quantity } : item)));
  }

  function toggleWishlist(product) {
    setWishlist((items) =>
      items.some((item) => item.id === product.id)
        ? items.filter((item) => item.id !== product.id)
        : [...items, product]
    );
  }

  async function login(email, password) {
    const data = await api('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    localStorage.setItem('ajk_token', data.token);
    localStorage.setItem('ajk_user', JSON.stringify(data.user));
    setUser(data.user);
    setPage(data.user.role === 'admin' ? 'admin' : 'shop');
    window.location.hash = data.user.role === 'admin' ? 'admin' : '';
    notify(`Signed in as ${data.user.name}`);
  }

  async function register(payload) {
    const data = await api('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    localStorage.setItem('ajk_token', data.token);
    localStorage.setItem('ajk_user', JSON.stringify(data.user));
    setUser(data.user);
    notify('Account created');
  }

  function logout() {
    localStorage.removeItem('ajk_token');
    localStorage.removeItem('ajk_user');
    setUser(null);
    navigatePage('shop');
  }

  async function checkout(details) {
    if (!user) {
      navigatePage('account');
      notify('Sign in before checkout');
      return;
    }

    const orderItems = [...cart];
    const whatsappTab = window.open('', '_blank');

    try {
      const data = await api('/orders', {
        method: 'POST',
        body: JSON.stringify({ items: orderItems, ...details })
      });
      const whatsappUrl = buildWhatsAppOrderUrl(data.order, orderItems, details);
      if (whatsappTab) whatsappTab.location.href = whatsappUrl;
      else window.location.href = whatsappUrl;
      setCart([]);
      navigatePage('orders');
      notify(`Order ${data.order.orderNumber} sent to WhatsApp`);
    } catch (error) {
      if (whatsappTab) whatsappTab.close();
      notify(error.message);
    }
  }

  const filteredProducts = useMemo(() => {
    const list = products.filter((product) => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const haystack = `${product.name} ${product.category} ${product.description}`.toLowerCase();
      return matchesCategory && haystack.includes(query.toLowerCase());
    });

    return [...list].sort((a, b) => {
      if (sort === 'price-low') return a.price - b.price;
      if (sort === 'price-high') return b.price - a.price;
      if (sort === 'rating') return b.rating - a.rating;
      return Number(b.featured) - Number(a.featured);
    });
  }, [products, selectedCategory, query, sort]);

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const navItems = [
    ['shop', 'Shop'],
    ['wishlist', 'Wishlist'],
    ['cart', `Cart ${cart.length ? `(${cart.length})` : ''}`],
    ['orders', 'Orders'],
    ...(isAdmin ? [['admin', 'Admin']] : []),
    ['account', user ? user.name.split(' ')[0] : 'Login']
  ];

  return (
    <div className="min-h-screen bg-surface text-slate-900">
      <Topbar
        page={page}
        navItems={navItems}
        cartTotal={cartTotal}
        onNavigate={navigatePage}
        onOpenMobileNav={() => setMobileNav(true)}
      />

      <Drawer
        open={mobileNav}
        page={page}
        navItems={navItems}
        onNavigate={(id) => {
          navigatePage(id);
          setMobileNav(false);
        }}
        onClose={() => setMobileNav(false)}
      />

      <div className="pt-6">
        {page === 'shop' && (
          <ShopPage
            products={filteredProducts}
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            query={query}
            setQuery={setQuery}
            sort={sort}
            setSort={setSort}
            onSelect={setSelectedProduct}
            addToCart={addToCart}
            toggleWishlist={toggleWishlist}
            wishlist={wishlist}
          />
        )}

        {page === 'wishlist' && (
          <WishlistPage
            wishlist={wishlist}
            onSelect={setSelectedProduct}
            addToCart={addToCart}
            toggleWishlist={toggleWishlist}
          />
        )}

        {page === 'cart' && <CartPage cart={cart} updateQty={updateQty} checkout={checkout} user={user} />}

        {page === 'orders' && <OrdersPage user={user} />}

        {page === 'account' && <AccountPage user={user} login={login} register={register} logout={logout} />}

        {page === 'admin' && (
          <AdminDashboard user={user} products={products} categories={categories} orders={orders} users={users} reload={async () => {
            await loadCatalog();
            await loadAdminData();
          }} />
        )}
      </div>

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          addToCart={addToCart}
          toggleWishlist={toggleWishlist}
          isSaved={wishlist.some((item) => item.id === selectedProduct.id)}
        />
      )}

      <Toast message={toast} />
    </div>
  );
}
