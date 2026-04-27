/**
 * ═══════════════════════════════════════════════════════
 * CARTOON ARTIFACTS — script.js (FIXED)
 * Модули: CATALOG | Cart | Filters | Render | Events
 * ═══════════════════════════════════════════════════════
 */

'use strict';

/* ═══════════════════════════════════════════════
   1. ДАННЫЕ КАТАЛОГА
═══════════════════════════════════════════════ */
const CATALOG = [
  {
    id: 1, name: 'Шапка Финна',
    series: 'Adventure Time', channel: 'Cartoon Network',
    price: 12500, emoji: '🐻',
    img: 'https://th.bing.com/th/id/OIP.XMsGGBzOGUEbBxSGTEnqHAHaD6?w=309&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7',
    desc: 'Белая медвежья шапка из шерсти Ледяного Королевства. Защитит от холода!',
    color: '#00d4ff', badge: '🔥 ХИТ',
  },
  {
    id: 2, name: 'Меч БиМО',
    series: 'Adventure Time', channel: 'Cartoon Network',
    price: 19000, emoji: '⚔️',
    img: 'https://th.bing.com/th/id/OIP.RZ6XzpN58sP7DxM_I0YEQgAAAA?w=52&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7',
    desc: 'Кристальный меч из подземелий. Светится в темноте, когда рядом монстры.',
    color: '#00d4ff', badge: null,
  },
  {
    id: 3, name: 'Корона Льда',
    series: 'Adventure Time', channel: 'Cartoon Network',
    price: 32500, emoji: '👑',
    img: 'https://th.bing.com/th/id/OIP.m-l3YR4nMF_PkcDu-s0_vAHaLF?w=115&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7',
    desc: 'Точная копия короны Ледяного Короля. Дарует силу льда.',
    color: '#00d4ff', badge: '❄️ РЕДКИЙ',
  },
  {
    id: 4, name: 'Плащ Рэйвен',
    series: 'Teen Titans', channel: 'Cartoon Network',
    price: 29900, emoji: '🦇',
    img: 'https://th.bing.com/th/id/OIP.JVJJp0HGTNX11RaFDPqy3QAAAA?w=115&h=181&c=7&r=0&o=5&dpr=1.3&pid=1.7',
    desc: 'Тёмно-синий плащ с капюшоном. Изготовлен в Азарате.',
    color: '#9b5fe0', badge: '💜 ЛИМИТ',
  },
  {
    id: 7, name: 'Очки Чаки',
    series: 'Rugrats', channel: 'Nickelodeon',
    price: 6500, emoji: '🤓',
    img: 'https://th.bing.com/th/id/OIP.46HeLyYvjhYlRNuDLiycIQAAAA?w=115&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7',
    desc: 'Круглые очки в розовой оправе. Для настоящих смельчаков.',
    color: '#ff6b00', badge: '👶 РЕТРО',
  },
  {
    id: 9, name: 'Маска Аанга',
    series: 'Avatar: TLAB', channel: 'Nickelodeon',
    price: 15800, emoji: '🌀',
    img: 'https://th.bing.com/th/id/OIP.4_k5Rj0rA0r4DQgKubYamQHaNF?w=115&h=186&c=7&r=0&o=5&dpr=1.3&pid=1.7',
    desc: 'Ритуальная маска Воздушных Кочевников. Балансирует ци.',
    color: '#ffe03a', badge: '⚡ ЭПИК',
  },
  {
    id: 12, name: 'Кольцо Зима',
    series: 'Danny Phantom', channel: 'Nickelodeon',
    price: 11000, emoji: '💍',
    img: 'https://th.bing.com/th/id/OIP.n36niaHNS9YOSZ-LxvYD-wHaFl?w=219&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7',
    desc: 'Серебряное кольцо с ecto-кристаллом. Работает в призрачном мире.',
    color: '#3eb5f1', badge: '👻 РЕДКИЙ',
  },
  {
    id: 14, name: 'Шляпа Тимми',
    series: 'Fairly OddParents', channel: 'Nickelodeon',
    price: 4900, emoji: '🎩',
    img: 'https://th.bing.com/th/id/OIP.Mkse8PaLIaP9Wr0BOawM8wHaFm?w=243&h=184&c=7&r=0&o=5&dpr=1.3&pid=1.7',
    desc: 'Розовая кепка — символ исполнения желаний.',
    color: '#ff4fa3', badge: '🌈 ФАН',
  },
  {
    id: 15, name: 'Слизь Nickelodeon',
    series: 'Classic Nick', channel: 'Nickelodeon',
    price: 3500, emoji: '🧪',
    img: 'https://th.bing.com/th/id/OIP.g2aqyWRqtq7rg-MToDQEUwHaEM?w=312&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7',
    desc: 'Та самая легендарная зеленая жижа! Осторожно, она липкая.',
    color: '#83c000', badge: '🆕 NEW',
  },
  {
    id: 16, name: 'Коса Мрачника',
    series: 'Grim Adventures', channel: 'Cartoon Network',
    price: 25000, emoji: '💀',
    img: 'https://th.bing.com/th/id/OIP.ERQtZEH_kzhAWkAoIhg8AAHaFP?w=252&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7',
    desc: 'Коса самого Мрака. Не игрушка для детей!',
    color: '#111111', badge: '⚠️ ОПАСНО',
  },
  {
    id: 17, name: 'Маска Рафаэля',
    series: 'TMNT', channel: 'Nickelodeon',
    price: 7000, emoji: '🐢',
    img: 'https://th.bing.com/th/id/OIP.V_Fs_MA_v4-zuvx0j09hdAHaKl?w=128&h=183&c=7&r=0&o=5&dpr=1.3&pid=1.7',
    desc: 'Красная маска для самых дерзких и сильных черепашек.',
    color: '#e62117', badge: null,
  }
];

const PRICE_RANGES = [
  { label: 'Все цены', max: Infinity },
  { label: 'до 10 000 ₸', max: 10000 },
  { label: 'до 20 000 ₸', max: 20000 },
  { label: 'до 40 000 ₸', max: 40000 },
];

/* ═══════════════════════════════════════════════
   2. УТИЛИТЫ
═══════════════════════════════════════════════ */
const fmt = (n) => n.toLocaleString('ru-RU') + ' ₸';

/* ═══════════════════════════════════════════════
   3. КОРЗИНА
═══════════════════════════════════════════════ */
const Cart = (() => {
  const KEY = 'cartoon_cart_kz';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const save = (c) => localStorage.setItem(KEY, JSON.stringify(c));

  let data = load();

  return {
    add(id) { data[id] = (data[id] || 0) + 1; save(data); },
    dec(id) { if (!data[id]) return; data[id]--; if (data[id] <= 0) delete data[id]; save(data); },
    remove(id) { delete data[id]; save(data); },
    get() { return { ...data }; },
    has(id) { return !!data[id]; },
    count() { return Object.values(data).reduce((s, q) => s + q, 0); },
    total() {
      return Object.entries(data).reduce((s, [id, q]) => {
        const p = CATALOG.find(x => x.id === +id);
        return s + (p ? p.price * q : 0);
      }, 0);
    },
  };
})();

/* ═══════════════════════════════════════════════
   4. ФИЛЬТРЫ
═══════════════════════════════════════════════ */
const Filters = (() => {
  let query = '', channel = 'all', maxPrice = Infinity;

  return {
    setQuery(q) { query = q.trim().toLowerCase(); },
    setChannel(ch) { channel = ch; },
    setPrice(max) { maxPrice = max; },
    getChannel() { return channel; },
    getPrice() { return maxPrice; },
    apply() {
      return CATALOG.filter(({ name, series, channel: ch, price }) => {
        const q = !query || name.toLowerCase().includes(query) || series.toLowerCase().includes(query);
        const c = channel === 'all' || ch === channel;
        const p = price <= maxPrice;
        return q && c && p;
      });
    },
  };
})();

/* ═══════════════════════════════════════════════
   5. АНИМАЦИЯ
═══════════════════════════════════════════════ */
const flyToCart = (fromEl, emoji) => {
  const dot = document.getElementById('flyDot');
  const cartBtn = document.getElementById('cartToggle');
  if (!dot || !cartBtn) return;

  const from = fromEl.getBoundingClientRect();
  const to = cartBtn.getBoundingClientRect();

  dot.textContent = emoji;
  dot.style.cssText = `left:${from.left + from.width / 2 - 18}px; top:${from.top + from.height / 2 - 18}px; opacity:1;`;

  dot.animate([
    { left: `${from.left + from.width / 2 - 18}px`, top: `${from.top + from.height / 2 - 18}px`, opacity: 1, transform: 'scale(1)' },
    { left: `${to.left + to.width / 2 - 18}px`, top: `${to.top + to.height / 2 - 18}px`, opacity: 0, transform: 'scale(0.3)' }
  ], { duration: 550, easing: 'ease-in-out', fill: 'forwards' });
};

/* ═══════════════════════════════════════════════
   6. РЕНДЕР
═══════════════════════════════════════════════ */
const Render = {
  catalog(products) {
    const grid = document.getElementById('catalogGrid');
    if (!grid) return;
    grid.innerHTML = '';

    products.forEach((p, i) => {
      const inCart = Cart.has(p.id);
      const card = document.createElement('article');
      card.className = 'card';
      card.style.animationDelay = `${i * 0.05}s`;

      card.innerHTML = `
        ${p.badge ? `<div class="card__badge" style="background:${p.color}">${p.badge}</div>` : ''}
        <div class="card__img" style="background:${p.color}15;">
          <img src="${p.img}" alt="${p.name}" class="product-image" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" style="max-width:100%; max-height:100%; object-fit:contain;">
          <span class="card__emoji" style="display:none">${p.emoji}</span>
        </div>
        <div class="card__body">
          <p class="card__series">${p.series} · ${p.channel}</p>
          <h3 class="card__name">${p.name}</h3>
          <p class="card__desc">${p.desc}</p>
        </div>
        <div class="card__foot">
          <span class="card__price">${fmt(p.price)}</span>
          <button class="card__btn ${inCart ? 'in-cart' : ''}" data-id="${p.id}">
            ${inCart ? '✓ В корзине' : '+ Купить'}
          </button>
        </div>
      `;
      grid.appendChild(card);
    });

    const countBdg = document.getElementById('catalogCountBadge');
    if (countBdg) countBdg.textContent = products.length ? `${products.length} товаров` : '0 товаров';
  },

  cart() {
    const body = document.getElementById('cartBody');
    const count = document.getElementById('cartCount');
    const total = document.getElementById('cartTotal');
    const checkoutBtn = document.getElementById('checkoutBtn'); // Добавлено: поиск кнопки оформления

    if (count) count.textContent = Cart.count();
    if (total) total.textContent = fmt(Cart.total());
    if (!body) return;

    const data = Cart.get();
    const items = Object.entries(data);

    // Добавлено: логика активации кнопки
    if (checkoutBtn) {
      checkoutBtn.disabled = items.length === 0;
    }

    if (!items.length) {
      body.innerHTML = '<div class="cart-empty">Тут пока пусто 🛸</div>';
      return;
    }

    body.innerHTML = items.map(([id, qty]) => {
      const p = CATALOG.find(x => x.id === +id);
      return p ? `
        <div class="cart-item">
          <img src="${p.img}" class="cart-item__mini-img" style="width:40px; height:40px; object-fit:cover; border-radius:6px; border:1px solid #111;">
          <div style="flex:1">
            <div class="cart-item__name">${p.name}</div>
            <div class="cart-item__controls">
              <button class="qty-btn" data-action="dec" data-id="${p.id}">−</button>
              <span class="qty-num">${qty}</span>
              <button class="qty-btn" data-action="inc" data-id="${p.id}">+</button>
            </div>
          </div>
          <div class="cart-item__price">${fmt(p.price * qty)}</div>
        </div>
      ` : '';
    }).join('');
  },

  channelFilters() {
    const g = document.getElementById('filterGroup');
    if (!g) return;
    const channels = ['all', ...new Set(CATALOG.map(p => p.channel))];
    g.innerHTML = channels.map(ch => `
      <button class="filter-chip ${Filters.getChannel() === ch ? 'active' : ''}" data-channel="${ch}">
        ${ch === 'all' ? 'Все' : ch}
      </button>
    `).join('');
  },

  priceFilters() {
    const g = document.getElementById('priceGroup');
    if (!g) return;
    g.innerHTML = PRICE_RANGES.map(r => `
      <button class="filter-chip ${Filters.getPrice() === r.max ? 'active' : ''}" data-price="${r.max}">
        ${r.label}
      </button>
    `).join('');
  }
};

/* ═══════════════════════════════════════════════
   7. ИНИЦИАЛИЗАЦИЯ
═══════════════════════════════════════════════ */
function init() {
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('overlay');

  document.getElementById('cartToggle').onclick = () => { drawer.classList.add('open'); overlay.classList.remove('hidden'); };
  document.getElementById('cartClose').onclick = () => { drawer.classList.remove('open'); overlay.classList.add('hidden'); };
  overlay.onclick = () => { drawer.classList.remove('open'); overlay.classList.add('hidden'); };

  document.getElementById('searchInput').oninput = (e) => { Filters.setQuery(e.target.value); Render.catalog(Filters.apply()); };

  document.getElementById('filterGroup').onclick = (e) => {
    const btn = e.target.closest('[data-channel]');
    if (btn) { Filters.setChannel(btn.dataset.channel); Render.channelFilters(); Render.catalog(Filters.apply()); }
  };

  document.getElementById('priceGroup').onclick = (e) => {
    const btn = e.target.closest('[data-price]');
    if (btn) { Filters.setPrice(btn.dataset.price === 'Infinity' ? Infinity : +btn.dataset.price); Render.priceFilters(); Render.catalog(Filters.apply()); }
  };

  document.getElementById('catalogGrid').onclick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const btn = e.target.closest('.card__btn');
    if (!btn) return;
    const id = +btn.dataset.id;
    const p = CATALOG.find(x => x.id === id);
    Cart.add(id);
    Render.cart();
    btn.textContent = '✓ В корзине';
    btn.classList.add('in-cart');
    flyToCart(btn, p.emoji);
  };

  document.getElementById('cartBody').onclick = (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const { action, id } = btn.dataset;
    if (action === 'inc') Cart.add(+id); else Cart.dec(+id);
    Render.cart();
    Render.catalog(Filters.apply());
  };

  document.getElementById('checkoutBtn').onclick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!Cart.count()) { alert('Корзина пуста!'); return; }
    alert(`Заказ на сумму ${fmt(Cart.total())} оформлен!`);
  };


  Render.channelFilters();
  Render.priceFilters();
  Render.catalog(CATALOG);
  Render.cart();
}

document.addEventListener('DOMContentLoaded', init);