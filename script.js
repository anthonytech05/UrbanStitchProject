// ═══════════════════════════════════════════════════════
// URBANSTITCH — JAVASCRIPT
// ═══════════════════════════════════════════════════════


// menu icon
function toggleMenu() {
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

}

// Year
document.getElementById("year")
.textContent = new Date().getFullYear();


// ── DATA ──────────────────────────────────────────────
let cart   = JSON.parse(localStorage.getItem('urbanCart')   || '[]');
let orders = JSON.parse(localStorage.getItem('urbanOrders') || '[]');

let currentProduct = null;
let currentSize    = 'M';
let currentColor   = 'Espresso';

// Products — names/images match your HTML exactly
const products = [
  { id: 1, name: 'Floral Midi Dress',  category: 'dress',  price: 28000, oldPrice: 38000, tag: 'Best Seller', tagClass: 'tag-bestseller', image: 'images/floral midi dress.webp',       desc: 'A breathtaking midi dress crafted from premium flowing fabric. Flattering A-line silhouette perfect for brunch to evening events.' },
  { id: 2, name: 'Linen Co-ord Set',   category: 'set',    price: 35000, oldPrice: null,  tag: 'New Arrival', tagClass: 'tag-new',        image: 'images/linen co-ord set.webp',        desc: 'Sophisticated linen co-ord set in earthy tones. Versatile for work or a weekend out. Breathable and effortlessly chic.' },
  { id: 3, name: 'Puff Sleeve Blouse', category: 'top',    price: 18000, oldPrice: 24000, tag: 'Trending',    tagClass: 'tag-trending',   image: 'images/Puff sleeve blouse.jpg',       desc: 'Romantic puff sleeve blouse in signature cream. Pairs beautifully with high-waisted trousers or a flowing skirt.' },
  { id: 4, name: 'Structured Blazer',  category: 'jacket', price: 45000, oldPrice: null,  tag: 'Limited',     tagClass: 'tag-limited',    image: 'images/White structured blazer.webp', desc: 'Impeccably tailored blazer that commands attention. A power piece that elevates any outfit. Limited stock.' },
  { id: 5, name: 'Wrap Maxi Dress',    category: 'dress',  price: 32000, oldPrice: 40000, tag: 'Best Seller', tagClass: 'tag-bestseller', image: 'images/maxi dress.jpg',               desc: 'Timeless wrap maxi dress that flatters all body types. The adjustable wrap ensures a perfect fit every time.' },
  { id: 6, name: 'Satin Two-Piece',    category: 'set',    price: 38000, oldPrice: null,  tag: 'New Arrival', tagClass: 'tag-new',        image: 'images/satin dress.jpg',              desc: 'Luxurious satin two-piece that looks as expensive as it feels. Wear together or mix and match.' },
  { id: 7, name: 'Beaded Evening Top', category: 'top',    price: 22000, oldPrice: 28000, tag: 'Trending',    tagClass: 'tag-trending',   image: 'images/beaded evening top.jpg',       desc: 'Stunning beaded top for special occasions. Each bead is hand-applied for maximum sparkle.' },
  { id: 8, name: 'Oversized Trench',   category: 'jacket', price: 55000, oldPrice: null,  tag: 'New Arrival', tagClass: 'tag-new',        image: 'images/oversized trench.jpg',         desc: 'Statement oversized trench in warm caramel. A seasonal must-have that transitions from day to evening.' },
];

function saveCart()   { localStorage.setItem('urbanCart',   JSON.stringify(cart));   }
function saveOrders() { localStorage.setItem('urbanOrders', JSON.stringify(orders)); }


// ═══════════════════════════════════════════════════════
// PAGE ROUTING
// ═══════════════════════════════════════════════════════

const homeSections = ['.scroll', '.cloth', '.why', '.how', '.reviews', '.order', '.footer-section'];

const allSections = [
  '.hero-section', '.shop', '.details-section',
  '.booking-section', '.about', '.contact', '.admin-section',
  ...homeSections
];

function showPage(page) {
  // hide everything
  allSections.forEach(sel => {
    const el = document.querySelector(sel);
    if (el) el.style.display = 'none';
  });

  // clear active nav
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active-link'));

  switch (page) {

    case 'home':
      show('.hero-section');
      homeSections.forEach(sel => {
        const el = document.querySelector(sel);
        if (el) el.style.display = '';
      });
      wireHomeCards();
      setNav('nav-home');
      break;

    case 'shop':
      show('.shop');
      wireShopCards('all');
      // reset filter buttons
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      const firstFilter = document.querySelector('.filter-btn');
      if (firstFilter) firstFilter.classList.add('active');
      setNav('nav-shop');
      break;

    case 'detail':
      show('.details-section');
      break;

    case 'booking':
      show('.booking-section');
      renderBookingSummary();
      setNav('nav-shop');
      break;

    case 'about':
      show('.about');
      setNav('nav-about');
      break;

    case 'contact':
      show('.contact');
      setNav('nav-contact');
      break;

    case 'admin':
      show('.admin-section');
      setNav('nav-admin');
      renderAdmin();
      break;
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function show(sel) {
  const el = document.querySelector(sel);
  if (el) el.style.display = 'block';
}

function setNav(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('active-link');
}


// ═══════════════════════════════════════════════════════
// HOME — wire existing .cash .group cards
// (keeps your styled HTML exactly as-is)
// ═══════════════════════════════════════════════════════

function wireHomeCards() {
  const groups = document.querySelectorAll('.cloth .cash .group');
  groups.forEach((card, i) => {
    const p = products[i];
    if (!p) return;

    card.style.cursor = 'pointer';
    card.onclick = () => openDetail(p.id);

    const btn = card.querySelector('.btn2');
    if (btn) {
      btn.onclick = (e) => {
        e.stopPropagation();
        addToCart(p.id, 'M', 'Default');
        showToast(p.name + ' added to cart!');
        openCart();
      };
    }
  });
}


// ═══════════════════════════════════════════════════════
// SHOP — wire existing .shop-cart .goods cards
// Filter shows/hides them — no HTML replacement
// ═══════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════
// SHOP — wire existing .shop-cart .goods cards
// ═══════════════════════════════════════════════════════

function wireShopCards(filter) {
  const cards = document.querySelectorAll('.shop-cart .goods');

  cards.forEach((card, i) => {
    const p = products[i];
    if (!p) return;

    // show or hide based on filter
    const match = filter === 'all' || p.category === filter;
    card.style.display = match ? '' : 'none';

    // re-wire every time so onclick always has correct product
    card.style.cursor = 'pointer';

    // remove old listeners by cloning
    const newCard = card.cloneNode(true);
    card.parentNode.replaceChild(newCard, card);

    newCard.style.display = match ? '' : 'none';
    newCard.style.cursor  = 'pointer';

    // click the CARD → open correct detail
    newCard.onclick = () => openDetail(p.id);

    // click ADD TO CART button → add correct product
    const btn = newCard.querySelector('.add');
    if (btn) {
      btn.onclick = (e) => {
        e.stopPropagation();
        addToCart(p.id, 'M', 'Default');
        showToast(p.name + ' added to cart!');
        openCart();
      };
    }
  });
}

function filterProducts(cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  wireShopCards(cat);
}


// ═══════════════════════════════════════════════════════
// PRODUCT DETAIL
// ═══════════════════════════════════════════════════════

function openDetail(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  currentProduct = p;
  currentSize    = 'M';
  currentColor   = 'Espresso';

  const imgPanel = document.getElementById('detailImg');
  if (imgPanel) {
    imgPanel.innerHTML = `<img src="${p.image}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;object-position:top center;display:block;border-radius:inherit;">`;
  }

  setText('detailCategory', p.category.toUpperCase());
  setText('detailName',     p.name);
  setText('detailPrice',    '₦' + p.price.toLocaleString() + (p.oldPrice ? '  →  ₦' + p.oldPrice.toLocaleString() : ''));
  setText('detailDesc',     p.desc);

  document.querySelectorAll('.size-btn').forEach(b => {
    b.classList.toggle('selected', b.textContent.trim() === 'M');
  });
  document.querySelectorAll('.color-btn').forEach((b, i) => {
    b.classList.toggle('selected', i === 0);
  });

  showPage('detail');
}

function selectSize(btn) {
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  currentSize = btn.textContent.trim();
}

function selectColor(btn) {
  document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  currentColor = btn.title || 'Default';
}

function addCurrentToCart() {
  if (!currentProduct) return;
  addToCart(currentProduct.id, currentSize, currentColor);
  showToast(currentProduct.name + ' added to cart!');
  openCart();
}


// ═══════════════════════════════════════════════════════
// CART
// ═══════════════════════════════════════════════════════

function addToCart(id, size, color) {
  const p = products.find(x => x.id === id);
  if (!p) return;

  const key      = id + '-' + size + '-' + color;
  const existing = cart.find(c => c.key === key);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ key, id, name: p.name, price: p.price, image: p.image, size, color, qty: 1 });
  }

  saveCart();
  updateCartBadge();
  renderCartItems();
}

function removeFromCart(key) {
  cart = cart.filter(c => c.key !== key);
  saveCart();
  updateCartBadge();
  renderCartItems();
  renderBookingSummary();
}

function changeQty(key, delta) {
  const item = cart.find(c => c.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { removeFromCart(key); return; }
  saveCart();
  updateCartBadge();
  renderCartItems();
  renderBookingSummary();
}

function cartTotal() {
  return cart.reduce((s, c) => s + c.price * c.qty, 0);
}

function updateCartBadge() {
  const count = cart.reduce((s, c) => s + c.qty, 0);
  const badge = document.getElementById('cartBadge');
  if (!badge) return;
  badge.textContent   = count;
  badge.style.display = count > 0 ? 'flex' : 'none';
}

function openCart() {
  renderCartItems();
  document.getElementById('cartOverlay').classList.add('open');
  document.getElementById('cartDrawer').classList.add('open');
}

function closeCart() {
  document.getElementById('cartOverlay').classList.remove('open');
  document.getElementById('cartDrawer').classList.remove('open');
}

function renderCartItems() {
  const el   = document.getElementById('cartItems');
  const foot = document.getElementById('cartFoot');
  if (!el) return;

  if (cart.length === 0) {
    el.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛍️</div>
        <p class="cart-empty-text">Your cart is empty</p>
        <p class="cart-empty-sub">Add some beautiful pieces to get started</p>
      </div>`;
    if (foot) foot.style.display = 'none';
    return;
  }

  if (foot) foot.style.display = 'block';

  el.innerHTML = cart.map(c => `
    <div class="cart-item">

      <!-- product image -->
      <div class="cart-item-icon">
        <img src="${c.image}" alt="${c.name}"
          style="width:100%;height:100%;object-fit:cover;object-position:top center;display:block;">
      </div>

      <!-- product info -->
      <div class="cart-item-info">

        <p class="cart-item-name"
          style="color:#ffffff;font-family:'Jost',sans-serif;font-size:15px;font-weight:600;margin-bottom:4px;line-height:1.3">
          ${c.name}
        </p>

        <p class="cart-item-sub"
          style="color:#cccccc;font-family:'Jost',sans-serif;font-size:11px;font-weight:400;letter-spacing:1px;margin-bottom:6px">
          Size: ${c.size} &nbsp;·&nbsp; ${c.color}
        </p>

        <!-- quantity controls -->
        <div style="display:flex;align-items:center;gap:10px;margin:8px 0">

          <button
            onclick="changeQty('${c.key}', -1)"
            style="
              width:28px;height:28px;
              display:flex;align-items:center;justify-content:center;
              background:#1a1a1a;
              border:1px solid #444;
              color:#ffffff;
              font-size:16px;
              line-height:1;
              cursor:pointer;
              transition:all .2s;
              flex-shrink:0;
            "
            onmouseover="this.style.background='#ff9900';this.style.borderColor='#ff9900';this.style.color='#000'"
            onmouseout="this.style.background='#1a1a1a';this.style.borderColor='#444';this.style.color='#ffffff'"
          >−</button>

          <span style="
            font-family:'Jost',sans-serif;
            font-size:14px;
            font-weight:700;
            color:#ffffff;
            min-width:20px;
            text-align:center;
          ">${c.qty}</span>

          <button
            onclick="changeQty('${c.key}', 1)"
            style="
              width:28px;height:28px;
              display:flex;align-items:center;justify-content:center;
              background:#1a1a1a;
              border:1px solid #444;
              color:#ffffff;
              font-size:16px;
              line-height:1;
              cursor:pointer;
              transition:all .2s;
              flex-shrink:0;
            "
            onmouseover="this.style.background='#ff9900';this.style.borderColor='#ff9900';this.style.color='#000'"
            onmouseout="this.style.background='#1a1a1a';this.style.borderColor='#444';this.style.color='#ffffff'"
          >+</button>

        </div>

        <p class="cart-item-price"
          style="color:#ff9900;font-family:'Jost',sans-serif;font-size:15px;font-weight:700">
          ₦${(c.price * c.qty).toLocaleString()}
        </p>

      </div>

      <!-- DELETE button -->
      <button
        class="cart-item-remove"
        onclick="removeFromCart('${c.key}')"
        title="Remove item"
        style="
          background:#1a1a1a;
          border:1px solid #333;
          color:#aaaaaa;
          width:32px;height:32px;
          display:flex;align-items:center;justify-content:center;
          font-size:14px;
          cursor:pointer;
          align-self:flex-start;
          flex-shrink:0;
          transition:all .25s;
        "
        onmouseover="this.style.background='#c0392b';this.style.borderColor='#c0392b';this.style.color='#fff'"
        onmouseout="this.style.background='#1a1a1a';this.style.borderColor='#333';this.style.color='#aaaaaa'"
      >✕</button>

    </div>`).join('');

  document.getElementById('cartTotal').textContent = cartTotal().toLocaleString();
}

// ═══════════════════════════════════════════════════════
// BOOKING PAGE
// ═══════════════════════════════════════════════════════

function renderBookingSummary() {
  const el    = document.getElementById('summaryItems');
  const total = document.getElementById('summaryTotal');
  const btn   = document.getElementById('orderTotalBtn');
  if (!el) return;

  if (cart.length === 0) {
    el.innerHTML = `
      <p style="
        font-family:'Jost',sans-serif;
        font-size:13px;
        color:#888;
        padding:16px 0;
        font-style:italic;
      ">
        No items yet.
        <span
          style="cursor:pointer;font-style:normal;font-weight:600;color:#ff9900;text-decoration:underline"
          onclick="showPage('shop')">Shop Now →</span>
      </p>`;
    if (total) total.textContent = '0';
    if (btn)   btn.textContent   = '0';
    return;
  }

  el.innerHTML = cart.map(c => `
    <div style="
      display:flex;
      justify-content:space-between;
      align-items:flex-start;
      gap:12px;
      padding:14px 0;
      border-bottom:1px solid rgba(255,255,255,0.08);
    ">

      <!-- item name + size + qty -->
      <div style="min-width:0;flex:1">
        <p style="
          font-family:'Jost',sans-serif;
          font-size:14px;
          font-weight:600;
          color:#ffffff;
          line-height:1.4;
          margin-bottom:4px;
        ">${c.name}</p>
        <p style="
          font-family:'Jost',sans-serif;
          font-size:11px;
          font-weight:400;
          color:#cccccc;
          letter-spacing:1px;
          text-transform:uppercase;
          margin-bottom:2px;
        ">Size: ${c.size} &nbsp;·&nbsp; Qty: ${c.qty}</p>
        <p style="
          font-family:'Jost',sans-serif;
          font-size:11px;
          color:#888;
          font-weight:300;
        ">${c.color}</p>
      </div>

      <!-- price + remove -->
      <div style="display:flex;align-items:center;gap:12px;flex-shrink:0">
        <span style="
          font-family:'Jost',sans-serif;
          font-size:14px;
          font-weight:700;
          color:#ff9900;
          white-space:nowrap;
        ">₦${(c.price * c.qty).toLocaleString()}</span>

        <button
          onclick="removeFromCart('${c.key}');renderBookingSummary()"
          title="Remove"
          style="
            background:none;
            border:1px solid #333;
            color:#888;
            width:26px;height:26px;
            display:flex;align-items:center;justify-content:center;
            font-size:12px;
            cursor:pointer;
            transition:all .25s;
            flex-shrink:0;
          "
          onmouseover="this.style.background='#c0392b';this.style.borderColor='#c0392b';this.style.color='#fff'"
          onmouseout="this.style.background='none';this.style.borderColor='#333';this.style.color='#888'"
        >✕</button>
      </div>

    </div>`).join('');

  const sum = cartTotal();
  if (total) total.textContent = sum.toLocaleString();
  if (btn)   btn.textContent   = sum.toLocaleString();
}


function submitOrder() {
  const first   = val('bkFirst');
  const last    = val('bkLast');
  const phone   = val('bkPhone');
  const email   = val('bkEmail');
  const address = val('bkAddress');
  const state   = val('bkState');
  const payment = val('bkPayment');
  const notes   = val('bkNotes');

  if (!first || !phone || !address) {
    showToast('Please fill in your name, phone, and delivery address.', true);
    return;
  }
  if (cart.length === 0) {
    showToast('Your cart is empty! Add items before ordering.', true);
    return;
  }

  const order = {
    id:      'ORD-' + Date.now(),
    customer: first + ' ' + last,
    phone, email, address,
    state:   state   || 'Lagos',
    payment: payment || 'Pay on Delivery',
    notes:   notes   || '',
    items:   [...cart],
    total:   cartTotal(),
    status: 'pending',
    date:    new Date().toLocaleDateString('en-NG')
  };

  orders.push(order);
  saveOrders();

  cart = [];
  saveCart();
  updateCartBadge();
  renderCartItems();
  renderBookingSummary();

  ['bkFirst','bkLast','bkPhone','bkEmail','bkAddress','bkNotes'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });

  openModal();
}

function orderViaWhatsApp() {
  if (cart.length === 0) { showToast('Your cart is empty!', true); return; }

  const first   = val('bkFirst')   || 'Customer';
  const phone   = val('bkPhone')   || 'Not provided';
  const address = val('bkAddress') || 'Not provided';
  const state   = val('bkState')   || 'Lagos';
  const payment = val('bkPayment') || 'Pay on Delivery';

  const items = cart.map(c =>
    `• ${c.name} (${c.size}) ×${c.qty} — ₦${(c.price * c.qty).toLocaleString()}`
  ).join('\n');

  const msg = encodeURIComponent(
    `🛍️ *New Order — URBANSTITCH*\n\n` +
    `*Name:* ${first}\n*Phone:* ${phone}\n*Address:* ${address}, ${state}\n*Payment:* ${payment}\n\n` +
    `*Items:*\n${items}\n\n` +
    `*Total:* ₦${cartTotal().toLocaleString()}\n\nPlease confirm. Thank you!`
  );

  window.open('https://wa.me/2348027626795?text=' + msg, '_blank');
}


// ═══════════════════════════════════════════════════════
// SUCCESS MODAL
// ═══════════════════════════════════════════════════════

function openModal() {
  let overlay = document.getElementById('modalOverlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'modalOverlay';
    overlay.style.cssText = `
      position:fixed;inset:0;background:rgba(0,0,0,.65);
      display:flex;align-items:center;justify-content:center;
      z-index:9999;padding:20px;`;
    document.body.appendChild(overlay);
  }

  const modal = document.querySelector('.modal');
  if (modal) {
    modal.style.display = 'block';
    overlay.appendChild(modal);
  }

  overlay.style.display = 'flex';
}

function closeModal() {
  const overlay = document.getElementById('modalOverlay');
  if (overlay) overlay.style.display = 'none';
  showPage('home');
}


// ═══════════════════════════════════════════════════════
// SEARCH
// ═══════════════════════════════════════════════════════

let searchOpen = false;

function toggleSearch() {
  searchOpen = !searchOpen;
  const overlay = document.getElementById('searchOverlay');
  if (!overlay) return;
  overlay.classList.toggle('open', searchOpen);
  if (searchOpen) {
    const input = document.getElementById('searchInput');
    input.value = '';
    document.getElementById('searchResults').innerHTML = '';
    setTimeout(() => input.focus(), 80);
  }
}

function handleSearch(q) {
  const el = document.getElementById('searchResults');
  if (!el) return;
  if (!q.trim()) { el.innerHTML = ''; return; }

  const hits = products.filter(p =>
    p.name.toLowerCase().includes(q.toLowerCase()) ||
    p.category.toLowerCase().includes(q.toLowerCase())
  );

  if (hits.length === 0) {
    el.innerHTML = `<p style="padding:8px 0">No results for "<strong>${q}</strong>"</p>`;
    return;
  }

  el.innerHTML = hits.map(p => `
    <div onclick="toggleSearch();openDetail(${p.id})"
      style="display:flex;align-items:center;gap:12px;padding:10px 12px;cursor:pointer;border-radius:8px;background:rgba(255,255,255,.08);margin-bottom:6px"
      onmouseover="this.style.background='rgba(255,255,255,.16)'"
      onmouseout="this.style.background='rgba(255,255,255,.08)'">
      <img src="${p.image}" alt="${p.name}" style="width:40px;height:50px;object-fit:cover;object-position:top;border-radius:4px;flex-shrink:0">
      <div>
        <p style="font-size:14px;font-weight:500;margin-bottom:2px">${p.name}</p>
        <p style="font-size:12px;opacity:.6">₦${p.price.toLocaleString()}</p>
      </div>
    </div>`).join('');
}


// ═══════════════════════════════════════════════════════
// ADMIN DASHBOARD
// ═══════════════════════════════════════════════════════

function renderAdmin() {
  const revenue = orders.reduce((s, o) => s + o.total, 0);
  const pending = orders.filter(o => o.status === 'pending').length;

  setText('statOrders',   orders.length);
  setText('statRevenue',  '₦' + revenue.toLocaleString());
  setText('statProducts', products.length);
  setText('statPending',  pending);

  renderOrdersTable();
  renderProductsTable();
}

function renderOrdersTable() {
  const tbody = document.getElementById('ordersBody');
  const table = document.getElementById('ordersTable');
  const empty = document.getElementById('noOrders');
  if (!tbody) return;

  if (orders.length === 0) {
    if (table) table.style.display = 'none';
    if (empty) empty.style.display = 'block';
    return;
  }

  if (table) table.style.display = 'table';
  if (empty) empty.style.display = 'none';

  tbody.innerHTML = orders.map((o, i) => `
    <tr>

      <!-- ORDER ID -->
      <td style="
        font-size:11px;
        letter-spacing:.5px;
        color:#D4B896;
        font-family:'Jost',sans-serif;
      ">${o.id}</td>

      <!-- CUSTOMER -->
      <td>
        <p style="
          font-family:'Jost',sans-serif;
          font-size:13px;
          font-weight:600;
          color:#ffffff;
          margin-bottom:3px;
        ">${o.customer}</p>
        <small style="
          font-family:'Jost',sans-serif;
          font-size:11px;
          color:#555;
        ">${o.phone}</small>
      </td>

      <!-- ITEMS -->
      <td style="
        max-width:140px;
        overflow:hidden;
        text-overflow:ellipsis;
        white-space:nowrap;
        font-family:'Jost',sans-serif;
        font-size:12px;
        color:#D4B896;
      ">${o.items.map(it => it.name).join(', ')}</td>

      <!-- TOTAL -->
      <td style="
        font-family:'Jost',sans-serif;
        font-weight:700;
        font-size:14px;
        color:#ff9900;
      ">₦${o.total.toLocaleString()}</td>

      <!-- STATE -->
      <td style="
        font-family:'Jost',sans-serif;
        font-size:12px;
        color:#D4B896;
      ">${o.state}</td>

      <!-- PAYMENT -->
      <td style="
        font-family:'Jost',sans-serif;
        font-size:11px;
        color:#888;
      ">${o.payment}</td>

      <!-- STATUS BADGE -->
      <td>
        <span style="
          padding:4px 12px;
          border-radius:20px;
          font-size:9px;
          font-weight:700;
          letter-spacing:1.5px;
          text-transform:uppercase;
          font-family:'Jost',sans-serif;
          display:inline-block;
          background:${statusColor(o.status)};
          color:#fff;
        ">${o.status}</span>
      </td>

      <!-- STATUS CHANGE DROPDOWN -->
      <td>
        <select
          onchange="updateStatus(${i}, this.value)"
          style="
            font-family:'Jost',sans-serif;
            font-size:11px;
            padding:6px 28px 6px 10px;
            border:1px solid #2a2a2a;
            background:#1a1a1a;
            color:#F5EFE6;
            cursor:pointer;
            outline:none;
            appearance:none;
            -webkit-appearance:none;
            background-image:url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2210%22 height=%226%22 viewBox=%220 0 10 6%22%3E%3Cpath d=%22M1 1l4 4 4-4%22 stroke=%22%23ff9900%22 stroke-width=%221.5%22 fill=%22none%22 stroke-linecap=%22round%22/%3E%3C/svg%3E');
            background-repeat:no-repeat;
            background-position:right 8px center;
          "
          onfocus="this.style.borderColor='#ff9900'"
          onblur="this.style.borderColor='#2a2a2a'"
        >
          <option ${o.status==='pending'   ? 'selected' : ''} value="pending">Pending</option>
          <option ${o.status==='confirmed' ? 'selected' : ''} value="confirmed">Confirmed</option>
          <option ${o.status==='delivered' ? 'selected' : ''} value="delivered">Delivered</option>
          <option ${o.status==='cancelled' ? 'selected' : ''} value="cancelled">Cancelled</option>
        </select>
      </td>

      <!-- DELETE BUTTON -->
      <td>
        <button
          onclick="deleteOrder(${i})"
          title="Delete this order"
          style="
            background:#1a1a1a;
            border:1px solid #333;
            color:#888;
            padding:7px 16px;
            font-family:'Jost',sans-serif;
            font-size:10px;
            font-weight:700;
            letter-spacing:1.5px;
            text-transform:uppercase;
            cursor:pointer;
            transition:all .25s;
            white-space:nowrap;
          "
          onmouseover="this.style.background='#c0392b';this.style.borderColor='#c0392b';this.style.color='#fff'"
          onmouseout="this.style.background='#1a1a1a';this.style.borderColor='#333';this.style.color='#888'"
        >Delete</button>
      </td>

    </tr>`).join('');
}


// ── DELETE ORDER ──────────────────────────────────────
function deleteOrder(i) {
  const order = orders[i];
  if (!order) return;

  const confirmed = confirm(
    `Delete order ${order.id}?\n\nCustomer: ${order.customer}\nTotal: ₦${order.total.toLocaleString()}\n\nThis cannot be undone.`
  );

  if (!confirmed) return;

  orders.splice(i, 1);
  saveOrders();
  renderAdmin();
  showToast('Order deleted successfully.');
}


function statusColor(s) {
  return { pending:'#e67e22', confirmed:'#27ae60', delivered:'#2980b9', cancelled:'#c0392b' }[s] || '#888';
}

function updateStatus(i, status) {
  orders[i].status = status;
  saveOrders();
  renderAdmin();
}

function renderProductsTable() {
  const tbody = document.getElementById('productsBody');
  if (!tbody) return;

  tbody.innerHTML = products.map((p, i) => `
    <tr>
      <td><img src="${p.image}" alt="${p.name}" style="width:44px;height:54px;object-fit:cover;object-position:top;border-radius:4px;display:block"></td>
      <td style="font-weight:500">${p.name}</td>
      <td style="text-transform:capitalize">${p.category}</td>
      <td style="color:#B8935A;font-weight:600">₦${p.price.toLocaleString()}</td>
      <td><span style="font-size:10px;padding:3px 8px;border-radius:20px;background:rgba(0,0,0,.08);font-weight:600">${p.tag}</span></td>
      <td><button onclick="openDetail(${p.id})" style="background:none;border:1px solid rgba(0,0,0,.15);border-radius:4px;padding:4px 10px;cursor:pointer;font-size:11px">View</button></td>
    </tr>`).join('');
}

function addProduct() {
  const name  = val('apName');
  const price = parseInt(val('apPrice'));

  if (!name || !price) { showToast('Please enter a name and price.', true); return; }

  const tagMap = { 'tag-new':'New Arrival', 'tag-bestseller':'Best Seller', 'tag-trending':'Trending', 'tag-limited':'Limited' };
  const tagClass = val('apTag') || 'tag-new';

  products.push({
    id:       Date.now(),
    name,
    category: val('apCategory') || 'dress',
    price,
    oldPrice: parseInt(val('apOldPrice')) || null,
    tag:      tagMap[tagClass],
    tagClass,
    image:    val('apIcon') || 'images/midi dress.webp',
    desc:     val('apDesc') || 'Premium quality piece from URBANSTITCH.'
  });

  ['apName','apPrice','apOldPrice','apIcon','apDesc','apBg'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });

  renderAdmin();
  switchTab('products', document.querySelectorAll('.admin-tab')[1]);
  showToast('Product added! ✅');
}

function switchTab(name, btn) {
  document.querySelectorAll('.admin-tab').forEach(t   => t.classList.remove('active'));
  document.querySelectorAll('.admin-panel').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  const panel = document.getElementById('panel-' + name);
  if (panel) panel.classList.add('active');
}


// ═══════════════════════════════════════════════════════
// WHATSAPP
// ═══════════════════════════════════════════════════════

function openWhatsApp() {
  window.open('https://wa.me/2348027626795', '_blank');
}


// ═══════════════════════════════════════════════════════
// TOAST NOTIFICATION
// ═══════════════════════════════════════════════════════

function showToast(msg, isError = false) {
  let toast = document.getElementById('urbanToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'urbanToast';
    toast.style.cssText = `
      position:fixed;bottom:28px;right:24px;z-index:99999;
      padding:13px 20px;border-radius:8px;font-size:13px;font-weight:500;
      max-width:300px;line-height:1.4;box-shadow:0 8px 28px rgba(0,0,0,.2);
      transition:opacity .3s,transform .3s;opacity:0;transform:translateY(8px);
      pointer-events:none;font-family:inherit;`;
    document.body.appendChild(toast);
  }

  toast.textContent     = msg;
  toast.style.background = isError ? '#c0392b' : '#2E1A0E';
  toast.style.color      = '#F5EFE6';
  toast.style.opacity    = '1';
  toast.style.transform  = 'translateY(0)';

  clearTimeout(toast._t);
  toast._t = setTimeout(() => {
    toast.style.opacity   = '0';
    toast.style.transform = 'translateY(8px)';
  }, 3000);
}


// ═══════════════════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════════════════

function val(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : '';
}

function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}


// ═══════════════════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
  showPage('home');
  updateCartBadge();

  // close search on outside click
  document.addEventListener('click', e => {
    const overlay = document.getElementById('searchOverlay');
    const icon    = document.querySelector('.nav-icon[title="Search"]');
    if (overlay && overlay.classList.contains('open')) {
      if (!overlay.contains(e.target) && e.target !== icon) toggleSearch();
    }
  });

  // close cart on overlay click
  document.getElementById('cartOverlay')?.addEventListener('click', closeCart);
});