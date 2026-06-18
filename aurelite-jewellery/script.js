// ================================================================
// DATA
// ================================================================
const productsData = [{
  id: 1,
  name: 'Golden Sun Drop Earrings',
  category: 'Earrings',
  price: 1899,
  originalPrice: 2499,
  description: 'Elegant drop earrings with a warm golden hue. Lightweight and perfect for daily wear.',
  images: ['https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?w=400&h=400&fit=crop'],
  badge: 'Best Seller',
  rating: 4.8,
  reviews: 124,
  inStock: true,
  occasion: 'Daily Wear',
  gender: 'Women',
  metal: 'Gold'
}, {
  id: 2,
  name: 'Diamond Halo Necklace',
  category: 'Necklaces',
  price: 3499,
  originalPrice: 4599,
  description: 'A stunning halo necklace with brilliant cut stones. Makes any outfit feel luxurious.',
  images: ['https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop'],
  badge: 'New',
  rating: 4.9,
  reviews: 89,
  inStock: true,
  occasion: 'Wedding',
  gender: 'Women',
  metal: 'Diamond'
}, {
  id: 3,
  name: 'Rose Gold Stackable Rings',
  category: 'Rings',
  price: 1299,
  originalPrice: null,
  description: 'Set of 3 stackable rings in rose gold. Mix and match to create your own look.',
  images: ['https://images.unsplash.com/photo-1602751584554-8ba73fad4251?w=400&h=400&fit=crop'],
  badge: 'Trending',
  rating: 4.7,
  reviews: 203,
  inStock: true,
  occasion: 'Daily Wear',
  gender: 'Unisex',
  metal: 'Rose Gold'
}, {
  id: 4,
  name: 'Pearl Charm Hand Chain',
  category: 'Hand Chains',
  price: 1599,
  originalPrice: 1999,
  description: 'Delicate hand chain with freshwater pearl charm. Bohemian elegance for your wrist.',
  images: ['https://images.unsplash.com/photo-1617038220319-276d3cfabef2?w=400&h=400&fit=crop'],
  badge: 'Sale',
  rating: 4.6,
  reviews: 67,
  inStock: true,
  occasion: 'Festive',
  gender: 'Women',
  metal: 'Pearl'
}, {
  id: 5,
  name: 'Twisted Gold Bracelet',
  category: 'Bracelets',
  price: 2199,
  originalPrice: null,
  description: 'A twisted gold bracelet with a subtle shine. Comfortable and secure clasp.',
  images: ['https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop'],
  badge: 'Best Seller',
  rating: 4.8,
  reviews: 156,
  inStock: true,
  occasion: 'Daily Wear',
  gender: 'Unisex',
  metal: 'Gold'
}, {
  id: 6,
  name: 'Anklet with Mini Charms',
  category: 'Anklets',
  price: 999,
  originalPrice: 1399,
  description: 'Playful anklet with tiny gold charms. Perfect for summer and beach days.',
  images: ['https://images.unsplash.com/photo-1598560917505-4a0817a6daa9?w=400&h=400&fit=crop'],
  badge: 'New',
  rating: 4.5,
  reviews: 92,
  inStock: true,
  occasion: 'Party',
  gender: 'Women',
  metal: 'Gold'
}, {
  id: 7,
  name: 'Sapphire Teardrop Earrings',
  category: 'Earrings',
  price: 2799,
  originalPrice: 3599,
  description: 'Teardrop earrings with deep blue sapphire accents. Elegant and sophisticated.',
  images: ['https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?w=400&h=400&fit=crop'],
  badge: 'Limited',
  rating: 4.9,
  reviews: 45,
  inStock: true,
  occasion: 'Wedding',
  gender: 'Women',
  metal: 'Gemstone'
}, {
  id: 8,
  name: 'Layered Gold Necklace',
  category: 'Necklaces',
  price: 3999,
  originalPrice: null,
  description: 'A layered necklace with mixed chain styles. Statement piece for special occasions.',
  images: ['https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop'],
  badge: 'Premium',
  rating: 4.7,
  reviews: 78,
  inStock: true,
  occasion: 'Gifting',
  gender: 'Women',
  metal: 'Gold'
}];

const reviewsData = [
  { name: 'Ananya R.', text: 'Absolutely love the quality! The earrings are stunning and haven\'t tarnished at all.',
    rating: 5, date: '2 weeks ago' },
  { name: 'Priya M.', text: 'The necklace is even more beautiful in person. Perfect for my wedding!', rating: 5,
    date: '1 month ago' },
  { name: 'Sneha K.', text: 'Great customer service and the products are amazing. Will buy again.', rating: 4,
    date: '3 weeks ago' }
];

const collectionsData = [
  { name: 'Stunning', desc: 'Everyday elegance', icon: '✨', label: 'New' },
  { name: 'Everyday', desc: 'Diamond Edit', icon: '💎', label: 'Trending' },
  { name: 'Diamond Edit', desc: 'Luxury collection', icon: '💍', label: 'Premium' },
  { name: 'Sub50k', desc: 'Affordable luxury', icon: '💰', label: 'Sale' },
];

// ================================================================
// STATE
// ================================================================
let cart = JSON.parse(localStorage.getItem('aurelite_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('aurelite_wishlist')) || [];
let currentUser = JSON.parse(localStorage.getItem('aurelite_user')) || null;
let products = [...productsData];
let adminLoggedIn = false;
let uploadedImages = [];

// ================================================================
// DOM REFS
// ================================================================
const $ = sel => document.querySelector(sel);
const $$ = sel => document.querySelectorAll(sel);

// ================================================================
// UTILITY
// ================================================================
function renderStars(rating) {
  let html = '';
  for (let i = 0; i < 5; i++) {
    html += i < Math.floor(rating) ? '★' : (i < rating ? '★' : '<span>★</span>');
  }
  return html;
}

function formatPrice(amount) {
  return '₹' + amount.toLocaleString('en-IN');
}

function showToast(msg, type = 'success') {
  const toast = $('#toast');
  toast.textContent = msg;
  toast.className = 'toast show ' + type;
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 3000);
}

function updateCartCount() {
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  $('#cartCount').textContent = total;
  localStorage.setItem('aurelite_cart', JSON.stringify(cart));
  renderCartSidebar();
}

function getProduct(id) {
  return products.find(p => p.id === id);
}

// ================================================================
// RENDER CATEGORIES (real-time counts)
// ================================================================
function renderCategories() {
  const grid = $('#categoriesGrid');
  const categoryList = [
    { name: 'Earrings', icon: 'fas fa-gem' },
    { name: 'Necklaces', icon: 'fas fa-crown' },
    { name: 'Rings', icon: 'fas fa-ring' },
    { name: 'Bracelets', icon: 'fas fa-bracelet' },
    { name: 'Pendants', icon: 'fas fa-star' },
    { name: 'Anklets', icon: 'fas fa-football' },
    { name: 'Hand Chains', icon: 'fas fa-hand-sparkles' },
    { name: 'Daily Wear', icon: 'fas fa-sun' },
  ];
  const counts = {};
  categoryList.forEach(c => { counts[c.name] = 0; });
  products.forEach(p => {
    if (counts.hasOwnProperty(p.category)) {
      counts[p.category]++;
    }
    if (p.occasion === 'Daily Wear' && counts['Daily Wear'] !== undefined) {
      counts['Daily Wear']++;
    }
  });
  grid.innerHTML = categoryList.map(c => `
    <div class="category-card" data-category="${c.name}">
      <div class="icon"><i class="${c.icon}"></i></div>
      <div class="name">${c.name}</div>
      <div class="count">${counts[c.name] || 0} Products</div>
    </div>
  `).join('');
  grid.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
      const cat = card.dataset.category;
      showPage('shop');
      $('#filterCategory').value = cat;
      applyShopFilters();
    });
  });
}

// ================================================================
// RENDER COLLECTIONS
// ================================================================
function renderCollections() {
  const grid = $('#collectionsGrid');
  grid.innerHTML = collectionsData.map(c => `
    <div class="collection-card">
      <div class="img-wrap">
        <span>${c.icon}</span>
        <span class="label">${c.label}</span>
      </div>
      <div class="info">
        <h4>${c.name}</h4>
        <p>${c.desc}</p>
      </div>
    </div>
  `).join('');
}

// ================================================================
// RENDER PRODUCT CARDS
// ================================================================
function renderProductCards(containerId, productList, limit = null) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const items = limit ? productList.slice(0, limit) : productList;
  if (items.length === 0) {
    container.innerHTML =
      '<p style="text-align:center;color:var(--gray);padding:40px 0;">No products found.</p>';
    return;
  }
  container.innerHTML = items.map(p => `
    <div class="product-card" data-id="${p.id}">
      <div class="img-wrap">
        <img src="${p.images[0] || 'https://via.placeholder.com/400'}" alt="${p.name}" loading="lazy" />
        ${p.badge ? `<span class="badge ${p.badge === 'Sale' ? 'sale' : ''} ${p.badge === 'Premium' || p.badge === 'Best Seller' ? 'gold' : ''}">${p.badge}</span>` : ''}
        <button class="wishlist-btn" data-id="${p.id}" title="Add to wishlist">
          <i class="${wishlist.includes(p.id) ? 'fas' : 'far'} fa-heart"></i>
        </button>
      </div>
      <div class="info">
        <div class="category">${p.category}</div>
        <div class="name">${p.name}</div>
        <div class="price">
          ${formatPrice(p.price)}
          ${p.originalPrice ? `<span class="original">${formatPrice(p.originalPrice)}</span>` : ''}
          ${p.originalPrice ? `<span class="discount">${Math.round((1 - p.price / p.originalPrice) * 100)}% OFF</span>` : ''}
        </div>
        <div class="stars">${renderStars(p.rating)} <span>(${p.reviews})</span></div>
      </div>
      <button class="add-cart" data-id="${p.id}">Add to Cart</button>
    </div>
  `).join('');

  container.querySelectorAll('.add-cart').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      addToCart(id);
    });
  });
  container.querySelectorAll('.wishlist-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      toggleWishlist(id);
    });
  });
  container.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = parseInt(card.dataset.id);
      showProductDetail(id);
    });
  });
}

// ================================================================
// CART
// ================================================================
function addToCart(id) {
  const product = getProduct(id);
  if (!product) return;
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, image: product.images[0], qty: 1 });
  }
  updateCartCount();
  showToast(`${product.name} added to cart!`);
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCartCount();
  renderCartSidebar();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(id);
    return;
  }
  updateCartCount();
  renderCartSidebar();
}

function renderCartSidebar() {
  const container = $('#cartItems');
  if (cart.length === 0) {
    container.innerHTML = '<p style="text-align:center;color:var(--gray);padding:40px 0;">Your cart is empty.</p>';
    $('#cartTotal').textContent = '₹0';
    return;
  }
  let html = '';
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
    html += `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="info">
          <div class="name">${item.name}</div>
          <div class="price">${formatPrice(item.price)}</div>
          <div class="qty">
            <button onclick="changeQty(${item.id}, -1)">−</button>
            <span>${item.qty}</span>
            <button onclick="changeQty(${item.id}, 1)">+</button>
          </div>
        </div>
        <div class="remove" onclick="removeFromCart(${item.id})"><i class="fas fa-trash"></i></div>
      </div>
    `;
  });
  container.innerHTML = html;
  $('#cartTotal').textContent = formatPrice(total);
}

// ================================================================
// WISHLIST
// ================================================================
function toggleWishlist(id) {
  const idx = wishlist.indexOf(id);
  if (idx > -1) {
    wishlist.splice(idx, 1);
    showToast('Removed from wishlist');
  } else {
    wishlist.push(id);
    showToast('Added to wishlist ❤️');
  }
  localStorage.setItem('aurelite_wishlist', JSON.stringify(wishlist));
  renderAllProductGrids();
  renderWishlistPage();
}

// ================================================================
// PAGE NAVIGATION
// ================================================================
function showPage(pageId) {
  $$('.page').forEach(p => p.classList.remove('active'));
  const page = document.getElementById('page-' + pageId);
  if (page) page.classList.add('active');
  $$('.nav-links a, .mobile-nav a, .top-nav-bar .nav-categories a').forEach(a => {
    a.classList.toggle('active', a.dataset.page === pageId);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (pageId === 'shop') applyShopFilters();
  if (pageId === 'wishlist') renderWishlistPage();
  if (pageId === 'admin') {
    if (!adminLoggedIn) {
      $('#adminLoginPanel').style.display = 'block';
      $('#adminDashboard').style.display = 'none';
    } else {
      $('#adminLoginPanel').style.display = 'none';
      $('#adminDashboard').style.display = 'block';
      renderAdminPanel();
    }
  }
}

document.querySelectorAll('[data-page]').forEach(el => {
  el.addEventListener('click', (e) => {
    const page = el.dataset.page;
    if (page) {
      e.preventDefault();
      showPage(page);
      if (el.dataset.category) {
        $('#filterCategory').value = el.dataset.category;
        applyShopFilters();
      }
      $('#mobileNav').classList.remove('open');
    }
  });
});

$('#logoHome').addEventListener('click', () => showPage('home'));

// ================================================================
// PRODUCT DETAIL
// ================================================================
function showProductDetail(id) {
  const product = getProduct(id);
  if (!product) return;
  showPage('product');
  const container = $('#productDetail');
  const images = product.images.length ? product.images : ['https://via.placeholder.com/400'];
  container.innerHTML = `
    <div class="gallery">
      <div class="main"><img src="${images[0]}" alt="${product.name}" id="detailMainImg" /></div>
      ${images.map(img => `<div class="thumb"><img src="${img}" alt="thumb" onclick="document.getElementById('detailMainImg').src='${img}'" /></div>`).join('')}
    </div>
    <div class="detail">
      <div class="name">${product.name}</div>
      <div class="category" style="color:var(--gray);text-transform:uppercase;font-size:0.75rem;letter-spacing:0.06em;">${product.category}</div>
      <div class="price">
        ${formatPrice(product.price)}
        ${product.originalPrice ? `<span class="original">${formatPrice(product.originalPrice)}</span>` : ''}
      </div>
      <div class="stock ${product.inStock ? 'in' : 'out'}">${product.inStock ? 'In Stock' : 'Out of Stock'}</div>
      <div class="desc">${product.description}</div>
      <div class="qty">
        <button onclick="changeDetailQty(-1)">−</button>
        <span id="detailQty">1</span>
        <button onclick="changeDetailQty(1)">+</button>
      </div>
      <div class="actions">
        <button class="btn btn-wine" onclick="addToCartDetail()">Add to Cart</button>
        <button class="btn btn-wine-outline" onclick="toggleWishlist(${product.id}); showProductDetail(${product.id});">${wishlist.includes(product.id) ? '❤️ In Wishlist' : '♡ Wishlist'}</button>
      </div>
    </div>
  `;
  window._detailQty = 1;
}

let _detailQty = 1;

function changeDetailQty(delta) {
  _detailQty = Math.max(1, _detailQty + delta);
  document.getElementById('detailQty').textContent = _detailQty;
}

function addToCartDetail() {
  const id = parseInt(document.querySelector('#productDetail .detail .name')?.dataset?.id) || 0;
  if (!id) return;
  const product = getProduct(id);
  if (!product) return;
  for (let i = 0; i < _detailQty; i++) {
    addToCart(id);
  }
}

// ================================================================
// SHOP FILTERS
// ================================================================
function applyShopFilters() {
  const category = $('#filterCategory').value;
  const priceRange = $('#filterPrice').value;
  const occasion = $('#filterOccasion').value;
  const gender = $('#filterGender').value;
  const metal = $('#filterMetal').value;

  let filtered = products.filter(p => {
    if (category && p.category !== category) return false;
    if (occasion && p.occasion !== occasion) return false;
    if (gender && p.gender !== gender) return false;
    if (metal && p.metal !== metal) return false;
    if (priceRange) {
      const [min, max] = priceRange.split('-').map(Number);
      if (p.price < min || p.price > max) return false;
    }
    return true;
  });
  renderProductCards('shopGrid', filtered);
}

$('#applyFilters').addEventListener('click', applyShopFilters);
$('#resetFilters').addEventListener('click', () => {
  $('#filterCategory').value = '';
  $('#filterPrice').value = '';
  $('#filterOccasion').value = '';
  $('#filterGender').value = '';
  $('#filterMetal').value = '';
  applyShopFilters();
});

// ================================================================
// WISHLIST PAGE
// ================================================================
function renderWishlistPage() {
  const wishlistItems = products.filter(p => wishlist.includes(p.id));
  renderProductCards('wishlistGrid', wishlistItems);
}

// ================================================================
// RENDER ALL PRODUCT GRIDS
// ================================================================
function renderAllProductGrids() {
  renderProductCards('featuredGrid', products, 4);
  renderProductCards('newArrivalsGrid', products.filter(p => p.badge === 'New' || p.badge === 'Trending'), 4);
  renderProductCards('bestSellersGrid', products.filter(p => p.badge === 'Best Seller'), 4);
}

// ================================================================
// SEARCH DROPDOWN
// ================================================================
const searchInput = $('#searchInput');
const searchDropdown = $('#searchDropdown');

searchInput.addEventListener('focus', () => {
  searchDropdown.classList.add('show');
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-wrap')) {
    searchDropdown.classList.remove('show');
  }
});

searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const query = searchInput.value.trim();
    if (query) {
      showPage('shop');
      const filtered = products.filter(p =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase())
      );
      renderProductCards('shopGrid', filtered);
      searchInput.value = '';
      searchDropdown.classList.remove('show');
    }
  }
});

document.querySelectorAll('.trending-item').forEach(item => {
  item.addEventListener('click', () => {
    const id = parseInt(item.dataset.id);
    if (id) showProductDetail(id);
    searchDropdown.classList.remove('show');
  });
});

document.querySelectorAll('.popular-searches .tags span').forEach(tag => {
  tag.addEventListener('click', () => {
    const query = tag.textContent;
    searchInput.value = query;
    showPage('shop');
    const filtered = products.filter(p =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
    );
    renderProductCards('shopGrid', filtered);
    searchDropdown.classList.remove('show');
  });
});

// ================================================================
// AUTH
// ================================================================
function openAuth() {
  $('#authModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeAuth() {
  $('#authModal').classList.remove('open');
  document.body.style.overflow = '';
}

$('#authClose').addEventListener('click', closeAuth);
$('#authModal').addEventListener('click', (e) => { if (e.target === $('#authModal')) closeAuth(); });

$('#showRegister').addEventListener('click', (e) => { e.preventDefault();
  $('#loginForm').style.display = 'none';
  $('#registerForm').style.display = 'block';
  $('#forgotForm').style.display = 'none'; });
$('#showLogin').addEventListener('click', (e) => { e.preventDefault();
  $('#loginForm').style.display = 'block';
  $('#registerForm').style.display = 'none';
  $('#forgotForm').style.display = 'none'; });
$('#showForgotPassword').addEventListener('click', (e) => { e.preventDefault();
  $('#loginForm').style.display = 'none';
  $('#registerForm').style.display = 'none';
  $('#forgotForm').style.display = 'block'; });
$('#showLoginFromForgot').addEventListener('click', (e) => { e.preventDefault();
  $('#loginForm').style.display = 'block';
  $('#registerForm').style.display = 'none';
  $('#forgotForm').style.display = 'none'; });

$('#loginBtn').addEventListener('click', () => {
  const email = $('#loginEmail').value.trim();
  const pass = $('#loginPassword').value.trim();
  if (!email || !pass) { showToast('Please fill in all fields', 'error'); return; }
  const users = JSON.parse(localStorage.getItem('aurelite_users')) || [];
  const user = users.find(u => u.email === email && u.password === pass);
  if (user) {
    currentUser = user;
    localStorage.setItem('aurelite_user', JSON.stringify(user));
    closeAuth();
    updateAuthUI();
    showToast(`Welcome back, ${user.name}!`);
  } else {
    showToast('Invalid email or password', 'error');
  }
});

$('#registerBtn').addEventListener('click', () => {
  const name = $('#regName').value.trim();
  const email = $('#regEmail').value.trim();
  const phone = $('#regPhone').value.trim();
  const pass = $('#regPassword').value.trim();
  if (!name || !email || !phone || !pass) { showToast('Please fill in all fields', 'error'); return; }
  if (pass.length < 6) { showToast('Password must be at least 6 characters', 'error'); return; }
  const users = JSON.parse(localStorage.getItem('aurelite_users')) || [];
  if (users.find(u => u.email === email)) { showToast('Email already registered', 'error'); return; }
  const newUser = { id: Date.now(), name, email, phone, password: pass, role: 'user' };
  users.push(newUser);
  localStorage.setItem('aurelite_users', JSON.stringify(users));
  currentUser = newUser;
  localStorage.setItem('aurelite_user', JSON.stringify(newUser));
  closeAuth();
  updateAuthUI();
  showToast(`Welcome, ${name}! ✨`);
});

$('#forgotBtn').addEventListener('click', () => {
  const email = $('#forgotEmail').value.trim();
  if (!email) { showToast('Please enter your email', 'error'); return; }
  showToast('Password reset link sent to your email! (demo)', 'success');
  setTimeout(() => {
    $('#loginForm').style.display = 'block';
    $('#registerForm').style.display = 'none';
    $('#forgotForm').style.display = 'none';
  }, 1500);
});

function updateAuthUI() {
  const icon = $('#authToggle').querySelector('i');
  if (currentUser) {
    icon.className = 'fas fa-user-check';
    $('#authToggle').title = 'Logout';
    $('#mobileAuthToggle').innerHTML = '<i class="fas fa-user-check"></i> Logout';
    $('#footerAuthToggle').textContent = 'Logout';
  } else {
    icon.className = 'far fa-user';
    $('#authToggle').title = 'Account';
    $('#mobileAuthToggle').innerHTML = '<i class="far fa-user"></i> Account';
    $('#footerAuthToggle').textContent = 'Sign In / Register';
  }
}

function handleAuthToggle(e) {
  e.preventDefault();
  if (currentUser) {
    currentUser = null;
    localStorage.removeItem('aurelite_user');
    showToast('Logged out');
    updateAuthUI();
    return;
  }
  openAuth();
}
$('#authToggle').addEventListener('click', handleAuthToggle);
$('#mobileAuthToggle').addEventListener('click', handleAuthToggle);
$('#footerAuthToggle').addEventListener('click', handleAuthToggle);

// ================================================================
// CART SIDEBAR
// ================================================================
function openCart() {
  $('#cartSidebar').classList.add('open');
  $('#cartOverlay').classList.add('show');
  renderCartSidebar();
}

function closeCart() {
  $('#cartSidebar').classList.remove('open');
  $('#cartOverlay').classList.remove('show');
}

$('#cartToggle').addEventListener('click', (e) => { e.preventDefault();
  openCart(); });
$('#closeCart').addEventListener('click', closeCart);
$('#cartOverlay').addEventListener('click', closeCart);

// ================================================================
// WISHLIST TOGGLE
// ================================================================
function showWishlistPage(e) {
  e.preventDefault();
  showPage('wishlist');
}
$('#wishlistToggle').addEventListener('click', showWishlistPage);
$('#mobileWishlistToggle').addEventListener('click', showWishlistPage);
$('#footerWishlistToggle').addEventListener('click', showWishlistPage);

// ================================================================
// NEWSLETTER
// ================================================================
$('#newsletterBtn').addEventListener('click', () => {
  const email = $('#newsletterEmail').value.trim();
  if (!email || !email.includes('@')) { showToast('Please enter a valid email', 'error'); return; }
  showToast('Subscribed! Thank you for joining ✨');
  $('#newsletterEmail').value = '';
});

// ================================================================
// CONTACT FORM
// ================================================================
$('#contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  showToast('Message sent! We\'ll get back to you soon.', 'success');
  e.target.reset();
});

// ================================================================
// ADMIN PANEL with File Upload
// ================================================================
$('#footerAdminLink').addEventListener('click', (e) => {
  e.preventDefault();
  showPage('admin');
});

$('#adminLoginBtn').addEventListener('click', () => {
  const email = $('#adminEmail').value.trim();
  const pass = $('#adminPassword').value.trim();
  if (email === 'admin@aurelite.com' && pass === 'admin123') {
    adminLoggedIn = true;
    $('#adminLoginPanel').style.display = 'none';
    $('#adminDashboard').style.display = 'block';
    renderAdminPanel();
    showToast('Admin logged in');
  } else {
    showToast('Invalid admin credentials', 'error');
  }
});

$('#adminLogout').addEventListener('click', () => {
  adminLoggedIn = false;
  $('#adminLoginPanel').style.display = 'block';
  $('#adminDashboard').style.display = 'none';
  showToast('Logged out from admin');
});

const fileInput = $('#prodImageFile');
const fileNames = $('#fileNames');
const imagePreview = $('#imagePreview');

fileInput.addEventListener('change', function() {
  uploadedImages = [];
  const files = Array.from(this.files);
  if (files.length === 0) return;
  fileNames.textContent = `${files.length} file(s) selected`;
  imagePreview.innerHTML = '';
  files.forEach(file => {
    const reader = new FileReader();
    reader.onload = function(e) {
      const img = document.createElement('img');
      img.src = e.target.result;
      imagePreview.appendChild(img);
      uploadedImages.push(e.target.result);
    };
    reader.readAsDataURL(file);
  });
});

function renderAdminPanel() {
  const list = $('#adminProductList');
  list.innerHTML = products.map(p => `
    <div class="admin-product-item">
      <span>${p.name}</span>
      <div>
        <button class="edit-btn" onclick="editProduct(${p.id})">✎</button>
        <button class="delete-btn" onclick="deleteProduct(${p.id})">✕</button>
      </div>
    </div>
  `).join('');
  $('#totalProducts').textContent = products.length;
  $('#totalOrders').textContent = 0;
  $('#adminOrders').textContent = 'No orders yet.';
}

$('#addProductBtn').addEventListener('click', () => {
  const name = $('#prodName').value.trim();
  const category = $('#prodCategory').value.trim();
  const price = parseFloat($('#prodPrice').value);
  const original = parseFloat($('#prodOriginal').value) || null;
  const imageUrl = $('#prodImageUrl').value.trim();
  const desc = $('#prodDesc').value.trim();
  const badge = $('#prodBadge').value.trim();

  if (!name || !category || isNaN(price) || !desc) {
    showToast('Please fill all required fields', 'error');
    return;
  }

  let images = [];
  if (uploadedImages.length > 0) {
    images = uploadedImages;
  } else if (imageUrl) {
    images = [imageUrl];
  } else {
    images = ['https://via.placeholder.com/400'];
  }

  const newProduct = {
    id: Date.now(),
    name,
    category,
    price,
    originalPrice: original,
    description: desc,
    images: images,
    badge: badge || '',
    rating: 0,
    reviews: 0,
    inStock: true,
    occasion: 'Daily Wear',
    gender: 'Women',
    metal: 'Gold'
  };
  products.push(newProduct);
  ['prodName', 'prodCategory', 'prodPrice', 'prodOriginal', 'prodImageUrl', 'prodDesc', 'prodBadge'].forEach(id =>
    document.getElementById(id).value = '');
  fileInput.value = '';
  fileNames.textContent = '';
  imagePreview.innerHTML = '';
  uploadedImages = [];
  renderAdminPanel();
  renderAllProductGrids();
  renderCategories();
  showToast('Product added!');
});

window.deleteProduct = function(id) {
  if (confirm('Delete this product?')) {
    products = products.filter(p => p.id !== id);
    renderAdminPanel();
    renderAllProductGrids();
    renderCategories();
    showToast('Product deleted');
  }
};

window.editProduct = function(id) {
  const p = getProduct(id);
  if (!p) return;
  const newName = prompt('Product name:', p.name);
  if (newName !== null) p.name = newName;
  const newPrice = prompt('Price:', p.price);
  if (newPrice !== null) p.price = parseFloat(newPrice);
  const newDesc = prompt('Description:', p.description);
  if (newDesc !== null) p.description = newDesc;
  renderAdminPanel();
  renderAllProductGrids();
  renderCategories();
  showToast('Product updated');
};

// ================================================================
// HEADER SCROLL
// ================================================================
window.addEventListener('scroll', () => {
  $('#header').classList.toggle('scrolled', window.scrollY > 40);
});

// ================================================================
// HAMBURGER
// ================================================================
$('#hamburger').addEventListener('click', () => {
  $('#mobileNav').classList.toggle('open');
});
$('#mobileNav').querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    $('#mobileNav').classList.remove('open');
  });
});

// ================================================================
// CHECKOUT
// ================================================================
$('#checkoutBtn').addEventListener('click', () => {
  if (cart.length === 0) { showToast('Your cart is empty', 'error'); return; }
  if (!currentUser) { showToast('Please login to checkout', 'error');
    openAuth(); return; }
  showToast('Order placed! ✨', 'success');
  cart = [];
  updateCartCount();
  closeCart();
});

// ================================================================
// INIT
// ================================================================
function init() {
  renderCategories();
  renderCollections();
  renderAllProductGrids();
  renderReviews();
  updateCartCount();
  updateAuthUI();
  if (currentUser) {
    setTimeout(() => showToast(`Welcome back, ${currentUser.name}! ✨`), 500);
  }
  showPage('home');
}

function renderReviews() {
  const grid = $('#reviewGrid');
  grid.innerHTML = reviewsData.map(r => `
    <div class="review-card">
      <div class="stars">${'★'.repeat(r.rating)}${'<span>★</span>'.repeat(5 - r.rating)}</div>
      <div class="text">"${r.text}"</div>
      <div class="author">${r.name} <span>• ${r.date}</span></div>
    </div>
  `).join('');
}

document.addEventListener('DOMContentLoaded', init);