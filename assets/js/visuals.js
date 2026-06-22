const Visuals = (() => {
  const icon = (paths, extra = '') => `
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ${extra}>
      ${paths}
    </svg>
  `;

  const ICONS = {
    brand: `
      <svg viewBox="0 0 64 64" aria-hidden="true" fill="none">
        <defs>
          <linearGradient id="brandGradient" x1="12" y1="10" x2="52" y2="54" gradientUnits="userSpaceOnUse">
            <stop stop-color="#68e1fd" />
            <stop offset="1" stop-color="#2563eb" />
          </linearGradient>
        </defs>
        <rect x="8" y="10" width="48" height="44" rx="14" fill="#091120" />
        <path d="M20 24h24" stroke="url(#brandGradient)" stroke-width="4" stroke-linecap="round" />
        <path d="M18 34h28" stroke="#f8fafc" stroke-opacity=".9" stroke-width="4" stroke-linecap="round" />
        <path d="M26 44h18" stroke="#7dd3fc" stroke-width="4" stroke-linecap="round" />
        <circle cx="48" cy="20" r="4" fill="#38bdf8" />
      </svg>
    `,
    search: icon('<circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path>'),
    catalog: icon('<rect x="3.5" y="4" width="7" height="7" rx="1.5"></rect><rect x="13.5" y="4" width="7" height="7" rx="1.5"></rect><rect x="3.5" y="13" width="7" height="7" rx="1.5"></rect><rect x="13.5" y="13" width="7" height="7" rx="1.5"></rect>'),
    heart: icon('<path d="M12 20.5s-6.5-3.9-8.4-8A5.1 5.1 0 0 1 12 6a5.1 5.1 0 0 1 8.4 6.5C18.5 16.6 12 20.5 12 20.5Z"></path>'),
    heartFilled: `
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
        <path d="M12 20.7c-.3 0-.6-.1-.9-.3-1.2-.8-7-4.5-8.6-8.2A5.7 5.7 0 0 1 12 5.4a5.7 5.7 0 0 1 9.5 6.8c-1.6 3.7-7.4 7.4-8.6 8.2-.3.2-.6.3-.9.3Z"></path>
      </svg>
    `,
    cart: icon('<circle cx="9" cy="20" r="1.3"></circle><circle cx="18" cy="20" r="1.3"></circle><path d="M3 4h2.5l2.1 9.4a1.4 1.4 0 0 0 1.4 1.1h8.6a1.4 1.4 0 0 0 1.4-1.1L21 7H7.1"></path>'),
    logout: icon('<path d="M9 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3"></path><path d="M16 17l5-5-5-5"></path><path d="M21 12H9"></path>'),
    plus: icon('<path d="M12 5v14"></path><path d="M5 12h14"></path>'),
    minus: icon('<path d="M5 12h14"></path>'),
    trash: icon('<path d="M4 7h16"></path><path d="M9 11v6"></path><path d="M15 11v6"></path><path d="M6.5 7l1 11a2 2 0 0 0 2 1.8h5a2 2 0 0 0 2-1.8l1-11"></path><path d="M9 7V4.8A1.8 1.8 0 0 1 10.8 3h2.4A1.8 1.8 0 0 1 15 4.8V7"></path>'),
    success: icon('<path d="m5 12 4.2 4.2L19 6.5"></path>'),
    package: icon('<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"></path><path d="M12 12 4 7.5"></path><path d="M12 12l8-4.5"></path><path d="M12 21v-9"></path>'),
    truck: icon('<path d="M3 7h11v8H3z"></path><path d="M14 10h4l3 3v2h-7z"></path><circle cx="7.5" cy="18" r="1.5"></circle><circle cx="18" cy="18" r="1.5"></circle>'),
    rocket: icon('<path d="M13 4c3 0 5 2.2 5 5.3 0 3.8-2.7 7.3-6 8.7-1.3-.6-2.6-1.8-3.4-3.2C10 8.7 11.4 4 13 4Z"></path><path d="M8.5 15.2 6 18l-1-4 3.5-2.3"></path><path d="M14.8 8.5h.01"></path>'),
    store: icon('<path d="M4 9.5 6 5h12l2 4.5"></path><path d="M5 9.5h14v9.5H5z"></path><path d="M9 14h6"></path>'),
    note: icon('<path d="M7 3h10a2 2 0 0 1 2 2v14l-4-3-4 3-4-3-4 3V5a2 2 0 0 1 2-2h2"></path><path d="M9 8h6"></path><path d="M9 12h6"></path>'),
    mail: icon('<rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="m4 7 8 6 8-6"></path>'),
    location: icon('<path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10Z"></path><circle cx="12" cy="11" r="2.2"></circle>'),
    user: icon('<circle cx="12" cy="8" r="3"></circle><path d="M5.5 19a6.5 6.5 0 0 1 13 0"></path>'),
    badge: icon('<path d="M12 3 9.5 8 4 8.7l4 3.8-1 5.5L12 15l5 3-1-5.5 4-3.8L14.5 8 12 3Z"></path>'),
    camera: icon('<path d="M5 8h3l1.4-2h5.2L16 8h3a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Z"></path><circle cx="12" cy="13" r="3.2"></circle>'),
    laptop: icon('<rect x="4" y="5" width="16" height="10" rx="1.8"></rect><path d="M2.5 18h19"></path>'),
    headphones: icon('<path d="M5 13a7 7 0 0 1 14 0"></path><rect x="4" y="12" width="3" height="7" rx="1.4"></rect><rect x="17" y="12" width="3" height="7" rx="1.4"></rect>'),
    smartphone: icon('<rect x="7" y="3.5" width="10" height="17" rx="2.3"></rect><path d="M10.5 6.5h3"></path><circle cx="12" cy="17.2" r=".8" fill="currentColor" stroke="none"></circle>'),
    accessories: icon('<path d="M7 7h10v10H7z"></path><path d="M10 10h4"></path><path d="M10 14h4"></path><path d="M4 12h3"></path><path d="M17 12h3"></path>'),
    box: icon('<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"></path><path d="M12 12 4 7.5"></path><path d="M12 12l8-4.5"></path><path d="M12 21v-9"></path>')
  };

  const PRODUCT_MEDIA = {
    'PROD-001': { key: 'laptop', tone: 'cobalt', label: '14" QHD' },
    'PROD-002': { key: 'gaming', tone: 'violet', label: '165Hz GPU' },
    'PROD-003': { key: 'air', tone: 'sky', label: 'Ultra Light' },
    'PROD-004': { key: 'workstation', tone: 'slate', label: '4K OLED' },
    'PROD-005': { key: 'headphones', tone: 'teal', label: 'ANC' },
    'PROD-006': { key: 'audio', tone: 'green', label: '50mm Bass' },
    'PROD-007': { key: 'earbuds', tone: 'blue', label: 'Wireless' },
    'PROD-008': { key: 'sportbuds', tone: 'mint', label: 'IPX7' },
    'PROD-009': { key: 'phonePro', tone: 'indigo', label: '200MP' },
    'PROD-010': { key: 'phoneCamera', tone: 'purple', label: 'AI Camera' },
    'PROD-011': { key: 'phoneLite', tone: 'royal', label: '6000mAh' },
    'PROD-012': { key: 'keyboard', tone: 'amber', label: 'Hot Swap' },
    'PROD-013': { key: 'mouse', tone: 'orange', label: '26K DPI' },
    'PROD-014': { key: 'battery', tone: 'gold', label: '20K PD' },
    'PROD-015': { key: 'hub', tone: 'coral', label: '7 in 1' },
    'PROD-016': { key: 'actioncam', tone: 'pink', label: '4K 60fps' },
    'PROD-017': { key: 'instacam', tone: 'rose', label: 'Instant' },
    'PROD-018': { key: 'drone', tone: 'fuchsia', label: '10km GPS' }
  };

  const MEDIA_ART = {
    laptop: icon('<rect x="4" y="5.5" width="16" height="10" rx="2"></rect><path d="M2.5 18h19"></path><path d="M8 9h8"></path>', 'class="product-media-svg"'),
    gaming: icon('<rect x="4" y="5.5" width="16" height="10" rx="2"></rect><path d="M2.5 18h19"></path><path d="M9 10h6"></path><path d="M12 8.5v3"></path>', 'class="product-media-svg"'),
    air: icon('<rect x="4" y="6" width="16" height="9" rx="2"></rect><path d="M3 18h18"></path><path d="M8 9.5c.9-1.2 1.8-1.8 3.1-1.8 1.2 0 2 .4 2.6 1.2 1.8-.1 3 .9 3 2.4 0 1.4-1 2.2-2.8 2.2H9.8c-1.8 0-2.8-.8-2.8-2.1 0-.9.4-1.5 1-1.9Z"></path>', 'class="product-media-svg"'),
    workstation: icon('<rect x="5" y="4.5" width="14" height="11" rx="1.8"></rect><path d="M9 19h6"></path><path d="M12 15.5v3.5"></path>', 'class="product-media-svg"'),
    headphones: icon('<path d="M6 12a6 6 0 1 1 12 0"></path><rect x="4.5" y="11.5" width="3.5" height="7" rx="1.5"></rect><rect x="16" y="11.5" width="3.5" height="7" rx="1.5"></rect>', 'class="product-media-svg"'),
    audio: icon('<path d="M6 12a6 6 0 1 1 12 0"></path><rect x="4.5" y="11.5" width="3.5" height="7" rx="1.5"></rect><rect x="16" y="11.5" width="3.5" height="7" rx="1.5"></rect><path d="M12 9v6"></path>', 'class="product-media-svg"'),
    earbuds: icon('<path d="M9 8.5a2 2 0 0 0-2 2v4.5a2 2 0 1 0 2 0v-2.5"></path><path d="M15 8.5a2 2 0 0 1 2 2v4.5a2 2 0 1 1-2 0v-2.5"></path>', 'class="product-media-svg"'),
    sportbuds: icon('<path d="M8 8.5a2 2 0 0 0-2 2v5"></path><path d="M16 8.5a2 2 0 0 1 2 2v5"></path><path d="M7 10.5c-1.5.5-2.5 1.8-2.5 3.6"></path><path d="M17 10.5c1.5.5 2.5 1.8 2.5 3.6"></path>', 'class="product-media-svg"'),
    phonePro: icon('<rect x="7" y="3.5" width="10" height="17" rx="2.5"></rect><circle cx="12" cy="16.8" r=".8" fill="currentColor" stroke="none"></circle><rect x="9" y="6.7" width="6" height="6" rx="1.2"></rect>', 'class="product-media-svg"'),
    phoneCamera: icon('<rect x="7" y="3.5" width="10" height="17" rx="2.5"></rect><circle cx="12" cy="10" r="2.2"></circle><path d="M10 6.5h4"></path>', 'class="product-media-svg"'),
    phoneLite: icon('<rect x="7" y="3.5" width="10" height="17" rx="2.5"></rect><path d="M10 6.5h4"></path><path d="M9 12h6"></path>', 'class="product-media-svg"'),
    keyboard: icon('<rect x="3.5" y="8" width="17" height="8" rx="2"></rect><path d="M7 11h.01"></path><path d="M10 11h.01"></path><path d="M13 11h.01"></path><path d="M16 11h.01"></path><path d="M8 14h8"></path>', 'class="product-media-svg"'),
    mouse: icon('<path d="M12 4c3 0 5 2 5 5v4c0 3-2 6-5 6s-5-3-5-6V9c0-3 2-5 5-5Z"></path><path d="M12 4v4"></path>', 'class="product-media-svg"'),
    battery: icon('<rect x="4" y="8" width="15" height="8" rx="1.8"></rect><path d="M19 10h1.5a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H19"></path><path d="m10 10-1.2 2H12l-1 2"></path>', 'class="product-media-svg"'),
    hub: icon('<rect x="5" y="9" width="14" height="6" rx="2"></rect><path d="M7.5 12h.01"></path><path d="M10.5 12h.01"></path><path d="M13.5 12h.01"></path><path d="M16.5 12h.01"></path>', 'class="product-media-svg"'),
    actioncam: icon('<rect x="4" y="8" width="16" height="8" rx="2"></rect><circle cx="12" cy="12" r="2.5"></circle><path d="M6 8V6h4"></path>', 'class="product-media-svg"'),
    instacam: icon('<rect x="5" y="7.5" width="14" height="9" rx="2"></rect><circle cx="12" cy="12" r="2.2"></circle><path d="M8 7.5V6h3"></path>', 'class="product-media-svg"'),
    drone: icon('<circle cx="8" cy="8" r="2"></circle><circle cx="16" cy="8" r="2"></circle><circle cx="8" cy="16" r="2"></circle><circle cx="16" cy="16" r="2"></circle><rect x="10" y="10" width="4" height="4" rx="1"></rect><path d="M9.4 9.4 6.8 6.8"></path><path d="M14.6 9.4l2.6-2.6"></path><path d="M9.4 14.6l-2.6 2.6"></path><path d="M14.6 14.6l2.6 2.6"></path>', 'class="product-media-svg"')
  };

  const categoryIconKey = {
    laptops: 'laptop',
    auriculares: 'headphones',
    smartphones: 'smartphone',
    accesorios: 'accessories',
    camaras: 'camera'
  };

  const CATEGORY_IMAGES = {
    laptops: 'assets/images/products/category-laptops.png',
    auriculares: 'assets/images/products/category-auriculares.png',
    smartphones: 'assets/images/products/category-smartphones.png',
    accesorios: 'assets/images/products/category-accesorios.png',
    camaras: 'assets/images/products/category-camaras.png'
  };

  const DETAIL_IMAGES = {
    laptops: 'assets/images/detail/detail-laptops.png',
    auriculares: 'assets/images/detail/detail-auriculares.png',
    smartphones: 'assets/images/detail/detail-smartphones.png',
    accesorios: 'assets/images/detail/detail-accesorios.png',
    camaras: 'assets/images/detail/detail-camaras.png'
  };

  function getIcon(name) {
    return ICONS[name] || ICONS.badge;
  }

  function brandMark() {
    return `<span class="brand-mark" aria-hidden="true">${ICONS.brand}</span>`;
  }

  function categoryTag(category) {
    const key = categoryIconKey[category.id] || 'box';
    return `
      <span class="category-tag-icon" aria-hidden="true">${getIcon(key)}</span>
      <span>${category.name}</span>
    `;
  }

  function renderProductMedia(product, variant = 'card') {
    const config = PRODUCT_MEDIA[product.id] || { key: 'box', tone: 'slate', label: 'Featured' };
    const imageSrc = variant === 'detail'
      ? (DETAIL_IMAGES[product.category] || CATEGORY_IMAGES[product.category])
      : CATEGORY_IMAGES[product.category];
    const badge = product.badge ? `<span class="product-badge badge-${product.badge.toLowerCase()}" data-test="${variant === 'detail' ? 'detail-badge' : 'product-badge'}">${product.badge}</span>` : '';
    const meta = variant === 'detail'
      ? `<div class="product-media-meta"><span>${config.label}</span><span>${product.stock > 0 ? `${product.stock} disponibles` : 'Sin stock'}</span></div>`
      : `<div class="product-media-meta"><span>${config.label}</span></div>`;
    const body = imageSrc
      ? `<div class="product-media-photo-wrap"><img class="product-media-photo" src="${imageSrc}" alt="${product.name}" loading="lazy" /></div>`
      : `<div class="product-media-art" aria-hidden="true">${MEDIA_ART[config.key] || MEDIA_ART.laptop}</div>
         <div class="product-media-surface"></div>`;

    return `
      <div class="product-media tone-${config.tone} media-${product.category} ${variant === 'detail' ? 'product-media-detail' : ''}" data-test="${variant === 'detail' ? 'detail-image' : 'product-image'}">
        <div class="product-media-glow"></div>
        <div class="product-media-shell">
          ${body}
          ${meta}
        </div>
        ${badge}
      </div>
    `;
  }

  function shippingLabel(key, text) {
    const iconKey = { standard: 'truck', express: 'rocket', pickup: 'store' }[key] || 'truck';
    return `<span class="inline-icon" aria-hidden="true">${getIcon(iconKey)}</span><span>${text}</span>`;
  }

  function sectionTitle(key, text) {
    const iconKey = { personal: 'user', shipping: 'truck', items: 'cart', products: 'package' }[key] || 'badge';
    return `<span class="section-title-icon" aria-hidden="true">${getIcon(iconKey)}</span><span>${text}</span>`;
  }

  function emptyIcon(key) {
    const iconKey = { search: 'search', cart: 'cart', wishlist: 'heart', package: 'package', note: 'note' }[key] || 'badge';
    return `<span class="empty-icon-svg" aria-hidden="true">${getIcon(iconKey)}</span>`;
  }

  function infoLabel(key, text) {
    const iconKey = { email: 'mail', address: 'location' }[key] || 'badge';
    return `<span class="inline-icon" aria-hidden="true">${getIcon(iconKey)}</span><span>${text}</span>`;
  }

  return {
    icon: getIcon,
    brandMark,
    categoryTag,
    renderProductMedia,
    shippingLabel,
    sectionTitle,
    emptyIcon,
    infoLabel
  };
})();
