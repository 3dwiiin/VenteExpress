/* ============================================
   VENTEEXPRESS — APPLICATION LOGIC
   E-Commerce Premium — Script Principal
   ============================================ */

// ============================================
// PRODUCT DATA
// ============================================
const CATEGORIES = [
  { id: 'telephones', name: 'Téléphones', icon: '📱', count: 6 },
  { id: 'audio', name: 'Audio', icon: '🎧', count: 5 },
  { id: 'montres', name: 'Montres', icon: '⌚', count: 4 },
  { id: 'informatique', name: 'Informatique', icon: '💻', count: 5 },
  { id: 'sacs', name: 'Sacs & Étuis', icon: '🎒', count: 4 },
  { id: 'chargeurs', name: 'Chargeurs', icon: '🔌', count: 5 },
];

const PRODUCTS = [
  // Téléphones
  {
    id: 1,
    name: 'Coque iPhone Premium Cuir',
    category: 'telephones',
    price: 29.99,
    oldPrice: 44.99,
    badge: 'sale',
    rating: 4.8,
    reviews: 234,
    description: 'Coque en cuir véritable avec finition mate. Protection maximale et élégance.',
    emoji: '📱',
    color: '#2d1b4e',
  },
  {
    id: 2,
    name: 'Protection Écran Verre Trempé',
    category: 'telephones',
    price: 14.99,
    oldPrice: null,
    badge: 'hot',
    rating: 4.6,
    reviews: 567,
    description: 'Verre trempé 9H anti-rayures. Compatible avec tous les modèles récents.',
    emoji: '🛡️',
    color: '#1b2e4e',
  },
  {
    id: 3,
    name: 'Support Voiture Magnétique',
    category: 'telephones',
    price: 19.99,
    oldPrice: 29.99,
    badge: 'sale',
    rating: 4.5,
    reviews: 189,
    description: 'Support magnétique rotatif 360°. Installation facile, prise solide.',
    emoji: '🧲',
    color: '#1b4e3d',
  },
  {
    id: 4,
    name: 'Bague Support Téléphone',
    category: 'telephones',
    price: 9.99,
    oldPrice: null,
    badge: null,
    rating: 4.3,
    reviews: 312,
    description: 'Anneau support rotatif en alliage de zinc. Ultra fin et élégant.',
    emoji: '💍',
    color: '#4e1b3d',
  },
  {
    id: 5,
    name: 'Objectif Photo Smartphone',
    category: 'telephones',
    price: 34.99,
    oldPrice: 49.99,
    badge: 'sale',
    rating: 4.7,
    reviews: 145,
    description: 'Kit 3 objectifs : grand angle, macro et fisheye. Photos pro depuis votre phone.',
    emoji: '📸',
    color: '#2e1b4e',
  },
  {
    id: 6,
    name: 'Film Hydrogel Flexible',
    category: 'telephones',
    price: 11.99,
    oldPrice: null,
    badge: 'new',
    rating: 4.4,
    reviews: 98,
    description: 'Film auto-cicatrisant flexible. Couverture bord à bord, transparent.',
    emoji: '✨',
    color: '#1b4e4e',
  },

  // Audio
  {
    id: 7,
    name: 'Écouteurs Sans Fil Pro',
    category: 'audio',
    price: 69.99,
    oldPrice: 99.99,
    badge: 'sale',
    rating: 4.9,
    reviews: 823,
    description: 'Réduction de bruit active. Autonomie 30h. Son Hi-Fi immersif.',
    emoji: '🎧',
    color: '#1b1b4e',
  },
  {
    id: 8,
    name: 'Enceinte Bluetooth Portable',
    category: 'audio',
    price: 49.99,
    oldPrice: null,
    badge: 'hot',
    rating: 4.7,
    reviews: 456,
    description: 'Étanche IPX7, basses profondes. Autonomie 20h. Parfaite pour l\'extérieur.',
    emoji: '🔊',
    color: '#4e1b1b',
  },
  {
    id: 9,
    name: 'Casque Gaming RGB',
    category: 'audio',
    price: 54.99,
    oldPrice: 79.99,
    badge: 'sale',
    rating: 4.6,
    reviews: 334,
    description: 'Son surround 7.1, micro détachable, éclairage RGB personnalisable.',
    emoji: '🎮',
    color: '#1b4e1b',
  },
  {
    id: 10,
    name: 'Micro USB Podcast',
    category: 'audio',
    price: 44.99,
    oldPrice: null,
    badge: 'new',
    rating: 4.5,
    reviews: 167,
    description: 'Microphone à condensateur USB. Qualité studio pour streaming et podcast.',
    emoji: '🎙️',
    color: '#4e3d1b',
  },
  {
    id: 11,
    name: 'Câble Audio Jack Premium',
    category: 'audio',
    price: 12.99,
    oldPrice: null,
    badge: null,
    rating: 4.4,
    reviews: 245,
    description: 'Câble jack 3.5mm tressé nylon. Connecteurs plaqués or. 2m de longueur.',
    emoji: '🔗',
    color: '#3d1b4e',
  },

  // Montres
  {
    id: 12,
    name: 'Montre Connectée Sport',
    category: 'montres',
    price: 89.99,
    oldPrice: 129.99,
    badge: 'sale',
    rating: 4.8,
    reviews: 567,
    description: 'GPS intégré, cardiofréquencemètre, étanche 50m. +100 modes sportifs.',
    emoji: '⌚',
    color: '#1b2e1b',
  },
  {
    id: 13,
    name: 'Bracelet Connecté Fitness',
    category: 'montres',
    price: 39.99,
    oldPrice: null,
    badge: 'hot',
    rating: 4.5,
    reviews: 890,
    description: 'Suivi activité, sommeil et stress. Écran AMOLED. Autonomie 14 jours.',
    emoji: '💪',
    color: '#4e4e1b',
  },
  {
    id: 14,
    name: 'Bracelet Cuir Montre',
    category: 'montres',
    price: 24.99,
    oldPrice: 34.99,
    badge: 'sale',
    rating: 4.6,
    reviews: 213,
    description: 'Bracelet en cuir italien véritable. Compatible Apple Watch et Samsung.',
    emoji: '⏱️',
    color: '#4e2e1b',
  },
  {
    id: 15,
    name: 'Support Chargeur Montre',
    category: 'montres',
    price: 19.99,
    oldPrice: null,
    badge: null,
    rating: 4.3,
    reviews: 134,
    description: 'Station de charge élégante en aluminium. Compatible charge rapide.',
    emoji: '🔋',
    color: '#1b3d4e',
  },

  // Informatique
  {
    id: 16,
    name: 'Souris Ergonomique Sans Fil',
    category: 'informatique',
    price: 39.99,
    oldPrice: 59.99,
    badge: 'sale',
    rating: 4.7,
    reviews: 478,
    description: 'Design ergonomique vertical. DPI ajustable. Bluetooth + USB. Silencieuse.',
    emoji: '🖱️',
    color: '#2e2e4e',
  },
  {
    id: 17,
    name: 'Clavier Mécanique RGB',
    category: 'informatique',
    price: 74.99,
    oldPrice: null,
    badge: 'hot',
    rating: 4.8,
    reviews: 356,
    description: 'Switches mécaniques brown. Rétroéclairage RGB. Anti-ghosting complet.',
    emoji: '⌨️',
    color: '#1b1b3d',
  },
  {
    id: 18,
    name: 'Hub USB-C 7-en-1',
    category: 'informatique',
    price: 34.99,
    oldPrice: 49.99,
    badge: 'sale',
    rating: 4.6,
    reviews: 289,
    description: 'HDMI 4K, USB 3.0, SD/TF, Ethernet, PD 100W. Aluminium ultra-compact.',
    emoji: '🔌',
    color: '#3d1b1b',
  },
  {
    id: 19,
    name: 'Tapis de Souris XXL',
    category: 'informatique',
    price: 22.99,
    oldPrice: null,
    badge: 'new',
    rating: 4.5,
    reviews: 445,
    description: 'Surface micro-tissée 80x40cm. Base antidérapante. Bords cousus.',
    emoji: '🖥️',
    color: '#1b3d1b',
  },
  {
    id: 20,
    name: 'Webcam Full HD 1080p',
    category: 'informatique',
    price: 44.99,
    oldPrice: null,
    badge: null,
    rating: 4.4,
    reviews: 198,
    description: 'Autofocus, correction lumière, micro intégré. Idéale pour le télétravail.',
    emoji: '📹',
    color: '#4e1b4e',
  },

  // Sacs & Étuis
  {
    id: 21,
    name: 'Sac à Dos Tech Anti-Vol',
    category: 'sacs',
    price: 59.99,
    oldPrice: 84.99,
    badge: 'sale',
    rating: 4.8,
    reviews: 678,
    description: 'Compartiment laptop 15.6". Port USB intégré. Imperméable, anti-vol.',
    emoji: '🎒',
    color: '#2e1b2e',
  },
  {
    id: 22,
    name: 'Pochette Laptop Néoprène',
    category: 'sacs',
    price: 24.99,
    oldPrice: null,
    badge: null,
    rating: 4.5,
    reviews: 312,
    description: 'Néoprène premium 13-14". Double fermeture éclair, poche accessoires.',
    emoji: '💼',
    color: '#1b2e2e',
  },
  {
    id: 23,
    name: 'Étui AirPods Silicone',
    category: 'sacs',
    price: 12.99,
    oldPrice: 19.99,
    badge: 'sale',
    rating: 4.6,
    reviews: 534,
    description: 'Silicone souple anti-choc. Mousqueton inclus. 15 coloris disponibles.',
    emoji: '🎵',
    color: '#4e1b2e',
  },
  {
    id: 24,
    name: 'Organiseur Câbles Voyage',
    category: 'sacs',
    price: 17.99,
    oldPrice: null,
    badge: 'new',
    rating: 4.4,
    reviews: 201,
    description: 'Organiseur compact waterproof. Rangement propre pour câbles et accessoires.',
    emoji: '🧳',
    color: '#2e4e1b',
  },

  // Chargeurs
  {
    id: 25,
    name: 'Chargeur Rapide 65W GaN',
    category: 'chargeurs',
    price: 34.99,
    oldPrice: 54.99,
    badge: 'sale',
    rating: 4.9,
    reviews: 712,
    description: 'Technologie GaN III, 3 ports (2 USB-C + 1 USB-A). Ultra-compact.',
    emoji: '⚡',
    color: '#4e4e1b',
  },
  {
    id: 26,
    name: 'Power Bank 20000mAh',
    category: 'chargeurs',
    price: 39.99,
    oldPrice: null,
    badge: 'hot',
    rating: 4.7,
    reviews: 534,
    description: 'Charge rapide 22.5W. Écran LED. Charge 3 appareils simultanément.',
    emoji: '🔋',
    color: '#1b4e2e',
  },
  {
    id: 27,
    name: 'Câble USB-C Tressé 2m',
    category: 'chargeurs',
    price: 11.99,
    oldPrice: null,
    badge: null,
    rating: 4.5,
    reviews: 889,
    description: 'Nylon tressé ultra-résistant. 100W PD, transfert 480Mbps. Garantie à vie.',
    emoji: '🔗',
    color: '#2e1b4e',
  },
  {
    id: 28,
    name: 'Chargeur Sans Fil 15W',
    category: 'chargeurs',
    price: 24.99,
    oldPrice: 39.99,
    badge: 'sale',
    rating: 4.6,
    reviews: 367,
    description: 'Charge Qi rapide 15W. Design minimaliste. Compatible MagSafe.',
    emoji: '📶',
    color: '#1b2e4e',
  },
  {
    id: 29,
    name: 'Station Charge 4-en-1',
    category: 'chargeurs',
    price: 49.99,
    oldPrice: null,
    badge: 'new',
    rating: 4.8,
    reviews: 178,
    description: 'Charge phone + watch + buds + tablette. Aluminium premium.',
    emoji: '🏠',
    color: '#3d3d1b',
  },
];

// ============================================
// STATE
// ============================================
let cart = JSON.parse(localStorage.getItem('venteexpress_cart')) || [];
let activeCategory = 'all';
let searchQuery = '';
let sortBy = 'default';

// ============================================
// DOM ELEMENTS
// ============================================
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const DOM = {
  navbar: $('#navbar'),
  navLinks: $('#navLinks'),
  menuToggle: $('#menuToggle'),
  searchInput: $('#searchInput'),
  cartBtn: $('#cartBtn'),
  cartBadge: $('#cartBadge'),
  cartSidebar: $('#cartSidebar'),
  cartOverlay: $('#cartOverlay'),
  cartClose: $('#cartClose'),
  cartItems: $('#cartItems'),
  cartEmpty: $('#cartEmpty'),
  cartFooter: $('#cartFooter'),
  cartCount: $('#cartCount'),
  cartSubtotal: $('#cartSubtotal'),
  cartShipping: $('#cartShipping'),
  cartTotal: $('#cartTotal'),
  cartShopBtn: $('#cartShopBtn'),
  checkoutBtn: $('#checkoutBtn'),
  categoriesGrid: $('#categoriesGrid'),
  productsGrid: $('#productsGrid'),
  filterTabs: $('#filterTabs'),
  sortSelect: $('#sortSelect'),
  backToTop: $('#backToTop'),
  toastContainer: $('#toastContainer'),
  newsletterForm: $('#newsletterForm'),
  contactForm: $('#contactForm'),
  countDays: $('#countDays'),
  countHours: $('#countHours'),
  countMinutes: $('#countMinutes'),
  countSeconds: $('#countSeconds'),
};

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  renderCategories();
  renderFilterTabs();
  renderProducts();
  updateCartUI();
  initScrollEffects();
  initCountdown();
  initEventListeners();
});

// ============================================
// RENDER CATEGORIES
// ============================================
function renderCategories() {
  DOM.categoriesGrid.innerHTML = CATEGORIES.map((cat, i) => `
    <div class="category-card reveal reveal-delay-${Math.min(i, 4)}" data-category="${cat.id}" onclick="filterByCategory('${cat.id}')">
      <div class="cat-icon">${cat.icon}</div>
      <div class="cat-name">${cat.name}</div>
      <div class="cat-count">${cat.count} produits</div>
    </div>
  `).join('');
}

// ============================================
// RENDER FILTER TABS
// ============================================
function renderFilterTabs() {
  const tabsHTML = CATEGORIES.map(cat => `
    <button class="filter-tab" data-category="${cat.id}">${cat.icon} ${cat.name}</button>
  `).join('');

  DOM.filterTabs.innerHTML = `
    <button class="filter-tab active" data-category="all">Tous</button>
    ${tabsHTML}
  `;
}

// ============================================
// RENDER PRODUCTS
// ============================================
function renderProducts() {
  let filtered = [...PRODUCTS];

  // Filter by category
  if (activeCategory !== 'all') {
    filtered = filtered.filter(p => p.category === activeCategory);
  }

  // Filter by search
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }

  // Sort
  switch (sortBy) {
    case 'price-asc':
      filtered.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      filtered.sort((a, b) => b.price - a.price);
      break;
    case 'name':
      filtered.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'rating':
      filtered.sort((a, b) => b.rating - a.rating);
      break;
  }

  if (filtered.length === 0) {
    DOM.productsGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 0; color: var(--text-muted);">
        <div style="font-size: 3rem; margin-bottom: 1rem;">🔍</div>
        <p style="font-size: 1.1rem;">Aucun produit trouvé</p>
        <p style="font-size: 0.9rem; margin-top: 0.5rem;">Essayez un autre filtre ou terme de recherche.</p>
      </div>
    `;
    return;
  }

  DOM.productsGrid.innerHTML = filtered.map((product, i) => {
    const catLabel = CATEGORIES.find(c => c.id === product.category)?.name || '';
    const stars = getStarRating(product.rating);
    const isInCart = cart.some(item => item.id === product.id);

    return `
      <article class="product-card reveal reveal-delay-${Math.min(i % 4, 4)}" data-id="${product.id}">
        <div class="product-card-image" style="background: linear-gradient(135deg, ${product.color} 0%, ${product.color}99 100%);">
          ${product.emoji}
          ${product.badge ? `<span class="product-badge ${product.badge}">${getBadgeLabel(product.badge)}</span>` : ''}
          <div class="product-card-overlay">
            <button class="btn btn-primary btn-sm" onclick="addToCart(${product.id})">
              🛒 Ajouter au panier
            </button>
          </div>
        </div>
        <div class="product-card-info">
          <div class="product-category">${catLabel}</div>
          <h3 class="product-name">${product.name}</h3>
          <p class="product-description">${product.description}</p>
          <div class="product-card-footer">
            <div>
              <div class="product-price">
                <span class="current-price">${formatPrice(product.price)}</span>
                ${product.oldPrice ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>` : ''}
              </div>
              <div class="product-rating">
                ${stars}
                <span class="rating-count">(${product.reviews})</span>
              </div>
            </div>
            <button class="add-to-cart-btn ${isInCart ? 'added' : ''}" onclick="addToCart(${product.id})" title="Ajouter au panier">
              ${isInCart ? '✓' : '+'}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  // Re-init scroll reveal for new elements
  initScrollReveal();
}

// ============================================
// CART LOGIC
// ============================================
function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  saveCart();
  updateCartUI();
  renderProducts(); // Refresh button states

  showToast(`${product.name} ajouté au panier !`);

  // Bump animation on badge
  DOM.cartBadge.classList.remove('bump');
  void DOM.cartBadge.offsetWidth; // Force reflow
  DOM.cartBadge.classList.add('bump');
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartUI();
  renderProducts();
}

function updateQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }

  saveCart();
  updateCartUI();
}

function saveCart() {
  localStorage.setItem('venteexpress_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal >= 49 ? 0 : 4.99;
  const total = subtotal + shipping;

  // Badge
  DOM.cartBadge.textContent = totalItems;
  DOM.cartBadge.classList.toggle('visible', totalItems > 0);

  // Count
  DOM.cartCount.textContent = totalItems;

  // Cart items
  if (cart.length === 0) {
    DOM.cartEmpty.style.display = 'flex';
    DOM.cartFooter.style.display = 'none';
    // Keep only the empty state
    DOM.cartItems.innerHTML = '';
    DOM.cartItems.appendChild(DOM.cartEmpty);
    DOM.cartEmpty.style.display = 'flex';
  } else {
    DOM.cartEmpty.style.display = 'none';
    DOM.cartFooter.style.display = 'block';

    const itemsHTML = cart.map(item => `
      <div class="cart-item" data-id="${item.id}">
        <div class="cart-item-image" style="background: linear-gradient(135deg, ${item.color}, ${item.color}88);">
          ${item.emoji}
        </div>
        <div class="cart-item-details">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">${formatPrice(item.price)}</div>
          <div class="cart-item-controls">
            <button class="qty-btn" onclick="updateQty(${item.id}, -1)">−</button>
            <span class="cart-item-qty">${item.qty}</span>
            <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})" title="Supprimer">🗑️</button>
      </div>
    `).join('');

    DOM.cartItems.innerHTML = itemsHTML;
  }

  // Footer
  DOM.cartSubtotal.textContent = formatPrice(subtotal);
  DOM.cartShipping.textContent = shipping === 0 ? 'Gratuite ✓' : formatPrice(shipping);
  DOM.cartShipping.style.color = shipping === 0 ? 'var(--success)' : 'var(--text-secondary)';
  DOM.cartTotal.textContent = formatPrice(total);
}

function openCart() {
  DOM.cartSidebar.classList.add('open');
  DOM.cartOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  DOM.cartSidebar.classList.remove('open');
  DOM.cartOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

// ============================================
// FILTER & SORT
// ============================================
function filterByCategory(categoryId) {
  activeCategory = categoryId;

  // Update tabs
  $$('.filter-tab').forEach(tab => {
    tab.classList.toggle('active', tab.dataset.category === categoryId);
  });

  renderProducts();

  // Scroll to products section
  document.getElementById('produits').scrollIntoView({ behavior: 'smooth' });
}

function handleSort(value) {
  sortBy = value;
  renderProducts();
}

function handleSearch(query) {
  searchQuery = query;
  renderProducts();
}

// ============================================
// EVENT LISTENERS
// ============================================
function initEventListeners() {
  // Cart
  DOM.cartBtn.addEventListener('click', openCart);
  DOM.cartClose.addEventListener('click', closeCart);
  DOM.cartOverlay.addEventListener('click', closeCart);
  DOM.cartShopBtn?.addEventListener('click', closeCart);

  // Checkout
  DOM.checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) return;
    showToast('Commande confirmée ! Merci pour votre achat 🎉');
    cart = [];
    saveCart();
    updateCartUI();
    closeCart();
  });

  // Mobile menu
  DOM.menuToggle.addEventListener('click', () => {
    DOM.navLinks.classList.toggle('open');
    DOM.menuToggle.textContent = DOM.navLinks.classList.contains('open') ? '✕' : '☰';
  });

  // Close mobile menu on link click
  DOM.navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      DOM.navLinks.classList.remove('open');
      DOM.menuToggle.textContent = '☰';
    });
  });

  // Filter tabs
  DOM.filterTabs.addEventListener('click', (e) => {
    const tab = e.target.closest('.filter-tab');
    if (!tab) return;
    filterByCategory(tab.dataset.category);
  });

  // Sort
  DOM.sortSelect.addEventListener('change', (e) => {
    handleSort(e.target.value);
  });

  // Search
  let searchTimeout;
  DOM.searchInput.addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      handleSearch(e.target.value);
    }, 300);
  });

  // Newsletter form
  DOM.newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = $('#newsletterEmail').value;
    showToast(`Merci ! ${email} a été inscrit à notre newsletter 📬`);
    DOM.newsletterForm.reset();
  });

  // Contact form
  DOM.contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Message envoyé avec succès ! Nous reviendrons vers vous rapidement ✉️');
    DOM.contactForm.reset();
  });

  // Back to top
  DOM.backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Keyboard shortcut: Escape to close cart
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCart();
      DOM.navLinks.classList.remove('open');
      DOM.menuToggle.textContent = '☰';
    }
  });

  // Active nav link on scroll
  const sections = $$('section[id]');
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 100;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      const link = DOM.navLinks.querySelector(`a[href="#${id}"]`);
      if (link) {
        if (scrollPos >= top && scrollPos < top + height) {
          DOM.navLinks.querySelectorAll('a').forEach(a => a.classList.remove('active'));
          link.classList.add('active');
        }
      }
    });
  });
}

// ============================================
// SCROLL EFFECTS
// ============================================
function initScrollEffects() {
  // Navbar scroll
  window.addEventListener('scroll', () => {
    DOM.navbar.classList.toggle('scrolled', window.scrollY > 50);
    DOM.backToTop.classList.toggle('visible', window.scrollY > 500);
  });

  // Scroll reveal
  initScrollReveal();
}

function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
  });

  $$('.reveal:not(.visible)').forEach(el => observer.observe(el));
}

// ============================================
// COUNTDOWN TIMER
// ============================================
function initCountdown() {
  // Set end date to 3 days from now
  const endDate = new Date();
  endDate.setDate(endDate.getDate() + 3);
  endDate.setHours(23, 59, 59, 0);

  function update() {
    const now = new Date();
    const diff = endDate - now;

    if (diff <= 0) {
      DOM.countDays.textContent = '00';
      DOM.countHours.textContent = '00';
      DOM.countMinutes.textContent = '00';
      DOM.countSeconds.textContent = '00';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    DOM.countDays.textContent = String(days).padStart(2, '0');
    DOM.countHours.textContent = String(hours).padStart(2, '0');
    DOM.countMinutes.textContent = String(minutes).padStart(2, '0');
    DOM.countSeconds.textContent = String(seconds).padStart(2, '0');
  }

  update();
  setInterval(update, 1000);
}

// ============================================
// UTILITY FUNCTIONS
// ============================================
function formatPrice(price) {
  return price.toFixed(2).replace('.', ',') + '€';
}

function getBadgeLabel(badge) {
  switch (badge) {
    case 'sale': return 'Promo';
    case 'new': return 'Nouveau';
    case 'hot': return 'Populaire';
    default: return '';
  }
}

function getStarRating(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast success';
  toast.innerHTML = `
    <span class="toast-icon">✅</span>
    <span class="toast-message">${message}</span>
  `;

  DOM.toastContainer.appendChild(toast);

  // Remove after animation
  setTimeout(() => {
    toast.remove();
  }, 3000);
}
