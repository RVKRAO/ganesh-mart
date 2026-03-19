// ── INDIAN GROCERY PRODUCTS ──
const PRODUCTS = [
  // Rice & Grains
  { id: 1,  name: 'Basmati Rice (Extra Long)', category: 'rice-grains', emoji: '🍚', price: 8.99,  oldPrice: 10.99, weight: '5 kg bag',    badge: 'sale' },
  { id: 2,  name: 'Toor Dal (Pigeon Peas)',    category: 'dal-lentils', emoji: '🟡', price: 4.49,  weight: '1 kg',         badge: null },
  { id: 3,  name: 'Chana Dal',                 category: 'dal-lentils', emoji: '🟠', price: 3.99,  weight: '1 kg',         badge: null },
  { id: 4,  name: 'Masoor Dal (Red Lentils)',  category: 'dal-lentils', emoji: '🔴', price: 3.49,  weight: '1 kg',         badge: 'hot' },
  { id: 5,  name: 'Moong Dal (Split)',         category: 'dal-lentils', emoji: '🟢', price: 4.29,  weight: '1 kg',         badge: null },
  { id: 6,  name: 'Urad Dal (Black Gram)',     category: 'dal-lentils', emoji: '⚫', price: 4.99,  weight: '1 kg',         badge: null },
  // Spices
  { id: 7,  name: 'Garam Masala',              category: 'spices',      emoji: '🌶', price: 3.29,  weight: '200g',         badge: 'hot' },
  { id: 8,  name: 'Turmeric Powder',           category: 'spices',      emoji: '🟡', price: 2.49,  weight: '200g',         badge: null },
  { id: 9,  name: 'Cumin Seeds (Jeera)',       category: 'spices',      emoji: '🌿', price: 2.99,  weight: '200g',         badge: 'organic', organic: true },
  { id: 10, name: 'Coriander Powder',          category: 'spices',      emoji: '🌿', price: 2.29,  weight: '200g',         badge: null },
  { id: 11, name: 'Red Chilli Powder',         category: 'spices',      emoji: '🌶', price: 2.79,  weight: '200g',         badge: 'hot' },
  { id: 12, name: 'Mustard Seeds (Rai)',       category: 'spices',      emoji: '🟤', price: 1.99,  weight: '200g',         badge: null },
  { id: 13, name: 'Cardamom (Elaichi)',        category: 'spices',      emoji: '💚', price: 5.99,  weight: '50g',          badge: 'organic', organic: true },
  { id: 14, name: 'Asafoetida (Hing)',         category: 'spices',      emoji: '🟤', price: 3.49,  weight: '100g',         badge: null },
  // Flours
  { id: 15, name: 'Atta (Whole Wheat Flour)',  category: 'flour',       emoji: '🌾', price: 6.99,  oldPrice: 8.49, weight: '5 kg bag',    badge: 'sale' },
  { id: 16, name: 'Besan (Chickpea Flour)',    category: 'flour',       emoji: '🟡', price: 3.79,  weight: '1 kg',         badge: null },
  { id: 17, name: 'Rice Flour',                category: 'flour',       emoji: '⬜', price: 2.99,  weight: '1 kg',         badge: null },
  { id: 18, name: 'Maida (All Purpose Flour)', category: 'flour',       emoji: '⬜', price: 2.49,  weight: '1 kg',         badge: null },
  // Vegetables
  { id: 19, name: 'Bitter Gourd (Karela)',     category: 'vegetables',  emoji: '🥒', price: 2.99,  weight: '500g',         badge: null },
  { id: 20, name: 'Drumstick (Moringa)',       category: 'vegetables',  emoji: '🌿', price: 3.49,  weight: '250g',         badge: 'organic', organic: true },
  { id: 21, name: 'Raw Banana (Kachcha Kela)', category: 'vegetables',  emoji: '🍌', price: 1.99,  weight: '4 pcs',        badge: null },
  { id: 22, name: 'Taro Root (Arbi)',          category: 'vegetables',  emoji: '🥔', price: 2.49,  weight: '500g',         badge: null },
  { id: 23, name: 'Fresh Curry Leaves',        category: 'vegetables',  emoji: '🌿', price: 1.49,  weight: '50g bunch',    badge: 'hot' },
  { id: 24, name: 'Green Chillies',            category: 'vegetables',  emoji: '🌶', price: 1.29,  weight: '200g',         badge: null },
  { id: 25, name: 'Methi (Fenugreek Leaves)',  category: 'vegetables',  emoji: '🥬', price: 1.79,  weight: '200g bunch',   badge: 'organic', organic: true },
  { id: 26, name: 'Okra (Bhindi / Ladies Finger)', category: 'vegetables', emoji: '🌿', price: 2.29, weight: '500g',      badge: null },
  // Dairy & Paneer
  { id: 27, name: 'Paneer (Fresh Cottage Cheese)', category: 'dairy',  emoji: '🧀', price: 5.99,  oldPrice: 6.99, weight: '400g block',   badge: 'sale' },
  { id: 28, name: 'Dahi (Plain Yogurt)',       category: 'dairy',       emoji: '🥛', price: 3.49,  weight: '500g tub',     badge: null },
  { id: 29, name: 'Ghee (Clarified Butter)',   category: 'dairy',       emoji: '🫙', price: 9.99,  weight: '500ml jar',    badge: 'organic', organic: true },
  { id: 30, name: 'Lassi (Mango)',             category: 'dairy',       emoji: '🥭', price: 2.99,  weight: '500ml bottle', badge: 'hot' },
  // Snacks & Ready-made
  { id: 31, name: 'Papad (Urad)',              category: 'snacks',      emoji: '🫓', price: 2.49,  weight: '200g pack',    badge: null },
  { id: 32, name: 'Chakli (Rice Murukku)',     category: 'snacks',      emoji: '🌀', price: 3.99,  weight: '300g box',     badge: 'hot' },
  { id: 33, name: 'Mixture (Bombay Mix)',      category: 'snacks',      emoji: '🍿', price: 3.49,  weight: '400g bag',     badge: null },
  { id: 34, name: 'Haldiram Namkeen',          category: 'snacks',      emoji: '🍿', price: 4.49,  oldPrice: 5.49, weight: '400g',         badge: 'sale' },
  // Sweets
  { id: 35, name: 'Gulab Jamun Mix',           category: 'sweets',      emoji: '🟤', price: 3.29,  weight: '200g box',     badge: null },
  { id: 36, name: 'Khoya (Mawa)',              category: 'sweets',      emoji: '🟡', price: 6.49,  weight: '400g',         badge: null },
  { id: 37, name: 'Jaggery (Gud)',             category: 'sweets',      emoji: '🍯', price: 3.99,  weight: '500g block',   badge: 'organic', organic: true },
  // Beverages
  { id: 38, name: 'Masala Chai Mix',           category: 'beverages',   emoji: '🍵', price: 4.99,  weight: '250g tin',     badge: 'hot' },
  { id: 39, name: 'Rooh Afza Sharbat',         category: 'beverages',   emoji: '🌹', price: 5.49,  weight: '750ml bottle', badge: null },
  { id: 40, name: 'Coconut Water',             category: 'beverages',   emoji: '🥥', price: 2.99,  weight: '1L carton',    badge: null },
];

const CATEGORIES = [
  { id: 'all',        name: 'All Items',      icon: '🛒' },
  { id: 'rice-grains',name: 'Rice & Grains',  icon: '🍚' },
  { id: 'dal-lentils',name: 'Dal & Lentils',  icon: '🫘' },
  { id: 'spices',     name: 'Spices',         icon: '🌶' },
  { id: 'flour',      name: 'Flour',          icon: '🌾' },
  { id: 'vegetables', name: 'Vegetables',     icon: '🥬' },
  { id: 'dairy',      name: 'Dairy & Paneer', icon: '🧀' },
  { id: 'snacks',     name: 'Snacks',         icon: '🍿' },
  { id: 'sweets',     name: 'Sweets',         icon: '🍮' },
  { id: 'beverages',  name: 'Beverages',      icon: '🍵' },
];

// ── CART ──
let cart = JSON.parse(localStorage.getItem('ganesh_mart_cart') || '[]');

function saveCart() {
  localStorage.setItem('ganesh_mart_cart', JSON.stringify(cart));
  updateCartUI();
}

function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(i => i.id === productId);
  if (existing) existing.qty += 1;
  else cart.push({ ...product, qty: 1 });
  saveCart();
  showToast('✅ ' + product.name + ' added to cart');
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  saveCart();
}

function updateQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(productId);
  else saveCart();
}

function getCartTotal() { return cart.reduce((sum, i) => sum + i.price * i.qty, 0); }
function getCartCount()  { return cart.reduce((sum, i) => sum + i.qty, 0); }

function updateCartUI() {
  document.querySelectorAll('.cart-count').forEach(el => el.textContent = getCartCount());
  const drawer = document.getElementById('cartItems');
  if (!drawer) return;
  if (cart.length === 0) {
    drawer.innerHTML = `<div class="cart-empty"><span class="icon">🛒</span><p>Your cart is empty</p><p style="font-size:0.85rem;margin-top:0.5rem">Add some fresh Indian groceries!</p></div>`;
  } else {
    drawer.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-img">${item.emoji}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">₹${(item.price * item.qty).toFixed(2)}</div>
          <div class="qty-control">
            <button class="qty-btn" onclick="updateQty(${item.id},-1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="updateQty(${item.id},1)">+</button>
          </div>
        </div>
        <button class="btn-remove" onclick="removeFromCart(${item.id})">🗑</button>
      </div>`).join('');
  }
  const totalEl = document.getElementById('cartTotal');
  if (totalEl) totalEl.textContent = '₹' + getCartTotal().toFixed(2);
}

function showToast(msg) {
  let toast = document.getElementById('toast');
  if (!toast) { toast = document.createElement('div'); toast.id = 'toast'; toast.className = 'toast'; document.body.appendChild(toast); }
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

function openCart()  { document.getElementById('cartDrawer')?.classList.add('open'); document.getElementById('cartOverlay')?.classList.add('open'); updateCartUI(); }
function closeCart() { document.getElementById('cartDrawer')?.classList.remove('open'); document.getElementById('cartOverlay')?.classList.remove('open'); }

function openSearch()  { document.getElementById('searchOverlay')?.classList.add('open'); setTimeout(() => document.getElementById('searchInput')?.focus(), 100); }
function closeSearch() { document.getElementById('searchOverlay')?.classList.remove('open'); }

function handleSearch(query) {
  const container = document.getElementById('searchResults');
  if (!container) return;
  if (!query.trim()) { container.innerHTML = ''; return; }
  const results = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.category.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 8);
  if (results.length === 0) {
    container.innerHTML = `<div style="padding:1rem;color:var(--gray);text-align:center">No products found</div>`;
    return;
  }
  container.innerHTML = results.map(p => `
    <div class="search-result-item" onclick="addToCart(${p.id}); closeSearch();">
      <div class="search-result-icon">${p.emoji}</div>
      <div>
        <div class="search-result-name">${p.name}</div>
        <div class="search-result-price">₹${p.price.toFixed(2)}</div>
      </div>
      <button class="btn-add" style="pointer-events:none;margin-left:auto">+ Add</button>
    </div>`).join('');
}

function productCardHTML(product) {
  const badgeHTML = product.badge
    ? `<span class="product-badge ${product.organic ? 'organic' : product.badge === 'hot' ? 'hot' : ''}">${product.badge === 'organic' ? '🌿 Organic' : product.badge === 'sale' ? '🔖 Sale' : '🔥 Hot'}</span>`
    : '';
  const oldPriceHTML = product.oldPrice ? `<span class="old-price">₹${product.oldPrice.toFixed(2)}</span>` : '';
  return `
    <div class="product-card" id="card-${product.id}">
      <div class="product-img">${product.emoji}${badgeHTML}</div>
      <div class="product-body">
        <div class="product-category">${product.category.replace('-',' ')}</div>
        <div class="product-name">${product.name}</div>
        <div class="product-weight">${product.weight}</div>
        <div class="product-footer">
          <div class="product-price">₹${product.price.toFixed(2)} ${oldPriceHTML}</div>
          <button class="btn-add" onclick="addToCart(${product.id}); this.textContent='Added!'; this.classList.add('added'); setTimeout(()=>{this.textContent='+ Add'; this.classList.remove('added')},1200)">+ Add</button>
        </div>
      </div>
    </div>`;
}

document.addEventListener('DOMContentLoaded', () => {
  updateCartUI();
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); openSearch(); }
    if (e.key === 'Escape') { closeCart(); closeSearch(); }
  });
});
