import { mountCoffeeRoast3D } from './coffee3d.js';

const PRODUCTS = [
  {
    id: 'chikmagalur',
    name: 'Chikmagalur Monsooned Malabar',
    origin: 'Karnataka · 1,100m',
    category: 'Single Origin',
    roastHex: '#6F3B1A',
    gradient: 'linear-gradient(135deg, #5c3118, #c87941)',
    notes: 'Dark Chocolate · Hazelnut · Spice',
    basePrice: 540,
    isCoffee: true,
  },
  {
    id: 'coorg',
    name: 'Coorg Honey Estate',
    origin: 'Kodagu · 1,250m',
    category: 'Single Origin',
    roastHex: '#8C4D23',
    gradient: 'linear-gradient(135deg, #7c3f1d, #d97706)',
    notes: 'Caramelized Fig · Wild Honey · Citrus',
    basePrice: 590,
    isCoffee: true,
  },
  {
    id: 'araku',
    name: 'Araku Valley Organic Reserve',
    origin: 'Eastern Ghats · 1,350m',
    category: 'Single Origin',
    roastHex: '#9A5B2C',
    gradient: 'linear-gradient(135deg, #3f6212, #84a93c)',
    notes: 'Roasted Almond · Cane Sugar · Plum',
    basePrice: 640,
    isCoffee: true,
  },
  {
    id: 'wayanad',
    name: 'Wayanad Espresso Dark',
    origin: 'Kerala · 980m',
    category: 'Espresso Blends',
    roastHex: '#3B1D0E',
    gradient: 'linear-gradient(135deg, #24160e, #6f3b1a)',
    notes: 'Molten Cocoa · Molasses · Velvety Crema',
    basePrice: 510,
    isCoffee: true,
  },
  {
    id: 'v60kit',
    name: 'Copper V60 Pour-Over Kit',
    origin: 'RoastCraft Gear',
    category: 'Brew Gear',
    roastHex: '#6F3B1A',
    gradient: 'linear-gradient(135deg, #b45309, #f59e0b)',
    notes: 'Ribbed Ceramic Dripper + 100 Filters',
    basePrice: 1450,
    isCoffee: false,
  },
  {
    id: 'frenchpress',
    name: 'Borosilicate 600ml French Press',
    origin: 'RoastCraft Gear',
    category: 'Brew Gear',
    roastHex: '#6F3B1A',
    gradient: 'linear-gradient(135deg, #334155, #64748b)',
    notes: 'Double Stainless Mesh · Heatproof Handle',
    basePrice: 1290,
    isCoffee: false,
  },
];

const WEIGHT_MULT = { '250g': 1, '500g': 1.85, '1kg': 3.4 };
const BREW_RECIPES = {
  v60: { ratio: 16, temp: '93°C', time: '2:45' },
  aeropress: { ratio: 14, temp: '91°C', time: '1:50' },
  frenchpress: { ratio: 15, temp: '95°C', time: '4:00' },
  mokapot: { ratio: 9, temp: '96°C', time: '3:15' },
};

let activeCat = 'All';
let activeRoastId = 'chikmagalur';
let couponPct = 0;
let cart = JSON.parse(localStorage.getItem('roastcraft_cart_v1') || '[]');
let coffee3d = null;

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => el.classList.add('hidden'), 2400);
}

function saveCart() {
  localStorage.setItem('roastcraft_cart_v1', JSON.stringify(cart));
  renderCart();
}

function renderHeroRoasts() {
  const host = document.getElementById('heroRoastPills');
  const origins = PRODUCTS.filter((p) => p.isCoffee);
  host.innerHTML = origins
    .map(
      (p) =>
        `<button type="button" class="roast-pill ${p.id === activeRoastId ? 'active' : ''}" data-roast-id="${p.id}">${p.name.split(' ')[0]} (${p.notes.split(' · ')[0]})</button>`
    )
    .join('');

  host.querySelectorAll('.roast-pill').forEach((btn) => {
    btn.onclick = () => {
      activeRoastId = btn.getAttribute('data-roast-id');
      const prod = PRODUCTS.find((x) => x.id === activeRoastId);
      if (prod && coffee3d) coffee3d.setRoastTone(prod.roastHex);
      renderHeroRoasts();
    };
  });
}

function renderCategoryPills() {
  const cats = ['All', 'Single Origin', 'Espresso Blends', 'Brew Gear'];
  const host = document.getElementById('catFilterPills');
  host.innerHTML = cats
    .map(
      (c) => `<button type="button" class="roast-pill ${c === activeCat ? 'active' : ''}" data-cat="${c}">${c}</button>`
    )
    .join('');

  host.querySelectorAll('.roast-pill').forEach((btn) => {
    btn.onclick = () => {
      activeCat = btn.getAttribute('data-cat');
      renderCategoryPills();
      renderShopGrid();
    };
  });
}

function renderShopGrid() {
  const grid = document.getElementById('shopGrid');
  const list = activeCat === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === activeCat);

  grid.innerHTML = list
    .map((p) => {
      const configHtml = p.isCoffee
        ? `<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">
            <select class="select weight-sel" data-pid="${p.id}">
              <option value="250g">250g</option>
              <option value="500g">500g</option>
              <option value="1kg">1kg</option>
            </select>
            <select class="select grind-sel" data-pid="${p.id}">
              <option value="Whole Bean">Whole Bean</option>
              <option value="Pour Over V60">Pour Over</option>
              <option value="Espresso">Espresso</option>
              <option value="French Press">French Press</option>
            </select>
          </div>`
        : `<div style="font-size:0.78rem;color:var(--roast)">Standard Studio Edition</div>`;

      return `
        <article class="bean-card">
          <div class="bean-art" style="background:${p.gradient}">
            <span class="origin-tag">${p.origin}</span>
            <span>${p.name.split(' ')[0]}</span>
          </div>
          <div>
            <h3 style="margin:0 0 3px;font-size:1rem">${p.name}</h3>
            <div style="font-size:0.76rem;color:var(--roast)">${p.notes}</div>
          </div>
          ${configHtml}
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:6px">
            <strong class="price-tag" data-price-for="${p.id}" style="font-family:var(--font-mono);font-size:1.05rem">₹${p.basePrice}</strong>
            <button type="button" class="btn btn-espresso add-bag-btn" data-add-id="${p.id}" style="padding:7px 14px;font-size:0.8rem">
              Add to Bag
            </button>
          </div>
        </article>`;
    })
    .join('');

  grid.querySelectorAll('.weight-sel').forEach((sel) => {
    sel.onchange = () => {
      const pid = sel.getAttribute('data-pid');
      const prod = PRODUCTS.find((x) => x.id === pid);
      const priceEl = grid.querySelector(`[data-price-for="${pid}"]`);
      const price = Math.round(prod.basePrice * (WEIGHT_MULT[sel.value] || 1));
      if (priceEl) priceEl.textContent = `₹${price}`;
    };
  });

  grid.querySelectorAll('.add-bag-btn').forEach((btn) => {
    btn.onclick = () => {
      const pid = btn.getAttribute('data-add-id');
      const prod = PRODUCTS.find((x) => x.id === pid);
      const weight = grid.querySelector(`.weight-sel[data-pid="${pid}"]`)?.value || 'Standard';
      const grind = grid.querySelector(`.grind-sel[data-pid="${pid}"]`)?.value || 'Studio Kit';
      const unitPrice = prod.isCoffee
        ? Math.round(prod.basePrice * (WEIGHT_MULT[weight] || 1))
        : prod.basePrice;

      const existing = cart.find((c) => c.id === pid && c.weight === weight && c.grind === grind);
      if (existing) existing.qty += 1;
      else cart.push({ id: pid, name: prod.name, weight, grind, price: unitPrice, qty: 1 });

      saveCart();
      document.getElementById('cartDrawerBackdrop').classList.remove('hidden');
      showToast(`Added ${prod.name} to bag`);
    };
  });
}

function renderCart() {
  const count = cart.reduce((s, c) => s + c.qty, 0);
  document.getElementById('cartCount').textContent = String(count);

  const host = document.getElementById('cartItemsHost');
  if (!cart.length) {
    host.innerHTML = '<p style="color:var(--roast);margin:auto">Your roastery bag is empty.</p>';
    document.getElementById('cartTotalVal').textContent = '₹0';
    return;
  }

  host.innerHTML = cart
    .map(
      (item, idx) => `
      <div style="padding:10px;border-radius:12px;background:var(--cream);border:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;gap:10px">
        <div>
          <strong style="font-size:0.88rem">${item.name}</strong>
          <div style="font-size:0.75rem;color:var(--roast)">${item.weight} · ${item.grind}</div>
          <div style="font-family:var(--font-mono);font-size:0.82rem">₹${item.price * item.qty}</div>
        </div>
        <div style="display:flex;align-items:center;gap:6px">
          <button type="button" class="roast-pill qty-dec" data-idx="${idx}">-</button>
          <span>${item.qty}</span>
          <button type="button" class="roast-pill qty-inc" data-idx="${idx}">+</button>
        </div>
      </div>`
    )
    .join('');

  host.querySelectorAll('.qty-dec').forEach((b) => {
    b.onclick = () => {
      const i = Number(b.getAttribute('data-idx'));
      cart[i].qty -= 1;
      if (cart[i].qty <= 0) cart.splice(i, 1);
      saveCart();
    };
  });
  host.querySelectorAll('.qty-inc').forEach((b) => {
    b.onclick = () => {
      const i = Number(b.getAttribute('data-idx'));
      cart[i].qty += 1;
      saveCart();
    };
  });

  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const total = Math.round(subtotal * (1 - couponPct / 100));
  document.getElementById('cartTotalVal').textContent = `₹${total.toLocaleString('en-IN')}`;
}

function updateBrewCalc() {
  const method = document.getElementById('brewMethod').value;
  const dose = Number(document.getElementById('doseSlider').value);
  const rec = BREW_RECIPES[method] || BREW_RECIPES.v60;
  document.getElementById('doseVal').textContent = `${dose}g`;
  document.getElementById('waterMl').textContent = `${dose * rec.ratio} ml`;
  document.getElementById('brewTemp').textContent = rec.temp;
  document.getElementById('brewTime').textContent = rec.time;
}

// Event Listeners
document.getElementById('brewMethod').onchange = updateBrewCalc;
document.getElementById('doseSlider').oninput = updateBrewCalc;

document.getElementById('bookingForm').onsubmit = (e) => {
  e.preventDefault();
  const name = document.getElementById('bookName').value.trim();
  const dateVal = document.getElementById('bookDate').value;
  const guests = document.getElementById('bookGuests').value;
  const box = document.getElementById('bookingConfirm');
  box.innerHTML = `<strong>Table Reserved!</strong> Looking forward to hosting you, ${name} (${guests}) on <strong>${dateVal}</strong> at RoastCraft Bandra Tasting Bar.`;
  box.classList.remove('hidden');
  e.target.reset();
};

document.getElementById('openCartBtn').onclick = () =>
  document.getElementById('cartDrawerBackdrop').classList.remove('hidden');
document.getElementById('closeCartBtn').onclick = () =>
  document.getElementById('cartDrawerBackdrop').classList.add('hidden');

document.getElementById('applyCouponBtn').onclick = () => {
  const code = document.getElementById('couponInput').value.trim().toUpperCase();
  if (code === 'FIRSTBREW') {
    couponPct = 15;
    renderCart();
    showToast('Coupon FIRSTBREW applied (15% off)!');
  } else {
    showToast('Try coupon FIRSTBREW for 15% off');
  }
};

document.getElementById('placeOrderBtn').onclick = () => {
  if (!cart.length) return showToast('Add coffee to your bag first!');
  const orderId = `RC-${Date.now().toString().slice(-5)}`;
  cart = [];
  couponPct = 0;
  saveCart();
  document.getElementById('cartDrawerBackdrop').classList.add('hidden');
  showToast(`Order ${orderId} confirmed! Fresh roast ships tomorrow.`);
};

// Boot
coffee3d = mountCoffeeRoast3D(document.getElementById('coffee3dHost'));
renderHeroRoasts();
renderCategoryPills();
renderShopGrid();
renderCart();
updateBrewCalc();
