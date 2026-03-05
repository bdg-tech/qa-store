/* ============================================================
   QA Store — Data Layer & Storage Manager
   Tienda de Tecnología / Gadgets
   ============================================================ */

const APP_DATA = {

  /* ── Usuarios ──────────────────────────────────────── */
  users: [
    { username: 'comprador', password: 'compra123', name: 'Carlos Méndez', role: 'Comprador', avatar: 'CM' },
    { username: 'invitado',  password: 'invitado123', name: 'Laura Pérez', role: 'Invitado',  avatar: 'LP' },
    { username: 'bloqueado', password: 'bloqueado123', name: 'Roberto Díaz', role: 'Bloqueado', avatar: 'RD', locked: true }
  ],

  /* ── Categorías ────────────────────────────────────── */
  categories: [
    { id: 'laptops',      name: 'Laptops',      icon: '💻', gradient: 'linear-gradient(135deg, #667eea, #764ba2)' },
    { id: 'auriculares',  name: 'Auriculares',  icon: '🎧', gradient: 'linear-gradient(135deg, #06b6d4, #10b981)' },
    { id: 'smartphones',  name: 'Smartphones',  icon: '📱', gradient: 'linear-gradient(135deg, #3b82f6, #6366f1)' },
    { id: 'accesorios',   name: 'Accesorios',   icon: '⌨️', gradient: 'linear-gradient(135deg, #f97316, #ef4444)' },
    { id: 'camaras',      name: 'Cámaras',      icon: '📷', gradient: 'linear-gradient(135deg, #ec4899, #8b5cf6)' }
  ],

  /* ── Productos (18) ────────────────────────────────── */
  products: [
    // ── Laptops (4) ──
    {
      id: 'PROD-001', name: 'UltraBook Pro X1', category: 'laptops',
      price: 1299.99, originalPrice: 1499.99,
      rating: 4.7, reviews: 234,
      description: 'Laptop ultradelgada con pantalla de 14" QHD, procesador de última generación y 16GB de RAM. Ideal para profesionales que buscan potencia y portabilidad.',
      specs: ['Pantalla 14" QHD (2560×1440)', '16GB RAM DDR5', 'SSD 512GB NVMe', 'Batería hasta 12 horas', 'Peso: 1.2 kg'],
      stock: 15, badge: 'Popular',
      gradient: 'linear-gradient(135deg, #667eea, #764ba2)', emoji: '💻'
    },
    {
      id: 'PROD-002', name: 'Gaming Titan R7', category: 'laptops',
      price: 1899.99, originalPrice: null,
      rating: 4.8, reviews: 187,
      description: 'Portátil gaming de alto rendimiento con GPU dedicada, pantalla 165Hz y sistema de refrigeración avanzado. Domina cualquier juego.',
      specs: ['Pantalla 15.6" FHD 165Hz', '32GB RAM DDR5', 'SSD 1TB NVMe', 'GPU 8GB GDDR6', 'Teclado RGB mecánico'],
      stock: 8, badge: 'Nuevo',
      gradient: 'linear-gradient(135deg, #4f46e5, #7c3aed)', emoji: '🎮'
    },
    {
      id: 'PROD-003', name: 'CloudBook Air 13', category: 'laptops',
      price: 799.99, originalPrice: 899.99,
      rating: 4.3, reviews: 456,
      description: 'La laptop más ligera de nuestra línea. Perfecta para estudiantes y trabajo remoto con batería de larga duración.',
      specs: ['Pantalla 13.3" FHD IPS', '8GB RAM LPDDR4X', 'SSD 256GB', 'Batería hasta 15 horas', 'Peso: 0.98 kg'],
      stock: 23, badge: 'Oferta',
      gradient: 'linear-gradient(135deg, #818cf8, #a78bfa)', emoji: '☁️'
    },
    {
      id: 'PROD-004', name: 'WorkStation Elite 17', category: 'laptops',
      price: 2499.99, originalPrice: null,
      rating: 4.9, reviews: 89,
      description: 'Estación de trabajo profesional con pantalla 4K, ideal para diseño gráfico, edición de video y desarrollo de software.',
      specs: ['Pantalla 17" 4K OLED', '64GB RAM DDR5', 'SSD 2TB NVMe', 'GPU profesional 12GB', 'Certificación ISV'],
      stock: 5, badge: null,
      gradient: 'linear-gradient(135deg, #475569, #1e293b)', emoji: '🖥️'
    },

    // ── Auriculares (4) ──
    {
      id: 'PROD-005', name: 'SoundMax Pro ANC', category: 'auriculares',
      price: 349.99, originalPrice: 399.99,
      rating: 4.6, reviews: 512,
      description: 'Auriculares premium con cancelación de ruido activa de última generación. Sonido envolvente y comodidad suprema para largas sesiones.',
      specs: ['Cancelación de ruido activa', 'Bluetooth 5.3', 'Batería 40 horas', 'Audio Hi-Res certificado', 'Estuche incluido'],
      stock: 30, badge: 'Popular',
      gradient: 'linear-gradient(135deg, #06b6d4, #10b981)', emoji: '🎧'
    },
    {
      id: 'PROD-006', name: 'BassElite Wireless X', category: 'auriculares',
      price: 179.99, originalPrice: null,
      rating: 4.4, reviews: 328,
      description: 'Graves profundos y potentes con driver de 50mm. Diseño plegable y micrófono integrado de alta definición.',
      specs: ['Driver 50mm neodimio', 'Bluetooth 5.2', 'Batería 30 horas', 'Plegables', 'Micrófono HD'],
      stock: 42, badge: 'Nuevo',
      gradient: 'linear-gradient(135deg, #14b8a6, #059669)', emoji: '🎵'
    },
    {
      id: 'PROD-007', name: 'StudioPods Ultra', category: 'auriculares',
      price: 249.99, originalPrice: null,
      rating: 4.5, reviews: 203,
      description: 'Earbuds true wireless con sonido de estudio. Resistentes al agua IPX5, ideales para deporte y uso diario.',
      specs: ['True Wireless', 'IPX5 resistente al agua', 'ANC adaptativo', 'Carga inalámbrica', '8h + 24h con estuche'],
      stock: 18, badge: null,
      gradient: 'linear-gradient(135deg, #0ea5e9, #06b6d4)', emoji: '🎶'
    },
    {
      id: 'PROD-008', name: 'SportBuds Extreme', category: 'auriculares',
      price: 129.99, originalPrice: 159.99,
      rating: 4.2, reviews: 671,
      description: 'Los auriculares deportivos definitivos. Ganchos de sujeción seguros, resistencia IPX7 y sonido motivador.',
      specs: ['Ganchos ergonómicos', 'IPX7 sumergible', 'Bluetooth 5.0', 'Batería 10h', 'Carga rápida 10min=1h'],
      stock: 55, badge: 'Oferta',
      gradient: 'linear-gradient(135deg, #22d3ee, #34d399)', emoji: '🏃'
    },

    // ── Smartphones (3) ──
    {
      id: 'PROD-009', name: 'NexPhone 15 Pro', category: 'smartphones',
      price: 999.99, originalPrice: null,
      rating: 4.8, reviews: 1024,
      description: 'El smartphone insignia con cámara de 200MP, pantalla AMOLED 120Hz y el procesador más rápido del mercado.',
      specs: ['Pantalla 6.7" AMOLED 120Hz', 'Cámara 200MP + 50MP + 12MP', '256GB almacenamiento', 'Batería 5000mAh', '5G / Wi-Fi 7'],
      stock: 12, badge: 'Popular',
      gradient: 'linear-gradient(135deg, #3b82f6, #6366f1)', emoji: '📱'
    },
    {
      id: 'PROD-010', name: 'PixelVision S24', category: 'smartphones',
      price: 849.99, originalPrice: 949.99,
      rating: 4.6, reviews: 756,
      description: 'Fotografía computacional de vanguardia con IA integrada. La mejor cámara nocturna del mercado.',
      specs: ['Pantalla 6.4" Dynamic AMOLED', 'Cámara IA 108MP', '128GB almacenamiento', 'Batería 4700mAh', 'Android 16'],
      stock: 20, badge: 'Oferta',
      gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)', emoji: '✨'
    },
    {
      id: 'PROD-011', name: 'BudgetPro Max', category: 'smartphones',
      price: 449.99, originalPrice: null,
      rating: 4.3, reviews: 892,
      description: 'Rendimiento premium a precio accesible. Pantalla amplia, batería de larga duración y cámara versátil.',
      specs: ['Pantalla 6.5" IPS LCD 90Hz', 'Cámara 64MP + 8MP + 2MP', '128GB + microSD', 'Batería 6000mAh', 'Carga rápida 33W'],
      stock: 35, badge: 'Nuevo',
      gradient: 'linear-gradient(135deg, #2563eb, #4f46e5)', emoji: '🌟'
    },

    // ── Accesorios (4) ──
    {
      id: 'PROD-012', name: 'MechaKeys RGB Pro', category: 'accesorios',
      price: 159.99, originalPrice: null,
      rating: 4.7, reviews: 445,
      description: 'Teclado mecánico hot-swappable con iluminación RGB personalizable por tecla. Switches intercambiables.',
      specs: ['Switches mecánicos hot-swap', 'RGB por tecla', 'USB-C desmontable', 'Reposa-muñecas magnético', 'Layout español'],
      stock: 25, badge: 'Popular',
      gradient: 'linear-gradient(135deg, #f97316, #ef4444)', emoji: '⌨️'
    },
    {
      id: 'PROD-013', name: 'ErgoMouse Wireless', category: 'accesorios',
      price: 89.99, originalPrice: 109.99,
      rating: 4.4, reviews: 337,
      description: 'Ratón ergonómico inalámbrico con sensor de 26000 DPI. Diseño que reduce la fatiga en largas jornadas.',
      specs: ['Sensor 26000 DPI', 'Ergonómico vertical', 'Bluetooth + Dongle 2.4GHz', 'Batería recargable', '6 botones programables'],
      stock: 40, badge: 'Oferta',
      gradient: 'linear-gradient(135deg, #fb923c, #f97316)', emoji: '🖱️'
    },
    {
      id: 'PROD-014', name: 'PowerBank 20K Ultra', category: 'accesorios',
      price: 49.99, originalPrice: null,
      rating: 4.1, reviews: 823,
      description: 'Cargador portátil de 20000mAh con carga rápida PD 65W. Carga tu laptop y smartphone simultáneamente.',
      specs: ['20000mAh capacidad', 'PD 65W / QC 3.0', '3 puertos (2 USB-C + 1 USB-A)', 'Pantalla LED', 'Peso: 350g'],
      stock: 60, badge: null,
      gradient: 'linear-gradient(135deg, #f59e0b, #f97316)', emoji: '🔋'
    },
    {
      id: 'PROD-015', name: 'Hub USB-C 7 en 1', category: 'accesorios',
      price: 69.99, originalPrice: null,
      rating: 4.5, reviews: 198,
      description: 'Hub multipuerto para expandir tu conectividad. Compatible con laptops, tablets y smartphones USB-C.',
      specs: ['HDMI 4K@60Hz', '2x USB-A 3.0', 'USB-C PD 100W', 'Lector SD/microSD', 'Ethernet Gigabit'],
      stock: 33, badge: 'Nuevo',
      gradient: 'linear-gradient(135deg, #ea580c, #dc2626)', emoji: '🔌'
    },

    // ── Cámaras (3) ──
    {
      id: 'PROD-016', name: 'ActionCam 4K Ultra', category: 'camaras',
      price: 399.99, originalPrice: 449.99,
      rating: 4.6, reviews: 567,
      description: 'Cámara de acción 4K 60fps con estabilización avanzada. Sumergible hasta 10m sin carcasa.',
      specs: ['Video 4K 60fps', 'Estabilización EIS', 'Sumergible 10m', 'Pantalla táctil 2"', 'Wi-Fi + Bluetooth'],
      stock: 14, badge: 'Popular',
      gradient: 'linear-gradient(135deg, #ec4899, #8b5cf6)', emoji: '📹'
    },
    {
      id: 'PROD-017', name: 'InstaPrint Mini', category: 'camaras',
      price: 129.99, originalPrice: null,
      rating: 4.3, reviews: 312,
      description: 'Cámara instantánea digital con impresión en el momento. Filtros creativos y conectividad al smartphone.',
      specs: ['Impresión ZINK', 'Pantalla 2.4"', 'Filtros creativos', 'Bluetooth / App', 'Memoria 256MB + microSD'],
      stock: 22, badge: 'Nuevo',
      gradient: 'linear-gradient(135deg, #f472b6, #e879f9)', emoji: '📸'
    },
    {
      id: 'PROD-018', name: 'DroneView Pro X3', category: 'camaras',
      price: 799.99, originalPrice: null,
      rating: 4.8, reviews: 145,
      description: 'Drone con cámara 4K y gimbal de 3 ejes. Vuelo autónomo inteligente con evasión de obstáculos 360°.',
      specs: ['Cámara 4K gimbal 3 ejes', 'Vuelo 35 minutos', 'Alcance 10km', 'Evasión 360° obstáculos', 'GPS + GLONASS'],
      stock: 7, badge: null,
      gradient: 'linear-gradient(135deg, #a855f7, #6366f1)', emoji: '🚁'
    }
  ]
};

/* ============================================================
   Storage Manager — localStorage CRUD
   ============================================================ */
const Storage = {
  _KEY_USER: 'qa_store_user',
  _KEY_CART: 'qa_store_cart',
  _KEY_WISHLIST: 'qa_store_wishlist',
  _KEY_ORDERS: 'qa_store_orders',

  /* ── Auth ──────────────────────────────────────────── */
  getUser()  { try { return JSON.parse(localStorage.getItem(this._KEY_USER)); } catch { return null; } },
  setUser(u) { localStorage.setItem(this._KEY_USER, JSON.stringify(u)); },
  clearUser(){ localStorage.removeItem(this._KEY_USER); },

  /* ── Cart ──────────────────────────────────────────── */
  getCart() {
    try { return JSON.parse(localStorage.getItem(this._KEY_CART)) || []; } catch { return []; }
  },
  saveCart(cart) { localStorage.setItem(this._KEY_CART, JSON.stringify(cart)); },

  addToCart(productId, qty = 1) {
    const cart = this.getCart();
    const existing = cart.find(i => i.productId === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ productId, qty });
    }
    this.saveCart(cart);
    return cart;
  },
  updateCartQty(productId, qty) {
    let cart = this.getCart();
    if (qty <= 0) {
      cart = cart.filter(i => i.productId !== productId);
    } else {
      const item = cart.find(i => i.productId === productId);
      if (item) item.qty = qty;
    }
    this.saveCart(cart);
    return cart;
  },
  removeFromCart(productId) {
    const cart = this.getCart().filter(i => i.productId !== productId);
    this.saveCart(cart);
    return cart;
  },
  clearCart() { localStorage.removeItem(this._KEY_CART); },
  getCartCount() {
    return this.getCart().reduce((sum, i) => sum + i.qty, 0);
  },
  getCartTotal() {
    const cart = this.getCart();
    return cart.reduce((sum, item) => {
      const product = APP_DATA.products.find(p => p.id === item.productId);
      return sum + (product ? product.price * item.qty : 0);
    }, 0);
  },

  /* ── Wishlist ──────────────────────────────────────── */
  getWishlist() {
    try { return JSON.parse(localStorage.getItem(this._KEY_WISHLIST)) || []; } catch { return []; }
  },
  saveWishlist(list) { localStorage.setItem(this._KEY_WISHLIST, JSON.stringify(list)); },
  toggleWishlist(productId) {
    const list = this.getWishlist();
    const idx = list.indexOf(productId);
    if (idx >= 0) { list.splice(idx, 1); } else { list.push(productId); }
    this.saveWishlist(list);
    return list;
  },
  isInWishlist(productId) { return this.getWishlist().includes(productId); },

  /* ── Orders ────────────────────────────────────────── */
  getOrders() {
    try { return JSON.parse(localStorage.getItem(this._KEY_ORDERS)) || []; } catch { return []; }
  },
  saveOrder(order) {
    const orders = this.getOrders();
    orders.push(order);
    localStorage.setItem(this._KEY_ORDERS, JSON.stringify(orders));
    return order;
  },
  getNextOrderId() {
    const orders = this.getOrders();
    return 'ORD-' + String(orders.length + 1).padStart(4, '0');
  },

  /* ── Utils ─────────────────────────────────────────── */
  getProduct(id)  { return APP_DATA.products.find(p => p.id === id) || null; },
  getCategory(id) { return APP_DATA.categories.find(c => c.id === id) || null; },

  resetData() {
    localStorage.removeItem(this._KEY_CART);
    localStorage.removeItem(this._KEY_WISHLIST);
    localStorage.removeItem(this._KEY_ORDERS);
  }
};

/* ── Price formatter ─────────────────────────────────── */
function formatPrice(n) {
  return '$' + n.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/* ── Discount % ──────────────────────────────────────── */
function discountPercent(original, current) {
  if (!original || original <= current) return 0;
  return Math.round(((original - current) / original) * 100);
}

/* ── Star rating HTML ────────────────────────────────── */
function starsHTML(rating) {
  let html = '';
  const full = Math.floor(rating);
  const half = rating - full >= 0.3;
  for (let i = 0; i < full; i++) html += '<span class="star full">★</span>';
  if (half) html += '<span class="star half">★</span>';
  const empty = 5 - full - (half ? 1 : 0);
  for (let i = 0; i < empty; i++) html += '<span class="star empty">★</span>';
  return html;
}
