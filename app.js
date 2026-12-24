const MENU = [
  { id: 'starters', name: 'Starters', dishes: [
    { id: 's1', name: 'Ful medames', desc: 'Slow-cooked fava beans, olive oil, cumin', price: 45 },
    { id: 's2', name: 'Taameya', desc: 'Herb fritters, tahini, pickled turnip', price: 55 },
    { id: 's3', name: 'Hawawshi bites', desc: 'Spiced beef in baladi bread', price: 75 }
  ]},
  { id: 'grill', name: 'From the grill', dishes: [
    { id: 'g1', name: 'Kofta', desc: 'Charcoal grilled, parsley and onion', price: 180 },
    { id: 'g2', name: 'Shish tawook', desc: 'Chicken skewers, garlic sauce', price: 165 },
    { id: 'g3', name: 'Mixed grill', desc: 'Kofta, tawook, lamb chops', price: 320 }
  ]},
  { id: 'sides', name: 'Sides', dishes: [
    { id: 'd1', name: 'Rice with vermicelli', desc: 'Lightly toasted', price: 40 },
    { id: 'd2', name: 'Baladi salad', desc: 'Tomato, cucumber, onion, lemon', price: 35 }
  ]},
  { id: 'drinks', name: 'Drinks', dishes: [
    { id: 'b1', name: 'Karkade', desc: 'Hibiscus, hot or iced', price: 30 },
    { id: 'b2', name: 'Sahlab', desc: 'Milk, cinnamon, pistachio', price: 45 }
  ]}
];

const SERVICE_RATE = 0.14;
const state = { category: MENU[0].id, lines: new Map() };

const el = (id) => document.getElementById(id);
const money = (n) => 'EGP ' + n.toLocaleString('en-EG');

function renderTabs() {
  const tabs = el('tabs');
  tabs.innerHTML = '';
  MENU.forEach((category) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = category.name;
    button.setAttribute('aria-selected', String(category.id === state.category));
    button.addEventListener('click', () => { state.category = category.id; renderTabs(); renderMenu(); });
    tabs.appendChild(button);
  });
}

function renderMenu() {
  const category = MENU.find((c) => c.id === state.category);
  const menu = el('menu');
  menu.innerHTML = '';
  category.dishes.forEach((dish) => {
    const card = document.createElement('article');
    card.className = 'dish';
    card.innerHTML = `<div><h3>${dish.name}</h3><p>${dish.desc}</p></div>
      <div><span class="price">${money(dish.price)}</span></div>`;
    const add = document.createElement('button');
    add.type = 'button';
    add.className = 'add';
    add.textContent = 'Add';
    add.addEventListener('click', () => addLine(dish));
    card.lastElementChild.appendChild(document.createElement('br'));
    card.lastElementChild.appendChild(add);
    menu.appendChild(card);
  });
}

function addLine(dish) {
  const line = state.lines.get(dish.id) || { dish, qty: 0 };
  line.qty += 1;
  state.lines.set(dish.id, line);
  renderCart();
}

function changeQty(id, delta) {
  const line = state.lines.get(id);
  if (!line) return;
  line.qty += delta;
  if (line.qty <= 0) state.lines.delete(id);
  renderCart();
}

function totals() {
  let subtotal = 0;
  state.lines.forEach(({ dish, qty }) => { subtotal += dish.price * qty; });
  const service = Math.round(subtotal * SERVICE_RATE);
  return { subtotal, service, total: subtotal + service };
}

function renderCart() {
  const lines = el('cart-lines');
  lines.innerHTML = '';
  let count = 0;
  state.lines.forEach(({ dish, qty }) => {
    count += qty;
    const item = document.createElement('li');
    item.innerHTML = `<span>${dish.name}</span>`;
    const right = document.createElement('span');
    right.className = 'qty';
    const minus = document.createElement('button');
    minus.type = 'button'; minus.textContent = '−';
    minus.addEventListener('click', () => changeQty(dish.id, -1));
    const qtyEl = document.createElement('span');
    qtyEl.textContent = String(qty);
    const plus = document.createElement('button');
    plus.type = 'button'; plus.textContent = '+';
    plus.addEventListener('click', () => addLine(dish));
    right.append(minus, qtyEl, plus);
    item.appendChild(right);
    lines.appendChild(item);
  });
  const { subtotal, service, total } = totals();
  el('subtotal').textContent = money(subtotal);
  el('service').textContent = money(service);
  el('total').textContent = money(total);
  el('cart-count').textContent = String(count);
  el('confirm').disabled = count === 0;
}

el('cart-button').addEventListener('click', () => {
  const panel = el('cart');
  panel.hidden = !panel.hidden;
  el('cart-button').setAttribute('aria-expanded', String(!panel.hidden));
});
el('cart-close').addEventListener('click', () => { el('cart').hidden = true; });
el('confirm').addEventListener('click', () => {
  const lines = [...state.lines.values()].map(({ dish, qty }) => `${qty} × ${dish.name}`).join(', ');
  el('done-lines').textContent = lines + '. Total ' + money(totals().total) + '.';
  el('done').hidden = false;
});
el('again').addEventListener('click', () => {
  state.lines.clear(); el('done').hidden = true; el('cart').hidden = true; renderCart();
});

renderTabs(); renderMenu(); renderCart();
