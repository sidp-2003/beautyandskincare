/* ==========================================================
   GLOWRA — shared behaviour: header/footer, cart, animations
   ========================================================== */
const BRAND = 'Glowra';
const FREE_SHIP = 60;
const CART_KEY = 'glowra_cart', WISH_KEY = 'glowra_wish';

const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
let cart = store.get(CART_KEY, []);
let wish = store.get(WISH_KEY, []);
const saveCart = () => { store.set(CART_KEY, cart); updateCount(); };
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const findP = id => PRODUCTS.find(p => p.id === +id);

/* ---------- Layout ---------- */
const NAV = [['index.html', 'Home', 'home'], ['shop.html', 'Shop', 'shop'], ['about.html', 'Our Story', 'about'], ['contact.html', 'Contact', 'contact']];
function renderLayout() {
  const page = document.body.dataset.page;
  const msg = ['✨ Free shipping over $60', '🌿 100% vegan & cruelty-free', '🎁 Free sample with every order', '💌 Use code GLOW10 for 10% off'];
  const track = [...msg, ...msg].map(m => `<span>${m}</span>`).join('');
  const header = `
  <div class="announce"><div class="announce-track">${track}</div></div>
  <header class="header" id="header"><div class="container nav">
    <a href="index.html" class="logo"><i></i>${BRAND}</a>
    <nav class="nav-links" id="navLinks">${NAV.map(([h, t, k]) => `<a href="${h}" class="${page === k ? 'active' : ''}">${t}</a>`).join('')}</nav>
    <div class="nav-actions">
      <a href="cart.html" class="icon-btn" aria-label="Cart"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 7h12l-1 12H7L6 7z"/><path d="M9 7a3 3 0 016 0"/></svg><span class="cart-count" id="cartCount">0</span></a>
      <button class="icon-btn burger" id="burger" aria-label="Menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    </div></div></header>`;
  const footer = `
  <footer class="footer"><div class="container">
    <div class="footer-grid">
      <div><a href="index.html" class="logo"><i></i>${BRAND}</a><p>Clean, science-backed skincare made to help your skin look and feel its healthiest.</p>
        <div class="socials"><a href="#" aria-label="Instagram">IG</a><a href="#" aria-label="TikTok">TT</a><a href="#" aria-label="Pinterest">PN</a><a href="#" aria-label="YouTube">YT</a></div></div>
      <div><h4>Shop</h4><ul><li><a href="shop.html?cat=serums">Serums</a></li><li><a href="shop.html?cat=moisturisers">Moisturisers</a></li><li><a href="shop.html?cat=cleansers">Cleansers</a></li><li><a href="shop.html?cat=sun-care">Sun Care</a></li></ul></div>
      <div><h4>Company</h4><ul><li><a href="about.html">Our Story</a></li><li><a href="contact.html">Contact</a></li><li><a href="#">Shipping &amp; Returns</a></li><li><a href="#">Privacy Policy</a></li></ul></div>
      <div><h4>Get in touch</h4><ul><li>hello@glowra.com</li><li>+1 (555) 013-2468</li><li>221 Bloom Street, New York</li></ul></div>
    </div>
    <div class="copy"><span>© ${new Date().getFullYear()} ${BRAND}. All rights reserved.</span><span>Made with 💗 for happy skin</span></div>
  </div></footer>
  <div class="toast" id="toast"></div>`;
  $('#site-header').innerHTML = header;
  $('#site-footer').innerHTML = footer;
  $('#burger').onclick = () => $('#navLinks').classList.toggle('open');
  addEventListener('scroll', () => $('#header').classList.toggle('scrolled', scrollY > 10), { passive: true });
}

/* ---------- Helpers ---------- */
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2400);
}
function updateCount(bump) {
  const n = cart.reduce((s, i) => s + i.qty, 0), el = $('#cartCount');
  if (!el) return; el.textContent = n;
  if (bump) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
}
function addToCart(id, qty = 1, size) {
  const p = findP(id); if (!p) return;
  const line = cart.find(i => i.id === p.id && i.size === size);
  line ? line.qty += qty : cart.push({ id: p.id, qty, size });
  saveCart(); updateCount(true); toast(`🛍️ ${p.name} added to bag`);
}
function toggleWish(id, btn) {
  id = +id; const on = wish.includes(id);
  wish = on ? wish.filter(w => w !== id) : [...wish, id];
  store.set(WISH_KEY, wish); btn.classList.toggle('on', !on);
  toast(on ? 'Removed from wishlist' : '💗 Saved to wishlist');
}
function productCard(p, delay = 0) {
  return `<article class="p-card reveal d${delay}">
    ${p.tag ? `<span class="p-tag ${p.tag === 'Sale' ? 'sale' : ''}">${p.tag}</span>` : ''}
    <button class="p-wish ${wish.includes(p.id) ? 'on' : ''}" data-wish="${p.id}" aria-label="Wishlist"><svg viewBox="0 0 24 24"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 5.8-8 11-8 11z"/></svg></button>
    <a href="product.html?id=${p.id}" class="p-media" style="background:${bgGrad(p.bg)}">${productSVG(p.shape, p.color)}</a>
    <button class="btn btn-primary btn-sm p-quick" data-add="${p.id}">Quick add</button>
    <div class="p-info"><div class="p-cat">${p.cat.replace('-', ' ')}</div>
      <h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
      <div class="stars">${stars(p.rating)}<small>${p.rating} (${p.reviews.toLocaleString()})</small></div>
      <div class="price">${money(p.price)}${p.old ? `<del>${money(p.old)}</del>` : ''}</div></div></article>`;
}
document.addEventListener('click', e => {
  const a = e.target.closest('[data-add]'), w = e.target.closest('[data-wish]');
  if (a) addToCart(a.dataset.add);
  if (w) toggleWish(w.dataset.wish, w);
});

/* ---------- Scroll reveal + counters ---------- */
function initReveal() {
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add('in'); io.unobserve(en.target);
    if (en.target.dataset.count) countUp(en.target);
  }), { threshold: .15 });
  $$('.reveal, [data-count]').forEach(el => io.observe(el));
}
function countUp(el) {
  const end = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now();
  (function tick(t) {
    const p = Math.min((t - t0) / 1800, 1), e = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(end * e).toLocaleString() + suf;
    if (p < 1) requestAnimationFrame(tick);
  })(t0);
}

/* ---------- Page: Home ---------- */
function initHome() {
  $('#catGrid').innerHTML = CATEGORIES.map((c, i) => `<a href="shop.html?cat=${c.slug}" class="cat-card reveal d${i + 1}" style="background:${bgGrad(c.bg)}"><div class="cat-art">${productSVG(c.shape, c.color)}</div><h3>${c.name}</h3><span>${c.count} product${c.count > 1 ? 's' : ''}</span></a>`).join('');
  $('#bestGrid').innerHTML = PRODUCTS.filter(p => p.tag === 'Bestseller' || p.tag === 'New').slice(0, 4).map((p, i) => productCard(p, i + 1)).join('');
  $$('[data-art]').forEach(el => { const p = findP(el.dataset.art); el.innerHTML = productSVG(p.shape, p.color); });
  // Countdown (resets each load: 3 days from now)
  const end = Date.now() + 3 * 864e5;
  (function tick() {
    const d = Math.max(0, end - Date.now());
    const v = [Math.floor(d / 864e5), Math.floor(d / 36e5) % 24, Math.floor(d / 6e4) % 60, Math.floor(d / 1e3) % 60];
    ['cdD', 'cdH', 'cdM', 'cdS'].forEach((id, i) => $('#' + id).textContent = String(v[i]).padStart(2, '0'));
    setTimeout(tick, 1000);
  })();
  // Reviews slider
  const track = $('#revTrack'), cards = $$('.rev-card', track), dots = $('#revDots');
  const per = () => innerWidth <= 600 ? 1 : innerWidth <= 960 ? 2 : 3;
  let idx = 0;
  const pages = () => Math.max(1, cards.length - per() + 1);
  const go = i => {
    idx = (i + pages()) % pages();
    track.style.transform = `translateX(-${idx * (cards[0].offsetWidth + 24)}px)`;
    $$('button', dots).forEach((b, j) => b.classList.toggle('on', j === idx));
  };
  const build = () => { dots.innerHTML = Array.from({ length: pages() }, (_, i) => `<button aria-label="Slide ${i + 1}"></button>`).join(''); $$('button', dots).forEach((b, i) => b.onclick = () => go(i)); go(0); };
  build(); addEventListener('resize', build); setInterval(() => go(idx + 1), 5000);
  // Newsletter
  $('#newsForm').onsubmit = e => { e.preventDefault(); $('#newsMsg').textContent = '🎉 You’re in! Check your inbox for 10% off.'; e.target.reset(); };
  // Parallax on hero
  const vis = $('.hero-visual');
  addEventListener('mousemove', e => {
    const x = (e.clientX / innerWidth - .5) * 24, y = (e.clientY / innerHeight - .5) * 24;
    $$('.hero-item', vis).forEach((el, i) => el.style.translate = `${x * (i + 1) * .5}px ${y * (i + 1) * .5}px`);
  });
}

/* ---------- Page: Shop ---------- */
function initShop() {
  const params = new URLSearchParams(location.search);
  let cat = params.get('cat') || 'all', q = '', sort = 'featured';
  const cats = ['all', ...new Set(PRODUCTS.map(p => p.cat))];
  const chips = $('#chips');
  chips.innerHTML = cats.map(c => `<button class="chip" data-c="${c}">${c === 'all' ? 'All' : c.replace('-', ' ').replace(/^./, m => m.toUpperCase())}</button>`).join('');
  const draw = () => {
    $$('.chip', chips).forEach(c => c.classList.toggle('on', c.dataset.c === cat));
    let list = PRODUCTS.filter(p => (cat === 'all' || p.cat === cat) && p.name.toLowerCase().includes(q));
    if (sort === 'low') list.sort((a, b) => a.price - b.price);
    if (sort === 'high') list.sort((a, b) => b.price - a.price);
    if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    $('#count').textContent = `${list.length} product${list.length !== 1 ? 's' : ''}`;
    $('#shopGrid').innerHTML = list.length ? list.map((p, i) => productCard(p, (i % 4) + 1)).join('') : '<div class="empty"><h3>No products found</h3><p>Try a different search or category.</p></div>';
    requestAnimationFrame(initReveal);
  };
  chips.onclick = e => { const c = e.target.closest('.chip'); if (c) { cat = c.dataset.c; draw(); } };
  $('#search').oninput = e => { q = e.target.value.toLowerCase().trim(); draw(); };
  $('#sort').onchange = e => { sort = e.target.value; draw(); };
  draw();
}

/* ---------- Page: Product ---------- */
function initProduct() {
  const p = findP(new URLSearchParams(location.search).get('id')) || PRODUCTS[0];
  document.title = `${p.name} — ${BRAND}`;
  let qty = 1, size = p.size;
  $('#pd').innerHTML = `
    <div class="pd-media reveal left" style="background:${bgGrad(p.bg)}">${productSVG(p.shape, p.color)}</div>
    <div class="pd-info reveal right">
      <span class="eyebrow">${p.cat.replace('-', ' ')}</span><h1>${p.name}</h1>
      <div class="stars">${stars(p.rating)}<small>${p.rating} · ${p.reviews.toLocaleString()} reviews</small></div>
      <div class="price">${money(p.price)}${p.old ? `<del>${money(p.old)}</del>` : ''}</div>
      <p>${p.desc}</p>
      <div class="pd-meta"><div><b>Size</b>${p.size}</div><div><b>Skin type</b>${p.skin}</div><div><b>Free from</b>Parabens, sulphates</div><div><b>Certified</b>Vegan · Cruelty-free</div></div>
      <div class="buy-row">
        <div class="qty"><button id="minus" aria-label="Less">−</button><span id="q">1</span><button id="plus" aria-label="More">+</button></div>
        <button class="btn btn-primary" id="addBtn">Add to bag — <span id="lineTotal">${money(p.price)}</span></button>
      </div>
      <div class="accordion">
        <div class="acc-item open"><button>How to use</button><div class="acc-body"><p>Apply 2–3 drops to clean skin morning and night. Follow with moisturiser and SPF during the day.</p></div></div>
        <div class="acc-item"><button>Key ingredients</button><div class="acc-body"><p>Niacinamide, hyaluronic acid, ceramides, squalane and plant-derived antioxidants. Fragrance-free.</p></div></div>
        <div class="acc-item"><button>Shipping &amp; returns</button><div class="acc-body"><p>Free shipping on orders over $60. Delivered in 3–5 working days. 30-day easy returns.</p></div></div>
      </div></div>`;
  const upd = () => { $('#q').textContent = qty; $('#lineTotal').textContent = money(p.price * qty); };
  $('#minus').onclick = () => { qty = Math.max(1, qty - 1); upd(); };
  $('#plus').onclick = () => { qty++; upd(); };
  $('#addBtn').onclick = () => addToCart(p.id, qty, size);
  $$('.acc-item button').forEach(b => b.onclick = () => b.parentElement.classList.toggle('open'));
  $('#crumb').textContent = p.name;
  const rel = PRODUCTS.filter(x => x.id !== p.id && x.cat === p.cat).concat(PRODUCTS.filter(x => x.id !== p.id && x.cat !== p.cat)).slice(0, 4);
  $('#related').innerHTML = rel.map((x, i) => productCard(x, i + 1)).join('');
}

/* ---------- Page: Cart ---------- */
let promo = 0;
function initCart() {
  const draw = () => {
    const wrap = $('#cartWrap');
    if (!cart.length) { wrap.innerHTML = `<div class="empty-cart"><span class="big">🛍️</span><h2>Your bag is empty</h2><p style="color:var(--ink-soft);margin:12px 0 26px">Looks like you haven’t added anything yet.</p><a href="shop.html" class="btn btn-primary">Start shopping</a></div>`; return; }
    const sub = cart.reduce((s, i) => s + findP(i.id).price * i.qty, 0);
    const disc = sub * promo, ship = sub - disc >= FREE_SHIP ? 0 : 5.95, total = sub - disc + ship;
    const pct = Math.min(100, (sub / FREE_SHIP) * 100);
    wrap.innerHTML = `<div class="cart-grid"><div>${cart.map((i, n) => { const p = findP(i.id); return `
      <div class="cart-item" data-n="${n}"><div class="cart-thumb" style="background:${bgGrad(p.bg)}">${productSVG(p.shape, p.color)}</div>
        <div><h3><a href="product.html?id=${p.id}">${p.name}</a></h3><small>${i.size || p.size} · ${money(p.price)}</small></div>
        <div class="cart-right"><div class="qty"><button data-dec="${n}">−</button><span>${i.qty}</span><button data-inc="${n}">+</button></div><b>${money(p.price * i.qty)}</b><button class="remove" data-rm="${n}">Remove</button></div></div>`; }).join('')}</div>
      <aside class="summary"><h3>Order summary</h3>
        <p class="ship-note">${ship === 0 ? '🎉 You’ve unlocked free shipping!' : `Add <b>${money(FREE_SHIP - (sub - disc))}</b> more for free shipping`}</p>
        <div class="ship-bar"><i style="width:0" data-w="${pct}"></i></div>
        <div class="sum-row"><span>Subtotal</span><span>${money(sub)}</span></div>
        ${disc ? `<div class="sum-row"><span>Discount (GLOW10)</span><span>−${money(disc)}</span></div>` : ''}
        <div class="sum-row"><span>Shipping</span><span>${ship ? money(ship) : 'Free'}</span></div>
        <div class="promo-row"><input class="input" id="promoIn" placeholder="Promo code (try GLOW10)"><button class="btn btn-ghost btn-sm" id="promoBtn">Apply</button></div>
        <div class="sum-row total"><span>Total</span><span>${money(total)}</span></div>
        <button class="btn btn-primary" style="width:100%;justify-content:center;margin-top:18px" id="checkout">Checkout</button></aside></div>`;
    requestAnimationFrame(() => setTimeout(() => $('.ship-bar i') && ($('.ship-bar i').style.width = $('.ship-bar i').dataset.w + '%'), 50));
    $('#promoBtn').onclick = () => { if ($('#promoIn').value.trim().toUpperCase() === 'GLOW10') { promo = .1; toast('🎉 Code applied: 10% off'); draw(); } else toast('Invalid promo code'); };
    $('#checkout').onclick = () => toast('Connect your payment gateway here 💳');
  };
  $('#cartWrap').onclick = e => {
    const t = e.target, g = a => t.dataset[a] !== undefined ? +t.dataset[a] : null;
    if (g('inc') !== null) { cart[g('inc')].qty++; saveCart(); draw(); }
    else if (g('dec') !== null) { const i = cart[g('dec')]; i.qty = Math.max(1, i.qty - 1); saveCart(); draw(); }
    else if (g('rm') !== null) { const n = g('rm'), row = t.closest('.cart-item'); row.classList.add('removing'); setTimeout(() => { cart.splice(n, 1); saveCart(); draw(); }, 380); }
  };
  draw();
}

/* ---------- Page: About ---------- */
function initAbout() { $$('[data-art]').forEach(el => { const p = findP(el.dataset.art); el.innerHTML = productSVG(p.shape, p.color); }); }

/* ---------- Page: Contact ---------- */
function initContact() {
  $('#contactForm').onsubmit = e => { e.preventDefault(); $('#formMsg').textContent = '✅ Thanks! We’ll reply within 24 hours.'; e.target.reset(); };
}

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  renderLayout(); updateCount();
  const page = document.body.dataset.page;
  ({ home: initHome, shop: initShop, product: initProduct, cart: initCart, about: initAbout, contact: initContact })[page]?.();
  initReveal();
  setTimeout(() => $('.loader')?.classList.add('hide'), 350);
});
