/* ============================================================
   QA Store — Common UI Components
   Header, navigation, toasts, helpers
   ============================================================ */

const UI = {

  /* ── Render top header + nav ───────────────────────── */
  renderHeader(activePage) {
    if (!Auth.requireAuth()) return;
    const user = Auth.getCurrentUser();
    const cartCount = Storage.getCartCount();
    const wishCount = Storage.getWishlist().length;

    // Header
    const header = document.getElementById('app-header');
    if (!header) return;
    header.innerHTML = `
      <div class="header-inner" data-test="header">
        <a href="catalog.html" class="header-logo" data-test="header-logo">
          ${Visuals.brandMark()}
          <span class="logo-text">QA Store</span>
        </a>

        <div class="header-search" data-test="header-search">
          <span class="search-icon">${Visuals.icon('search')}</span>
          <input type="text" id="globalSearch" placeholder="Buscar productos..." data-test="search-global" autocomplete="off" />
        </div>

        <nav class="header-nav" data-test="header-nav">
          <a href="catalog.html" class="nav-link ${activePage === 'catalog' ? 'active' : ''}" data-test="nav-catalog">
            <span class="nav-icon">${Visuals.icon('catalog')}</span>
            <span>Catálogo</span>
          </a>
          <a href="wishlist.html" class="nav-link ${activePage === 'wishlist' ? 'active' : ''}" data-test="nav-wishlist">
            <span class="nav-icon">${Visuals.icon('heart')}</span>
            <span>Favoritos</span>
            ${wishCount > 0 ? `<span class="nav-badge" data-test="wishlist-count">${wishCount}</span>` : ''}
          </a>
          <a href="cart.html" class="nav-link ${activePage === 'cart' ? 'active' : ''}" data-test="nav-cart">
            <span class="nav-icon">${Visuals.icon('cart')}</span>
            <span>Carrito</span>
            ${cartCount > 0 ? `<span class="nav-badge" data-test="cart-count">${cartCount}</span>` : ''}
          </a>
        </nav>

        <div class="header-user" data-test="header-user">
          <div class="header-avatar" data-test="user-avatar">${user.avatar}</div>
          <span class="header-username" data-test="user-name">${user.name.split(' ')[0]}</span>
          <button class="btn-logout" data-test="btn-logout" onclick="Auth.logout()" title="Cerrar sesión">
            ${Visuals.icon('logout')}
          </button>
        </div>
      </div>
    `;

    // Global search — redirect to catalog with query
    const searchInput = document.getElementById('globalSearch');
    if (searchInput) {
      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && searchInput.value.trim()) {
          window.location.href = `catalog.html?search=${encodeURIComponent(searchInput.value.trim())}`;
        }
      });
    }
  },

  /* ── Toast notification ────────────────────────────── */
  toast(message, type = 'success', duration = 3000) {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const icons = {
      success: Visuals.icon('success'),
      error: Visuals.icon('note'),
      warning: Visuals.icon('badge'),
      info: Visuals.icon('package')
    };

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.setAttribute('data-test', 'toast');
    toast.innerHTML = `
      <span class="toast-icon">${icons[type] || icons.info}</span>
      <span class="toast-message">${message}</span>
      <button class="toast-close" onclick="this.parentElement.remove()">×</button>
    `;

    container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, duration);
  },

  /* ── Product card HTML ─────────────────────────────── */
  productCard(product) {
    const inWishlist = Storage.isInWishlist(product.id);
    const discount = discountPercent(product.originalPrice, product.price);
    const cat = Storage.getCategory(product.category);

    return `
      <div class="product-card" data-test="product-card" data-product-id="${product.id}">
        <a href="product.html?id=${product.id}" class="product-image-link">
          ${Visuals.renderProductMedia(product, 'card')}
        </a>
        <button class="wishlist-toggle ${inWishlist ? 'active' : ''}" data-test="btn-wishlist-toggle" data-product-id="${product.id}" onclick="UI.toggleWishlist('${product.id}', this)">
          ${inWishlist ? Visuals.icon('heartFilled') : Visuals.icon('heart')}
        </button>
        <div class="product-info">
          <span class="product-category-tag" data-test="product-category">${cat ? Visuals.categoryTag(cat) : product.category}</span>
          <a href="product.html?id=${product.id}" class="product-name" data-test="product-name">${product.name}</a>
          <div class="product-rating" data-test="product-rating">
            ${starsHTML(product.rating)}
            <span class="rating-text">${product.rating} (${product.reviews})</span>
          </div>
          <div class="product-price" data-test="product-price">
            <span class="price-current">${formatPrice(product.price)}</span>
            ${product.originalPrice ? `<span class="price-original">${formatPrice(product.originalPrice)}</span>` : ''}
            ${discount > 0 ? `<span class="price-discount" data-test="product-discount">-${discount}%</span>` : ''}
          </div>
          <button class="btn btn-primary btn-add-to-cart" data-test="btn-add-to-cart" data-product-id="${product.id}" onclick="UI.addToCart('${product.id}')">
            ${Visuals.icon('cart')}
            Agregar al carrito
          </button>
        </div>
      </div>
    `;
  },

  /* ── Add to cart action ────────────────────────────── */
  addToCart(productId) {
    const product = Storage.getProduct(productId);
    if (!product) return;
    Storage.addToCart(productId, 1);
    UI.toast(`${product.name} agregado al carrito`, 'success');
    UI.updateCartBadge();
  },

  /* ── Toggle wishlist action ────────────────────────── */
  toggleWishlist(productId, btn) {
    const product = Storage.getProduct(productId);
    if (!product) return;
    const list = Storage.toggleWishlist(productId);
    const isNow = list.includes(productId);

    if (btn) {
      btn.classList.toggle('active', isNow);
      btn.innerHTML = isNow ? Visuals.icon('heartFilled') : Visuals.icon('heart');
    }

    // Update all toggle buttons for this product on the page
    document.querySelectorAll(`[data-test="btn-wishlist-toggle"][data-product-id="${productId}"]`).forEach(b => {
      b.classList.toggle('active', isNow);
      b.innerHTML = isNow ? Visuals.icon('heartFilled') : Visuals.icon('heart');
    });

    UI.toast(
      isNow ? `${product.name} agregado a favoritos` : `${product.name} eliminado de favoritos`,
      isNow ? 'success' : 'info'
    );
    UI.updateWishlistBadge();
  },

  /* ── Update badges ─────────────────────────────────── */
  updateCartBadge() {
    const count = Storage.getCartCount();
    const badge = document.querySelector('[data-test="cart-count"]');
    const navLink = document.querySelector('[data-test="nav-cart"]');
    if (badge) {
      badge.textContent = count;
      badge.style.display = count > 0 ? '' : 'none';
    } else if (count > 0 && navLink) {
      navLink.insertAdjacentHTML('beforeend', `<span class="nav-badge" data-test="cart-count">${count}</span>`);
    }
  },

  updateWishlistBadge() {
    const count = Storage.getWishlist().length;
    const badge = document.querySelector('[data-test="wishlist-count"]');
    const navLink = document.querySelector('[data-test="nav-wishlist"]');
    if (badge) {
      badge.textContent = count;
      badge.style.display = count > 0 ? '' : 'none';
    } else if (count > 0 && navLink) {
      navLink.insertAdjacentHTML('beforeend', `<span class="nav-badge" data-test="wishlist-count">${count}</span>`);
    }
  },

  /* ── Empty state ───────────────────────────────────── */
  emptyState(icon, title, message, actionHtml = '') {
    return `
      <div class="empty-state" data-test="empty-state">
        <span class="empty-icon">${icon}</span>
        <h3>${title}</h3>
        <p>${message}</p>
        ${actionHtml}
      </div>
    `;
  }
};
