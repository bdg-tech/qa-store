# QA Store 🛒⚡

Tienda de tecnología y gadgets diseñada como aplicación de práctica para el curso de
**Automatización de Pruebas con Serenity BDD**. Nivel: **Básico** (Módulo 1, Clases 1-4).

## Características

| Funcionalidad | Descripción |
|---|---|
| **Login** | 3 usuarios (estándar, invitado, bloqueado) |
| **Catálogo** | 18 productos, 5 categorías, búsqueda, filtros por categoría y precio, ordenamiento |
| **Detalle de producto** | Especificaciones, selector de cantidad, productos relacionados |
| **Carrito** | Agregar/eliminar productos, ajustar cantidades, resumen con envío |
| **Checkout 3 pasos** | Datos personales → Método de envío → Revisar y confirmar |
| **Confirmación** | Número de orden, resumen completo del pedido |
| **Favoritos (Wishlist)** | Marcar/desmarcar productos, persistencia en localStorage |
| **Búsqueda global** | Barra de búsqueda en el header con redirección al catálogo |

## Usuarios de Prueba

| Usuario | Contraseña | Comportamiento |
|---|---|---|
| `comprador` | `compra123` | Usuario estándar — flujo completo |
| `invitado` | `invitado123` | Usuario invitado — acceso limitado |
| `bloqueado` | `bloqueado123` | Cuenta bloqueada — error al intentar login |

## Productos

18 productos organizados en 5 categorías:

- **💻 Laptops** (4): UltraBook Pro X1, Gaming Titan R7, CloudBook Air 13, WorkStation Elite
- **🎧 Auriculares** (4): SoundMax Pro ANC, BassElite Wireless, StudioPods Ultra, SportBuds Extreme
- **📱 Smartphones** (3): NexPhone 15 Pro, PixelVision S24, BudgetPro Max
- **⌨️ Accesorios** (4): MechaKeys RGB Pro, ErgoMouse Wireless, PowerBank 20000mAh, USB-C Hub 7 en 1
- **📷 Cámaras** (3): ActionCam 4K Ultra, InstaPrint Mini, DroneView Pro X3

Rango de precios: $49.99 — $2,499.99. Algunos productos tienen descuento y badges (Popular, Nuevo, Oferta).

## Estructura del Proyecto

```
qa-store/
├── index.html              ← Login
├── catalog.html            ← Catálogo con filtros
├── product.html            ← Detalle de producto (?id=PROD-001)
├── cart.html               ← Carrito de compras
├── checkout.html           ← Checkout de 3 pasos
├── confirmation.html       ← Confirmación de pedido (?order=ORD-0001)
├── wishlist.html           ← Lista de favoritos
├── README.md
└── assets/
    ├── css/
    │   └── styles.css      ← Design system completo
    └── js/
        ├── data.js         ← Productos, categorías, usuarios, Storage CRUD
        ├── auth.js         ← Autenticación (login/logout/session)
        └── common.js       ← Header, toasts, product cards, helpers
```

## Tecnología

- **HTML5 + CSS3 + JavaScript** vanilla — sin frameworks
- **localStorage** para persistencia (carrito, favoritos, órdenes, sesión)
- **Google Fonts** (Inter)
- Compatible con **GitHub Pages** — sin backend ni compilación

## Cómo Ejecutar

```bash
# Opción 1: VS Code Live Server
# Clic derecho en index.html → Open with Live Server

# Opción 2: Python
python -m http.server 8080

# Opción 3: Node.js
npx serve .
```

Abrir en el navegador: `http://localhost:8080`

## Atributos `data-test`

Todos los elementos interactivos incluyen atributos `data-test` para facilitar la automatización:

```java
// Ejemplos de selectores Serenity/Selenium
@FindBy(css = "[data-test='input-username']")
WebElement usernameInput;

@FindBy(css = "[data-test='btn-login']")
WebElement loginButton;

@FindBy(css = "[data-test='product-card']")
List<WebElement> productCards;

@FindBy(css = "[data-test='btn-add-to-cart']")
WebElement addToCartButton;
```

### Convención de nombres

| Prefijo | Uso | Ejemplo |
|---|---|---|
| `input-` | Campos de texto | `input-username`, `input-search` |
| `btn-` | Botones | `btn-login`, `btn-add-to-cart` |
| `nav-` | Navegación | `nav-catalog`, `nav-cart` |
| `product-` | Info de producto | `product-name`, `product-price` |
| `cart-` | Carrito | `cart-item`, `cart-total` |
| `step-` | Checkout | `step-1-panel`, `step-2-indicator` |
| `review-` | Revisión | `review-item`, `review-total` |
| `filter-` | Filtros | `filter-sidebar`, `filter-cat-laptops` |
| `select-` | Dropdowns | `select-sort` |
| `checkbox-` | Checkboxes | `checkbox-cat-laptops` |
| `radio-` | Radio buttons | `radio-standard`, `radio-express` |

## Flujos para Automatizar

### Módulo 1 — Automatización Básica

1. **Clase 1**: Login exitoso, login fallido, login con usuario bloqueado
2. **Clase 2**: Localizar productos por nombre/precio/badge, verificar conteo de productos
3. **Clase 3**: Page Object para Login + Catálogo + Carrito
4. **Clase 4**: BDD features — login, búsqueda, agregar al carrito, checkout completo

## Diseño

- **Colores**: Naranja `#f97316` (primary) + Gris oscuro `#111827` (header/dark)
- **Imágenes**: Gradientes CSS con emoji (sin archivos de imagen externos)
- **Responsive**: Grid adaptable en desktop/tablet/mobile
- **Estilo**: Moderno, limpio, inspiración Amazon pero con identidad propia
