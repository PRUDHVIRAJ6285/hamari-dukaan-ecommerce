// ---------- DATA ----------
const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    brand: 'SoundMax',
    price: 2499,
    category: 'audio',
    img: 'images/head phones.jpg',
    description: 'Comfortable wireless headphones with deep bass and up to 20 hours of battery life.',
    warranty: '1 Year Warranty',
    inStock: true,
    delivery: 'Free delivery in 3–5 days'
  },
  {
    id: 2,
    name: 'Smart Watch',
    brand: 'PulseOne',
    price: 4999,
    category: 'wearable',
    img: 'images/smartwatch.jpg',
    description: 'Smart watch to track your fitness, heart rate, and notifications on the go.',
    warranty: '1 Year Warranty',
    inStock: true,
    delivery: 'Free delivery in 2–4 days'
  },
  {
    id: 3,
    name: 'Bluetooth Speaker',
    brand: 'BeatBox',
    price: 1999,
    category: 'audio',
    img: 'images/bluetooth.jpg',
    description: 'Portable Bluetooth speaker with rich sound and splash-resistant design.',
    warranty: '6 Months Warranty',
    inStock: true,
    delivery: 'Delivery in 4–6 days'
  },
  {
    id: 4,
    name: 'Gaming Mouse',
    brand: 'ProClick',
    price: 1299,
    category: 'accessories',
    img: 'images/gaming mouse.jpg',
    description: 'Ergonomic gaming mouse with RGB lighting and programmable buttons.',
    warranty: '1 Year Warranty',
    inStock: true,
    delivery: 'Delivery in 2–3 days'
  },
  {
    id: 5,
    name: 'Mechanical Keyboard',
    brand: 'KeyCraft',
    price: 3499,
    category: 'accessories',
    img: 'images/mechanical keyboard.jpg',
    description: 'Mechanical keyboard with tactile switches and full-size layout.',
    warranty: '1 Year Warranty',
    inStock: false,
    delivery: 'Currently out of stock'
  },
  {
    id: 6,
    name: '27" 4K Monitor',
    brand: 'VisionPro',
    price: 19999,
    category: 'accessories',
    img: 'images/27  4K Monitor.jpg',
    description: '27-inch 4K monitor ideal for productivity, editing, and gaming.',
    warranty: '2 Years Warranty',
    inStock: true,
    delivery: 'Free delivery in 5–7 days'
  },
  {
    id: 7,
    name: 'Ultrabook Laptop',
    brand: 'LiteBook',
    price: 64999,
    category: 'laptop',
    img: 'images/laptop.jpg',
    description: 'Lightweight ultrabook with SSD storage and all-day battery life.',
    warranty: '1 Year Onsite Warranty',
    inStock: true,
    delivery: 'Free delivery in 3–5 days'
  },
  {
    id: 8,
    name: 'Noise-Cancelling Earbuds',
    brand: 'SilentPods',
    price: 3999,
    category: 'audio',
    img: 'images/Noise-Cancelling Earbuds.jpg',
    description: 'True wireless earbuds with active noise cancellation.',
    warranty: '1 Year Warranty',
    inStock: true,
    delivery: 'Delivery in 2–4 days'
  },
  {
    id: 9,
    name: 'IPhone Air',
    brand: 'IPhone',
    price: 54999,
    category: 'phone',
    img: 'images/Flagship Smartphone.jpg',
    description: 'Iphone  with AMOLED display and advanced camera system.',
    warranty: '1 Year Manufacturer Warranty',
    inStock: true,
    delivery: 'Free delivery in 2–3 days'
  },
  {
    id:10,
    name: 'Power Bank 20,000mAh',
    brand: 'ChargeUp',
    price: 1499,
    category: 'accessories',
    img: 'images/power bank.jpg',
    description: 'High-capacity power bank with fast charging support.',
    warranty: '6 Months Warranty',
    inStock: true,
    delivery: 'Delivery in 3–5 days'
  }
];

const rupee = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2
});

// ---------- STATE ----------
let cart = JSON.parse(localStorage.getItem('cart') || '[]');
let filteredProducts = [...products];

// ---------- DOM ----------
const views           = document.querySelectorAll('.view');
const cartCountEl     = document.getElementById('cart-count');
const menuToggle      = document.querySelector('.menu-toggle');
const navLinks        = document.querySelector('.nav-links');
const productGrid     = document.getElementById('product-grid');
const searchInput     = document.getElementById('search');
const categoryFilter  = document.getElementById('category-filter');
const sortSelect      = document.getElementById('sort');
const cartItemsEl     = document.getElementById('cart-items');
const cartTotalEl     = document.getElementById('cart-total');
const clearCartBtn    = document.getElementById('clear-cart');
const checkoutBtn     = document.getElementById('checkout-btn');
const detailContainer = document.getElementById('product-detail');
const homeLatestGrid  = document.getElementById('home-latest-grid');

// ---------- INIT ----------
document.addEventListener('DOMContentLoaded', () => {
  setupViewLinks();
  setupNav();
  setupSmoothScroll();
  preloadCSS();

  updateCartBadge();

  // Home: latest products
  renderHomeLatest();

  if (productGrid) {
    renderProducts(filteredProducts);
    setupFilters();
    setupLazyLoading();
  }

  if (cartItemsEl && cartTotalEl) {
    renderCart();
  }

  if (clearCartBtn) {
    clearCartBtn.addEventListener('click', () => {
      if (!cart.length) return;
      if (confirm('Clear all items from cart?')) clearCart();
    });
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (!cart.length) {
        showNotification('Your cart is empty.', 'info');
        return;
      }
      showNotification('Checkout flow coming soon (demo).', 'info');
    });
  }
});

// ---------- VIEW NAVIGATION (SPA) ----------
function showView(id) {
  views.forEach(v => v.classList.remove('active'));
  const view = document.getElementById(id);
  if (view) view.classList.add('active');
  if (id === 'products-view' && productGrid && !productGrid.children.length) {
    renderProducts(filteredProducts);
    setupLazyLoading();
  }
}

function setupViewLinks() {
  document.querySelectorAll('[data-view]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const viewId = link.getAttribute('data-view');
      if (viewId) showView(viewId);
      if (navLinks) navLinks.classList.remove('show');
    });
  });
}

// ---------- HOME: LATEST PRODUCTS ----------
function getLatestProducts(count = 4) {
  return [...products].sort((a, b) => b.id - a.id).slice(0, count);
}

function renderHomeLatest() {
  if (!homeLatestGrid) return;
  const latest = getLatestProducts(4);
  homeLatestGrid.innerHTML = '';
  latest.forEach(p => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
      <img class="lazy"
           src="data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw=="
           data-src="${p.img}"
           alt="${p.name}">
      <div class="product-meta-top">
        <span class="product-pill">${p.category}</span>
        <span class="product-stock ${p.inStock ? 'in-stock' : 'out-of-stock'}">
          ${p.inStock ? 'In stock' : 'Out of stock'}
        </span>
      </div>
      <h3>${p.name}</h3>
      <p class="price">${rupee.format(p.price)}</p>
      <div class="product-card-actions">
        <button class="add-to-cart" data-id="${p.id}" ${p.inStock ? '' : 'disabled'}>Add to Cart</button>
        <button class="btn-link" data-detail-id="${p.id}">View Details</button>
      </div>
    `;
    homeLatestGrid.appendChild(card);
  });
  attachAddToCartHandlers();
  attachDetailButtons();
  setupLazyLoading();
}

// ---------- RENDER PRODUCTS ----------
function renderProducts(list) {
  if (!productGrid) return;
  productGrid.innerHTML = '';
  list.forEach(p => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
      <img class="lazy" 
           src="data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==" 
           data-src="${p.img}" 
           alt="${p.name}">
      <div class="product-meta-top">
        <span class="product-pill">${p.category}</span>
        <span class="product-stock ${p.inStock ? 'in-stock' : 'out-of-stock'}">
          ${p.inStock ? 'In stock' : 'Out of stock'}
        </span>
      </div>
      <h3>${p.name}</h3>
      <p class="price">${rupee.format(p.price)}</p>
      <div class="product-card-actions">
        <button class="add-to-cart" data-id="${p.id}" ${p.inStock ? '' : 'disabled'}>Add to Cart</button>
        <button class="btn-link" data-detail-id="${p.id}">View Details</button>
      </div>
    `;
    productGrid.appendChild(card);
  });
  attachAddToCartHandlers();
  attachDetailButtons();
  setupLazyLoading();
}

function attachDetailButtons() {
  if (!detailContainer) return;
  document.querySelectorAll('[data-detail-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.getAttribute('data-detail-id'));
      const product = products.find(p => p.id === id);
      if (product) {
        renderProductDetail(detailContainer, product);
        showView('product-detail-view');
      }
    });
  });
}

// ---------- PRODUCT DETAIL ----------
function renderProductDetail(container, product) {
  const availabilityText = product.inStock ? 'In stock' : 'Out of stock';
  const availabilityClass = product.inStock ? 'in-stock' : 'out-of-stock';

  container.innerHTML = `
    <div>
      <img src="${product.img}" alt="${product.name}">
    </div>
    <div class="product-detail-info">
      <h1>${product.name}</h1>
      <p class="brand">${product.brand}</p>
      <p class="price">${rupee.format(product.price)}</p>

      <p class="availability ${availabilityClass}">${availabilityText}</p>
      <p class="delivery">${product.delivery}</p>

      <p class="description">${product.description}</p>

      <div class="product-meta">
        <span>Category: ${product.category}</span> •
        <span>${product.warranty}</span>
      </div>

      <div class="detail-actions">
        <button class="btn" id="detail-add-to-cart" ${product.inStock ? '' : 'disabled'}>Add to Cart</button>
        <button class="btn secondary" id="detail-buy-now" ${product.inStock ? '' : 'disabled'}>Buy Now</button>
        <button class="btn-link" data-view="products-view">Back to Products</button>
      </div>
    </div>
  `;
  setupViewLinks();

  if (product.inStock) {
    const addBtn = document.getElementById('detail-add-to-cart');
    const buyBtn = document.getElementById('detail-buy-now');

    addBtn.addEventListener('click', () => {
      addToCart(product);
    });

    buyBtn.addEventListener('click', () => {
      addToCart(product);
      showNotification('Proceeding to checkout (demo).', 'info');
      showView('cart-view');
    });
  }
}

// ---------- CART ----------
function attachAddToCartHandlers() {
  document.querySelectorAll('.add-to-cart').forEach(btn => {
    if (btn.disabled) return;
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.id);
      const product = products.find(p => p.id === id);
      if (!product) return;
      addToCart(product);
      btn.textContent = 'Added!';
      btn.style.background = '#28a745';
      setTimeout(() => {
        btn.textContent = 'Add to Cart';
        btn.style.background = '';
      }, 1500);
    });
  });
}

function addToCart(product) {
  const existing = cart.find(item => item.id === product.id);
  if (existing) existing.qty += 1;
  else cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
  saveCart();
  updateCartBadge();
  if (cartItemsEl && cartTotalEl) renderCart();
  showNotification(`${product.name} added to cart`, 'success');
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  updateCartBadge();
  if (cartItemsEl && cartTotalEl) renderCart();
}

function clearCart() {
  cart = [];
  saveCart();
  updateCartBadge();
  if (cartItemsEl && cartTotalEl) renderCart();
}

function renderCart() {
  if (!cartItemsEl || !cartTotalEl) return;
  cartItemsEl.innerHTML = '';
  if (!cart.length) {
    cartItemsEl.textContent = 'Your cart is empty.';
    cartTotalEl.textContent = rupee.format(0);
    return;
  }
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
    const row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML = `
      <span>${item.name}</span>
      <span>x ${item.qty}</span>
      <span>${rupee.format(item.price * item.qty)}</span>
      <button data-id="${item.id}">X</button>
    `;
    row.querySelector('button').addEventListener('click', () => removeFromCart(item.id));
    cartItemsEl.appendChild(row);
  });
  cartTotalEl.textContent = rupee.format(total);
}

function updateCartBadge() {
  if (!cartCountEl) return;
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCountEl.textContent = count;
}

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// ---------- FILTERS & SORT ----------
function setupFilters() {
  if (!searchInput || !categoryFilter || !sortSelect) return;
  searchInput.addEventListener('input', applyFilters);
  categoryFilter.addEventListener('change', applyFilters);
  sortSelect.addEventListener('change', applyFilters);
}

function applyFilters() {
  const query = searchInput.value.toLowerCase().trim();
  const category = categoryFilter.value;
  const sortBy = sortSelect.value;

  filteredProducts = products.filter(p => {
    const matchName = p.name.toLowerCase().includes(query);
    const matchCat = category === 'all' || p.category === category;
    return matchName && matchCat;
  });

  if (sortBy === 'price-asc') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  renderProducts(filteredProducts);
}

// ---------- NAV / UI ----------
function setupNav() {
  if (!menuToggle || !navLinks) return;
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });
}

function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    left: 50%;
    bottom: 20px;
    transform: translateX(-50%) translateY(150%);
    background: ${type === 'success' ? '#28a745' : '#007bff'};
    color: white;
    padding: 0.75rem 1.5rem;
    border-radius: 999px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    z-index: 10000;
    font-weight: 500;
    max-width: 320px;
    font-size: 0.9rem;
    text-align: center;
    transition: transform 0.3s ease;
  `;
  notification.textContent = message;
  document.body.appendChild(notification);
  requestAnimationFrame(() => {
    notification.style.transform = 'translateX(-50%) translateY(0)';
  });
  setTimeout(() => {
    notification.style.transform = 'translateX(-50%) translateY(150%)';
    setTimeout(() => document.body.removeChild(notification), 300);
  }, 2500);
}

function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (navLinks) navLinks.classList.remove('show');
    });
  });
}

// ---------- LAZY LOADING ----------
function setupLazyLoading() {
  const images = document.querySelectorAll('img.lazy');
  if (!images.length) return;

  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const img = entry.target;
        img.src = img.dataset.src;
        img.onload = () => img.classList.add('loaded');
        observer.unobserve(img);
      });
    }, { rootMargin: '0px 0px 100px 0px', threshold: 0.01 });
    images.forEach(img => imageObserver.observe(img));
  } else {
    images.forEach(img => {
      img.src = img.dataset.src;
      img.onload = () => img.classList.add('loaded');
    });
  }
}

// ---------- PERFORMANCE ----------
function preloadCSS() {
  const link = document.createElement('link');
  link.rel = 'preload';
  link.href = 'style.css';
  link.as = 'style';
  document.head.appendChild(link);
}
