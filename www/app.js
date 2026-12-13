/* Burger Pizza Lover - app logic */
(function () {
  const MENU = window.MENU, CATS = window.CATS, OFFERS = window.OFFERS, ADDONS = window.ADDONS;
  const OFFER = OFFERS[0];
  const $ = (s) => document.querySelector(s);
  const money = (n) => '\u20B9' + Math.round(n).toLocaleString('en-IN');
  const KEY = 'bpl.v1';

  const ICO = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    burger: '<path d="M4 10a8 8 0 0 1 16 0z"/><path d="M3 13.5h18"/><path d="M4.5 17h15a2 2 0 0 1-2 2.5H6.5A2 2 0 0 1 4.5 17z"/>',
    pizza: '<path d="M3.5 4h17L12 21z"/><circle cx="9" cy="8.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="14.5" cy="8.5" r="1.1" fill="currentColor" stroke="none"/>',
    fries: '<path d="M6.5 10h11l-1.4 10h-8.2z"/><path d="M8.6 10V5.5M12 10V4M15.4 10V6"/>',
    cup: '<path d="M7 8h10l-1.2 12H8.2z"/><path d="M6 8h12"/><path d="M14.5 4.5 13 8"/>',
    donut: '<circle cx="12" cy="12" r="8.2"/><circle cx="12" cy="12" r="3.2"/>',
    gift: '<rect x="3" y="9" width="18" height="12" rx="2.5"/><path d="M3 13.5h18M12 9v12"/><path d="M12 9C9.5 9 8 7.6 8 6.2A2.2 2.2 0 0 1 12 5.4 2.2 2.2 0 0 1 16 6.2C16 7.6 14.5 9 12 9z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18z"/>',
    moon: '<path d="M20 14.5A8.5 8.5 0 1 1 10 4a7 7 0 0 0 10 10.5z"/>',
    receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    heart: '<path d="M12 20s-7-4.4-7-9.4A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 7 3.6c0 5-7 9.4-7 9.4z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.8h.01"/>',
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    scooter: '<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M9 17h6l-2.4-6H16l2 6"/><path d="M12.2 11V7h2.6"/>',
    phone: '<path d="M6 3h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12z"/>',
    bag: '<path d="M6 8h12l-1 12H7z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
    user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    check: '<path d="M20 6L9 17l-5-5"/>'
  };
  const CATICON = { all: 'grid', burgers: 'burger', pizzas: 'pizza', sides: 'fries', drinks: 'cup', desserts: 'donut', combos: 'gift' };
  function ico(n, sz) {
    return '<svg width="' + (sz || 16) + '" height="' + (sz || 16) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + (ICO[n] || '') + '</svg>';
  }


  const DEFAULT = {
    lang: 'en', theme: 'light',
    cart: {}, freeId: null, favs: [], orders: [],
    profile: { name: 'Vishal', phone: '+91 74704 85117', address: 'Kurud, Dhamtari, Chhattisgarh' },
    query: '', filter: { cat: 'all', veg: null, max: null, sort: 'rating' },
    pay: 'cod'
  };
  let state = load();
  let screen = 'home';
  let sheet = null;      // {kind:'item'|'free', id, addons:[], qty}
  let timer = null;
  let toastT = null;

  function readRaw() {
    try {
      const v = localStorage.getItem(KEY);
      if (v) return v;
    } catch (e) {}
    try {
      if (window.NativeStore && window.NativeStore.get) return window.NativeStore.get(KEY);
    } catch (e) {}
    return null;
  }
  function writeRaw(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
    try { if (window.NativeStore && window.NativeStore.set) window.NativeStore.set(KEY, v); } catch (e) {}
  }
  function load() {
    try {
      const raw = readRaw();
      if (raw) {
        const s = JSON.parse(raw);
        return Object.assign(JSON.parse(JSON.stringify(DEFAULT)), s, {
          filter: Object.assign({}, DEFAULT.filter, s.filter || {}),
          profile: Object.assign({}, DEFAULT.profile, s.profile || {})
        });
      }
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULT));
  }
  function save() { writeRaw(JSON.stringify(state)); }

  const t = (k) => (window.T[state.lang] && window.T[state.lang][k]) || window.T.en[k] || k;
  const itemById = (id) => MENU.find((m) => m.id === id);
  const nm = (m) => (state.lang === 'hi' ? m.hi : m.en);
  const catName = (c) => (state.lang === 'hi' ? c.hi : c.en);
  const addonById = (id) => {
    for (const k in ADDONS) { const f = ADDONS[k].find((a) => a.id === id); if (f) return f; }
    return null;
  };
  const ADKEY = { burgers: 'burger', pizzas: 'pizza', sides: 'sides', drinks: 'drinks', desserts: 'desserts', combos: 'combos' };
  const addonsFor = (m) => ADDONS[ADKEY[m.cat]] || [];
  const aname = (a) => (state.lang === 'hi' ? a.hi : a.en);

  /* ---------- cart ---------- */
  function lineKey(id, addons) { return id + '|' + (addons || []).slice().sort().join(','); }
  function cartLines() {
    const out = [];
    Object.keys(state.cart).forEach((k) => {
      const l = state.cart[k], m = itemById(l.id);
      if (!m || !l.qty) return;
      const addonSum = (l.addons || []).reduce((s, a) => s + ((addonById(a) || {}).price || 0), 0);
      out.push({ key: k, id: l.id, item: m, qty: l.qty, addons: l.addons || [], unit: m.price + addonSum, amount: (m.price + addonSum) * l.qty });
    });
    return out;
  }
  const cartCount = () => cartLines().reduce((s, l) => s + l.qty, 0);

  function addToCart(id, addons, qty) {
    const k = lineKey(id, addons);
    if (!state.cart[k]) state.cart[k] = { id: id, addons: (addons || []).slice(), qty: 0 };
    state.cart[k].qty += (qty || 1);
    save();
    toast(nm(itemById(id)) + ' \u2014 ' + t('addedToCart'));
  }
  function bump(k, d) {
    if (!state.cart[k]) return;
    state.cart[k].qty += d;
    if (state.cart[k].qty <= 0) delete state.cart[k];
    save(); render();
  }
  function removeLine(k) { delete state.cart[k]; save(); render(); }

  /* ---------- the one offer ---------- */
  function offerState() {
    const lines = cartLines();
    const pizzas = lines.filter((l) => l.item.cat === 'pizzas');
    const pizzaSub = pizzas.reduce((s, l) => s + l.amount, 0);
    const need = Math.max(0, 600 - pizzaSub);
    const unlocked = pizzaSub >= 600;
    const freeItem = state.freeId && unlocked ? itemById(state.freeId) : null;
    const freeValue = freeItem ? Math.min(freeItem.price, 600) : 0;
    const eligible = MENU.filter((m) => m.cat === 'pizzas' && m.price <= 600);
    return { pizzaSub: pizzaSub, need: need, unlocked: unlocked, freeItem: freeItem, freeValue: freeValue, eligible: eligible, count: pizzas.length };
  }
  function bill() {
    const lines = cartLines();
    const itemTotal = lines.reduce((s, l) => s + l.amount, 0);
    const o = offerState();
    const delivery = itemTotal > 0 ? 29 : 0;
    const platform = itemTotal > 0 ? 6 : 0;
    const gst = Math.round(itemTotal * 0.05);
    const total = itemTotal + delivery + platform + gst;
    return { itemTotal: itemTotal, delivery: delivery, platform: platform, gst: gst, total: total, offer: o };
  }

  /* ---------- helpers ---------- */
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg; el.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(() => el.classList.remove('on'), 1900);
  }
  function itemsLabel(n) {
    if (n === 1) return '1 ' + (state.lang === 'hi' ? '\u0906\u0907\u091f\u092e' : 'item');
    return n + ' ' + t('itemsCount');
  }
  function stars(r) { return '<span class="stars">\u2605 ' + r.toFixed(1) + '</span>'; }
  function vmark(veg) { return '<span class="vmark' + (veg ? '' : ' nv') + '"></span>'; }
  function tagOf(m) {
    if (!m.tags || !m.tags.length) return '';
    const tg = m.tags[0];
    const label = tg === 'bestseller' ? (state.lang === 'hi' ? 'लोकप्रिय' : 'Bestseller') : tg === 'hot' ? (state.lang === 'hi' ? 'हॉट' : 'Hot') : (state.lang === 'hi' ? 'नया' : 'New');
    return '<span class="tag ' + (tg === 'bestseller' ? '' : tg) + '">' + label + '</span>';
  }
  function heart(id) {
    const on = state.favs.indexOf(id) >= 0;
    return '<button class="fav" data-act="fav" data-id="' + id + '" aria-label="favourite">' +
      '<svg viewBox="0 0 24 24" fill="' + (on ? '#E23744' : 'none') + '" stroke="' + (on ? '#E23744' : '#8C7668') + '" stroke-width="2.2"><path d="M12 20s-7-4.35-7-9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7 3.5C19 15.65 12 20 12 20z"/></svg></button>';
  }
  function card(m) {
    return '<article class="card" data-act="item" data-id="' + m.id + '">' +
      '<div class="artwrap">' + window.art(m.art.k, m.art.o) + tagOf(m) + heart(m.id) + '</div>' +
      '<div class="body">' +
        '<div class="name">' + vmark(m.veg) + ' ' + nm(m) + '</div>' +
        '<div class="meta">' + stars(m.rating) + '<span>' + (m.votes > 999 ? (m.votes / 1000).toFixed(1) + 'k' : m.votes) + '</span></div>' +
        '<div class="row"><div class="price">' + money(m.price) + (m.mrp ? '<s>' + money(m.mrp) + '</s>' : '') + '</div>' +
        '<button class="addbtn" data-act="quickadd" data-id="' + m.id + '">+</button></div>' +
      '</div></article>';
  }
  function itemRow(m) { return card(m); }

  function filtered() {
    const f = state.filter;
    let list = MENU.slice();
    if (f.cat !== 'all') list = list.filter((m) => m.cat === f.cat);
    if (f.veg === 1) list = list.filter((m) => m.veg);
    if (f.veg === 0) list = list.filter((m) => !m.veg);
    if (f.max) list = list.filter((m) => m.price <= f.max);
    const q = (state.query || '').trim().toLowerCase();
    if (q) {
      list = list.filter((m) => (m.en + ' ' + m.hi + ' ' + m.desc + ' ' + m.cat).toLowerCase().indexOf(q) >= 0);
    }
    if (f.sort === 'low') list.sort((a, b) => a.price - b.price);
    else if (f.sort === 'high') list.sort((a, b) => b.price - a.price);
    else list.sort((a, b) => b.rating - a.rating || b.votes - a.votes);
    return list;
  }

  /* ---------- views ---------- */
  function nav() {
    const n = cartCount();
    const tabs = [
      ['home', t('home'), '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'],
      ['menu', t('menu'), '<path d="M4 5h16M4 12h16M4 19h10"/>'],
      ['cart', t('cart'), '<path d="M4 5h2l2.4 10.2a2 2 0 0 0 2 1.6h7.2a2 2 0 0 0 2-1.5L21 8H7"/><circle cx="10" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/>'],
      ['orders', t('orders'), '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>'],
      ['profile', t('profile'), '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>']
    ];
    return '<nav class="nav">' + tabs.map(function (x) {
      const on = (screen === x[0]) || (x[0] === 'cart' && screen === 'pay') || (x[0] === 'orders' && screen === 'track');
      return '<button data-act="nav" data-screen="' + x[0] + '" class="' + (on ? 'on' : '') + '">' +
        '<span class="navwrap"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + x[2] + '</svg>' +
        (x[0] === 'cart' && n ? '<span class="badge nbadge">' + n + '</span>' : '') + '</span>' +
        '<span>' + x[1] + '</span></button>';
    }).join('') + '</nav>';
  }

  function vHome() {
    const best = MENU.filter((m) => m.tags && m.tags.indexOf('bestseller') >= 0).slice(0, 8);
    const rec = MENU.filter((m) => ['burgers', 'pizzas', 'sides', 'combos'].indexOf(m.cat) >= 0).slice(0, 6);
    return '<section class="screen active">' +
      '<div class="hero">' +
        '<div class="hero-top">' +
          '<div class="loc"><span class="pin"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/></svg></span>' +
            '<div><small>' + t('deliverTo') + '</small><b>' + state.profile.address.split(',')[0] + ' <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3"><path d="M6 9l6 6 6-6"/></svg></b></div></div>' +
          '<div class="avatar">' + (state.profile.name || 'V').slice(0, 1).toUpperCase() + '</div>' +
        '</div>' +
        '<h1>' + (state.lang === 'hi' ? 'भूख लगी है?' : 'Bhookh lagi hai?') + '</h1>' +
        '<p>' + t('tagline') + '</p>' +
        '<div class="search" data-act="goMenu"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#8C7668" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
          '<input id="homesearch" placeholder="' + t('search') + '" readonly><span class="kbd">' + (state.lang === 'hi' ? 'खोजो' : 'SEARCH') + '</span></div>' +
      '</div>' +

      '<div class="sec"><div class="sec-head"><h3>' + t('categories') + '</h3></div>' +
        '<div class="chips">' + CATS.filter((c) => c.id !== 'all').map((c) =>
          '<button class="chip" data-act="cat" data-cat="' + c.id + '"><span class="em">' + ico(CATICON[c.id], 15) + '</span>' + catName(c) + '</button>').join('') +
        '</div></div>' +

      '<div class="sec"><div class="offerbox" data-act="goCart">' +
        '<div class="oh"><span class="pill">' + (state.lang === 'hi' ? 'ऑफ़र' : 'OFFER') + '</span><b>' + OFFER.headline + '</b></div>' +
        '<p>' + (state.lang === 'hi' ? OFFER.hi : OFFER.en) + '</p>' +
        '<div class="terms">' + OFFER.terms + '</div>' +
      '</div></div>' +

      '<div class="sec"><div class="sec-head"><h3>' + t('best') + '</h3><span data-act="cat" data-cat="all">' + t('seeAll') + '</span></div>' +
        '<div class="rail">' + best.map(card).join('') + '</div></div>' +

      '<div class="sec"><div class="sec-head"><h3>' + t('recommended') + '</h3><span data-act="cat" data-cat="all">' + t('seeAll') + '</span></div>' +
        '<div class="grid">' + rec.map(card).join('') + '</div></div>' +
      '</section>' + nav();
  }

  function vMenu() {
    const list = filtered();
    return '<section class="screen active">' +
      '<div class="bar"><button class="iconbtn" data-act="nav" data-screen="home"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 18l-6-6 6-6"/></svg></button>' +
        '<h2>' + t('menu') + '</h2><span class="countpill">' + list.length + ' ' + t('items') + '</span></div>' +
      '<div class="searchbar2"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
        '<input id="q" placeholder="' + t('search') + '" value="' + (state.query || '').replace(/"/g, '&quot;') + '">' +
        (state.query ? '<button class="xbtn" data-act="clearq">\u00d7</button>' : '') + '</div>' +
      '<div class="chips" style="padding-left:16px">' + CATS.map((c) =>
        '<button class="chip ' + (state.filter.cat === c.id ? 'on' : '') + '" data-act="cat" data-cat="' + c.id + '"><span class="em">' + ico(CATICON[c.id], 14) + '</span> ' + catName(c) + '</button>').join('') + '</div>' +
      '<div class="filters">' +
        '<button class="fchip ' + (state.filter.veg === 1 ? 'on' : '') + '" data-act="veg" data-v="1"><span class="vmark"></span>' + t('vegOnly') + '</button>' +
        '<button class="fchip ' + (state.filter.veg === 0 ? 'on' : '') + '" data-act="veg" data-v="0"><span class="vmark nv"></span>' + t('nonVeg') + '</button>' +
        '<button class="fchip ' + (state.filter.max === 200 ? 'on' : '') + '" data-act="price" data-v="200">' + t('under200') + '</button>' +
        '<button class="fchip ' + (state.filter.max === 300 ? 'on' : '') + '" data-act="price" data-v="300">' + t('under300') + '</button>' +
        '<button class="fchip" data-act="sort">' + (state.filter.sort === 'rating' ? t('sortRating') : state.filter.sort === 'low' ? t('sortLow') : t('sortHigh')) + ' \u2195</button>' +
      '</div>' +
      '<div class="sec" id="menulist">' + (list.length ? '<div class="grid">' + list.map(itemRow).join('') + '</div>' :
        '<div class="empty">' + ico('search', 46) + '<h3>' + t('emptySearch') + '</h3><p>' + t('emptySearchSub') + '</p></div>') + '</div>' +
      '</section>' + nav();
  }

  function offerCard() {
    const o = offerState();
    const pct = Math.min(100, Math.round((o.pizzaSub / 600) * 100));
    let html = '<div class="offerbox">' +
      '<div class="oh"><span class="pill">' + (state.lang === 'hi' ? 'ऑफ़र' : 'OFFER') + '</span><b>' + OFFER.headline + '</b></div>';
    if (!o.unlocked) {
      html += '<div class="prog"><i style="width:' + pct + '%"></i></div>' +
        '<div class="ptext">' + money(o.need) + ' ' + t('freeProgress') + ' <span>(' + money(o.pizzaSub) + '/600)</span></div>';
    } else if (!o.freeItem) {
      html += '<div class="prog full"><i style="width:100%"></i></div>' +
        '<div class="ptext ok">' + ico('check', 13) + ' ' + t('freeUnlocked') + '</div>' +
        '<button class="btn small" data-act="free">' + t('chooseFree') + '</button>';
    } else {
      html += '<div class="ptext ok">' + ico('check', 13) + ' ' + t('freeUnlocked') + '</div>' +
        '<div class="freeline"><span>' + nm(o.freeItem) + '</span><b>' + t('free') + '</b></div>' +
        '<button class="linkbtn" data-act="free">' + t('change') + '</button>';
    }
    html += '<div class="terms">' + OFFER.terms + '</div></div>';
    return html;
  }

  function vCart() {
    const lines = cartLines();
    if (!lines.length) {
      return '<section class="screen active"><div class="bar"><button class="iconbtn" data-act="nav" data-screen="home">' +
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 18l-6-6 6-6"/></svg></button><h2>' + t('cart') + '</h2></div>' +
        '<div class="empty">' + ico('bag', 46) + '<h3>' + t('cartEmpty') + '</h3><p>' + t('cartEmptySub') + '</p>' +
        '<button class="btn" style="max-width:220px;margin:18px auto 0" data-act="nav" data-screen="menu">' + t('browse') + '</button></div></section>' + nav();
    }
    const b = bill();
    return '<section class="screen active">' +
      '<div class="bar"><button class="iconbtn" data-act="nav" data-screen="menu"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 18l-6-6 6-6"/></svg></button>' +
        '<h2>' + t('cart') + ' \u00b7 ' + itemsLabel(cartCount() + (b.offer.freeItem ? 1 : 0)) + '</h2>' +
        '<button class="txtbtn" data-act="clearcart">' + t('clear') + '</button></div>' +
      '<div class="sec">' + offerCard() + '</div>' +
      '<div class="sec"><div class="lines">' + lines.map(function (l) {
        return '<div class="cart-item"><div class="thumb">' + window.art(l.item.art.k, l.item.art.o) + '</div>' +
          '<div class="info"><b>' + vmark(l.item.veg) + ' ' + nm(l.item) + '</b>' +
          '<small>' + (l.addons.length ? l.addons.map((a) => aname(addonById(a) || {})).join(', ') : money(l.item.price) + ' each') + '</small>' +
          '<div class="qty" style="margin-top:6px"><button data-act="dec" data-key="' + l.key + '">\u2212</button><b>' + l.qty + '</b><button data-act="inc" data-key="' + l.key + '">+</button></div></div>' +
          '<div class="rt"><b>' + money(l.amount) + '</b><button class="rm" data-act="rm" data-key="' + l.key + '">\u00d7</button></div></div>';
      }).join('') +
        (b.offer.freeItem ? '<div class="cart-item freel"><div class="thumb">' + window.art(b.offer.freeItem.art.k, b.offer.freeItem.art.o) + '</div>' +
          '<div class="info"><b>' + vmark(b.offer.freeItem.veg) + ' ' + nm(b.offer.freeItem) + '</b><small>' + t('freeItem') + ' \u00b7 ' + money(b.offer.freeItem.price) + '</small></div>' +
          '<div class="rt"><b class="freebadge">' + t('free') + '</b></div></div>' : '') +
        '</div></div>' +
      '<div class="sec"><div class="bill"><h4>' + t('billDetails') + '</h4>' +
        '<div class="line"><span>' + t('itemTotal') + '</span><span>' + money(b.itemTotal + b.offer.freeValue) + '</span></div>' +
        (b.offer.freeValue ? '<div class="line disc"><span>' + t('freePizza') + ' \u00b7 ' + nm(b.offer.freeItem) + '</span><span>\u2212' + money(b.offer.freeValue) + '</span></div>' : '') +
        '<div class="line"><span>' + t('delivery') + '</span><span>' + money(b.delivery) + '</span></div>' +
        '<div class="line"><span>' + t('platform') + '</span><span>' + money(b.platform) + '</span></div>' +
        '<div class="line"><span>' + t('gst') + '</span><span>' + money(b.gst) + '</span></div>' +
        '<div class="line total"><span>' + t('total') + '</span><span>' + money(b.total) + '</span></div>' +
      '</div>' +
      (b.offer.freeValue ? '<div class="saved">' + ico('check', 13) + ' ' + (state.lang === 'hi' ? 'तुमने बचाए' : 'You saved') + ' ' + money(b.offer.freeValue) + '</div>' : '') +
      '</div>' +
      '<div class="sec" style="padding-bottom:18px"><button class="btn" data-act="checkout">' + t('checkout') + ' \u00b7 ' + money(b.total) + '</button>' +
      '<div class="demo-mini">' + t('payDemo') + '</div></div>' +
      '</section>' + nav();
  }

  function vPay() {
    const b = bill();
    return '<section class="screen active"><div class="bar"><button class="iconbtn" data-act="nav" data-screen="cart">' +
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 18l-6-6 6-6"/></svg></button><h2>' + t('payTitle') + '</h2></div>' +
      '<div class="sec"><div class="paycard"><small>' + t('total') + '</small><b>' + money(b.total) + '</b><span>' + cartCount() + ' ' + t('itemsCount') + '</span></div>' +
      '<div class="democallout big"><div><b>' + t('payDemo') + '</b><small>' + t('payDemoSub') + '</small></div></div>' +
      '<div class="rowcard" style="margin-top:16px">' +
        '<div class="rowitem" data-act="pay" data-v="cod"><span class="ic">' + ico('bag', 17) + '</span><div class="tt"><b>' + t('cod') + '</b><small>' + (state.lang === 'hi' ? 'पैसा नहीं कटेगा' : 'Nothing is charged') + '</small></div><span class="radio ' + (state.pay === 'cod' ? 'on' : '') + '"></span></div>' +
        '<div class="rowitem" data-act="pay" data-v="upi"><span class="ic">' + ico('phone', 17) + '</span><div class="tt"><b>' + t('upi') + '</b><small>' + (state.lang === 'hi' ? 'सिर्फ़ डेमो' : 'Demo only') + '</small></div><span class="radio ' + (state.pay === 'upi' ? 'on' : '') + '"></span></div>' +
      '</div>' +
      '<button class="btn" style="margin-top:18px" data-act="placeorder">' + t('payNow') + '</button></div></section>' + nav();
  }

  function vTrack() {
    const o = state.order;
    if (!o) return vOrders();
    const stage = o.stage || 0;
    const eta = stage === 0 ? 24 : stage === 1 ? 11 : 0;
    const steps = [
      [t('orderPlaced'), (state.lang === 'hi' ? 'ऑर्डर मिल गया' : 'Restaurant accepted your order')],
      [t('preparing'), (state.lang === 'hi' ? 'खाना बन रहा है' : 'Your food is being cooked')],
      [t('onTheWay'), (state.lang === 'hi' ? 'डिलीवरी पार्टनर निकल गया' : 'Delivery partner picked it up')],
      [t('delivered'), (state.lang === 'hi' ? 'मज़े से खाओ' : 'Enjoy your meal')]
    ];
    return '<section class="screen active">' +
      '<div class="track-hero"><div class="hero-top"><div><small style="font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;opacity:.82;font-weight:700">' + t('orderId') + '</small>' +
      '<div style="font-weight:800;font-size:13px">#' + o.id + '</div></div>' +
      '<div class="avatar">' + ico(stage === 2 ? 'check' : 'scooter', 17) + '</div></div>' +
      '<h2>' + (stage === 2 ? t('delivered') : stage === 1 ? t('onTheWay') : t('preparing')) + '</h2>' +
      '<p>' + (stage === 2 ? (state.lang === 'hi' ? 'ऑर्डर पहुँच गया' : 'Your order has arrived') : (state.lang === 'hi' ? 'डेमो ट्रैकिंग चल रही है' : 'Demo tracking is running')) + '</p>' +
      '<div class="eta">' + (stage === 2 ? '<b>\u2713</b>' : '<b>' + eta + '</b><span>' + t('mins') + '</span>') + '</div></div>' +
      '<div class="sec" style="margin-top:-16px"><div class="map"><div class="road"></div><div class="road v"></div>' +
      '<svg class="route" viewBox="0 0 100 60" preserveAspectRatio="none"><path d="M14 38 L46 38 L46 14 L72 14" fill="none" stroke="#FF5A1F" stroke-width="1.6" stroke-dasharray="4 3" stroke-linecap="round" opacity=".55"/></svg>' +
      '<div class="rider" style="left:' + (stage === 0 ? '14%' : stage === 1 ? '46%' : '72%') + ';top:' + (stage === 0 ? '58%' : stage === 1 ? '42%' : '18%') + '">' + ico('scooter', 18) + '</div>' +
      '<div class="pin2"><i>\ud83c\udfe0</i></div></div></div>' +
      '<div class="sec"><div class="steps">' + steps.map(function (s, i) {
        const cls = i < stage + 1 ? (i === stage ? 'now' : 'done') : '';
        return '<div class="step ' + cls + '"><div class="dot">' + (i < stage ? '\u2713' : i === stage ? '\u25cf' : i + 1) + '</div>' +
          '<div class="txt"><b>' + s[0] + '</b><small>' + s[1] + '</small></div></div>';
      }).join('') + '</div>' +
      '<div class="ridercard"><div class="ph">' + ico('user', 20) + '</div><div class="nm"><b>' + t('rider') + '</b><small>' + (state.lang === 'hi' ? 'राहुल \u00b7 4.8 \u2605' : 'Rahul \u00b7 4.8 \u2605') + '</small></div>' +
      '<div class="act"><button data-act="rider">' + ico('phone', 16) + '</button><button data-act="rider">' + ico('chat', 16) + '</button></div></div>' +
      '<div class="democallout"><div><b>' + t('trackNote') + '</b><small>' + (state.lang === 'hi' ? 'ये ऐप डेमो है, कोई असली राइडर नहीं है।' : 'This app is a demo. There is no real rider or restaurant.') + '</small></div></div>' +
      '<button class="btn ghost" style="margin-top:16px" data-act="nav" data-screen="home">' + t('backHome') + '</button>' +
      '</div></section>' + nav();
  }

  function vOrders() {
    const list = state.orders;
    return '<section class="screen active"><div class="bar"><button class="iconbtn" data-act="nav" data-screen="home"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 18l-6-6 6-6"/></svg></button><h2>' + t('history') + '</h2></div>' +
      (list.length ? '<div class="sec">' + list.map(function (o) {
        return '<div class="order"><div class="top"><div><b>#' + o.id + '</b><small>' + o.when + ' \u00b7 ' + o.count + ' ' + t('itemsInOrder') + '</small></div>' +
          '<span class="status ' + (o.stage < 2 ? 'live' : '') + '">' + (o.stage === 0 ? t('preparing') : o.stage === 1 ? t('onTheWay') : t('delivered')) + '</span></div>' +
          '<div class="items">' + o.items.slice(0, 4).map((i) => '<span>' + i + '</span>').join('') + (o.items.length > 4 ? '<span>+' + (o.items.length - 4) + '</span>' : '') + '</div>' +
          '<div class="foot"><b>' + money(o.total) + '</b><button data-act="reorder" data-id="' + o.id + '">' + t('reorder') + '</button></div></div>';
      }).join('') + '</div>' : '<div class="empty"><div class="big">\ud83e\uddfe</div><h3>' + t('noOrders') + '</h3><p>' + t('noOrdersSub') + '</p></div>') +
      '</section>' + nav();
  }

  function vFavs() {
    const list = state.favs.map(itemById).filter(Boolean);
    return '<section class="screen active"><div class="bar"><button class="iconbtn" data-act="nav" data-screen="profile"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 18l-6-6 6-6"/></svg></button><h2>' + t('favourites') + '</h2></div>' +
      (list.length ? '<div class="sec"><div class="grid">' + list.map(card).join('') + '</div></div>' :
        '<div class="empty">' + ico('heart', 46) + '<h3>' + t('noFav') + '</h3><p>' + t('noFavSub') + '</p></div>') +
      '</section>' + nav();
  }

  function vProfile() {
    return '<section class="screen active">' +
      '<div class="profile-hero"><div class="pavatar">' + (state.profile.name || 'V').slice(0, 1).toUpperCase() + '</div>' +
        '<h2>' + state.profile.name + '</h2><p>' + state.profile.phone + '</p>' +
        '<p style="opacity:.8">' + state.profile.address + '</p></div>' +
      '<div class="sec">' +
        '<div class="rowcard">' +
          '<div class="rowitem"><span class="ic">' + ico('globe', 17) + '</span><div class="tt"><b>' + t('language') + '</b><small>' + (state.lang === 'hi' ? 'हिंदी' : 'English') + '</small></div>' +
            '<div class="seg"><button data-act="lang" data-v="en" class="' + (state.lang === 'en' ? 'on' : '') + '">EN</button><button data-act="lang" data-v="hi" class="' + (state.lang === 'hi' ? 'on' : '') + '">\u0939\u093f</button></div></div>' +
          '<div class="rowitem"><span class="ic">' + ico('moon', 17) + '</span><div class="tt"><b>' + t('darkMode') + '</b><small>' + (state.theme === 'dark' ? (state.lang === 'hi' ? 'चालू' : 'On') : (state.lang === 'hi' ? 'बंद' : 'Off')) + '</small></div>' +
            '<div class="switch ' + (state.theme === 'dark' ? 'on' : '') + '" data-act="theme"></div></div>' +
        '</div>' +
        '<div class="rowcard">' +
          '<div class="rowitem" data-act="nav" data-screen="orders"><span class="ic">' + ico('receipt', 17) + '</span><div class="tt"><b>' + t('history') + '</b><small>' + state.orders.length + ' ' + (state.lang === 'hi' ? 'ऑर्डर' : 'orders') + '</small></div><span class="chev">\u203a</span></div>' +
          '<div class="rowitem" data-act="nav" data-screen="favs"><span class="ic">' + ico('heart', 17) + '</span><div class="tt"><b>' + t('favourites') + '</b><small>' + state.favs.length + ' ' + (state.lang === 'hi' ? 'डिश' : 'dishes') + '</small></div><span class="chev">\u203a</span></div>' +
          '<div class="rowitem" data-act="nav" data-screen="about"><span class="ic">' + ico('info', 17) + '</span><div class="tt"><b>' + t('about') + '</b><small>' + (state.lang === 'hi' ? 'डेमो ऐप' : 'Demo app') + '</small></div><span class="chev">\u203a</span></div>' +
        '</div>' +
        '<div class="madeby">' + t('madeBy') + ' \u00b7 v1.0</div>' +
      '</div></section>' + nav();
  }

  function vAbout() {
    return '<section class="screen active"><div class="bar"><button class="iconbtn" data-act="nav" data-screen="profile"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 18l-6-6 6-6"/></svg></button><h2>' + t('about') + '</h2></div>' +
      '<div class="sec"><div class="aboutbox"><div class="logo">\ud83c\udf54</div><h3>Burger Pizza Lover</h3><small>' + t('version') + ' 1.0</small>' +
      '<p>' + t('aboutText') + '</p>' +
      '<div class="aboutrow"><span>' + t('madeBy') + '</span><b>Vishal</b></div>' +
      '<div class="aboutrow"><span>' + (state.lang === 'hi' ? 'ऑफ़र की शर्तें' : 'Offer terms') + '</span><b>' + OFFER.headline + '</b></div>' +
      '<div class="terms" style="margin-top:10px">' + OFFER.terms + '</div></div></div></section>' + nav();
  }

  /* ---------- sheets ---------- */
  function openItem(id) {
    sheet = { kind: 'item', id: id, addons: [], qty: 1 };
    drawSheet();
  }
  function openFree() {
    sheet = { kind: 'free', id: state.freeId || '' };
    drawSheet();
  }
  function closeSheet() {
    sheet = null;
    $('#sheet').classList.remove('on');
    $('#backdrop').classList.remove('on');
  }
  function drawSheet() {
    const el = $('#sheet');
    if (!sheet) { el.classList.remove('on'); $('#backdrop').classList.remove('on'); return; }
    let html = '';
    if (sheet.kind === 'item') {
      const m = itemById(sheet.id);
      const addonSum = sheet.addons.reduce((s, a) => s + ((addonById(a) || {}).price || 0), 0);
      html = '<div class="grab"></div><button class="close" data-act="closesheet">\u00d7</button>' +
        '<div class="sheet-art">' + window.art(m.art.k, m.art.o) + '</div>' +
        '<div class="sheet-body"><div class="metarow">' + stars(m.rating) + '<span class="votes">' + m.votes + ' ' + (state.lang === 'hi' ? 'रेटिंग' : 'ratings') + '</span><span class="vegpill">' + vmark(m.veg) + (m.veg ? t('veg') : t('nonveg')) + '</span></div>' +
        '<h2>' + nm(m) + '</h2><div class="price">' + money(m.price) + (m.mrp ? '<s>' + money(m.mrp) + '</s>' : '') + '</div>' +
        '<p class="desc">' + m.desc + '</p>' +
        (addonsFor(m).length ? '<div class="optgroup"><h4>' + t('addons') + '</h4><small>' + t('optional') + '</small>' +
          addonsFor(m).map(function (a) {
            const on = sheet.addons.indexOf(a.id) >= 0;
            return '<div class="opt" data-act="addon" data-id="' + a.id + '"><span class="radio ' + (on ? 'on' : '') + '"></span><span class="lbl">' + aname(a) + '</span><span class="amt">' + (a.price ? '+ ' + money(a.price) : t('free')) + '</span></div>';
          }).join('') + '</div>' : '') +
        '<div class="optgroup"><h4>' + t('quantity') + '</h4><div class="opt"><span class="lbl"></span><span class="qty"><button data-act="sq" data-v="-1">\u2212</button><b>' + sheet.qty + '</b><button data-act="sq" data-v="1">+</button></span></div></div>' +
        '</div>' +
        '<div class="sheet-cta"><button class="btn" data-act="addcart">' + t('addToCart') + ' \u00b7 ' + money((m.price + addonSum) * sheet.qty) + '</button></div>';
    } else {
      const o = offerState();
      html = '<div class="grab"></div><button class="close" data-act="closesheet">\u00d7</button>' +
        '<div class="sheet-body" style="padding-top:16px"><h2 style="font-size:18px;margin-top:6px">' + t('pickFree') + '</h2>' +
        '<p class="desc">' + OFFER.terms + '</p>' +
        '<div class="freepick">' + o.eligible.map(function (m) {
          return '<div class="frow" data-act="pickfree" data-id="' + m.id + '"><div class="fthumb">' + window.art(m.art.k, m.art.o) + '</div>' +
            '<div class="fi"><b>' + vmark(m.veg) + ' ' + nm(m) + '</b><small>' + money(m.price) + ' \u00b7 ' + m.rating.toFixed(1) + ' \u2605</small></div>' +
            '<span class="freebtn ' + (state.freeId === m.id ? 'on' : '') + '">' + (state.freeId === m.id ? '\u2713' : t('free')) + '</span></div>';
        }).join('') + '</div></div>';
    }
    el.innerHTML = html;
    el.classList.add('on');
    $('#backdrop').classList.add('on');
  }

  /* ---------- orders ---------- */
  function placeOrder() {
    const b = bill();
    if (!cartCount()) return;
    const lines = cartLines();
    const names = lines.map((l) => nm(l.item) + (l.qty > 1 ? ' \u00d7' + l.qty : ''));
    if (b.offer.freeItem) names.push(nm(b.offer.freeItem) + ' (' + t('free') + ')');
    const now = new Date();
    const id = 'BPL' + String(now.getTime()).slice(-6);
    const when = now.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }) + ', ' + now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    const order = { id: id, when: when, items: names, count: cartCount() + (b.offer.freeItem ? 1 : 0), total: b.total, stage: 0, saved: b.offer.freeValue };
    state.orders.unshift(order);
    state.order = order;
    state.cart = {}; state.freeId = null;
    save();
    screen = 'tracking';
    render();
    startTimer();
  }
  function startTimer() {
    clearInterval(timer);
    const started = Date.now();
    timer = setInterval(function () {
      const o = state.order;
      if (!o) { clearInterval(timer); return; }
      const el = Math.floor((Date.now() - started) / 1000);
      const stage = el < 10 ? 0 : el < 24 ? 1 : 2;
      if (stage !== o.stage) {
        o.stage = stage;
        const rec = state.orders.find((x) => x.id === o.id);
        if (rec) rec.stage = stage;
        save();
        if (screen === 'tracking') render();
        if (stage === 2) clearInterval(timer);
      }
    }, 1000);
  }
  function reorder(id) {
    const o = state.orders.find((x) => x.id === id);
    if (!o) return;
    state.cart = {};
    state.freeId = null;
    MENU.forEach(function (m) {
      if (o.items.indexOf(nm(m)) >= 0 || o.items.some((x) => x.indexOf(nm(m)) === 0)) {
        state.cart[lineKey(m.id, [])] = { id: m.id, addons: [], qty: 1 };
      }
    });
    save();
    screen = 'cart'; render();
    toast(t('reorder'));
  }

  /* ---------- render ---------- */
  function view() {
    switch (screen) {
      case 'menu': return vMenu();
      case 'cart': return vCart();
      case 'pay': return vPay();
      case 'tracking': return vTrack();
      case 'orders': return vOrders();
      case 'favs': return vFavs();
      case 'profile': return vProfile();
      case 'about': return vAbout();
      default: return vHome();
    }
  }
  function render() {
    if (state.freeId) {
      const o = offerState();
      if (!o.unlocked || !o.freeItem) { state.freeId = null; save(); }
    }
    const active = document.activeElement;
    const focusId = active && active.id;
    const selStart = active && active.selectionStart;
    const scroller = $('.screen');
    const sc = scroller ? scroller.scrollTop : 0;
    document.documentElement.setAttribute('data-theme', state.theme);
    $('#app').innerHTML = view();
    if (focusId) {
      const el = document.getElementById(focusId);
      if (el) { el.focus(); try { el.setSelectionRange(selStart, selStart); } catch (e) {} }
    }
    const ns = $('.screen');
    if (ns && sc) ns.scrollTop = sc;
  }

  function go(s) { screen = s; render(); window.scrollTo(0, 0); const el = $('.screen'); if (el) el.scrollTop = 0; }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    const el = e.target.closest('[data-act]');
    if (!el) return;
    const act = el.dataset.act;
    if (act === 'nav') { go(el.dataset.screen); return; }
    if (act === 'item') { openItem(el.dataset.id); return; }
    if (act === 'quickadd') { e.stopPropagation(); addToCart(el.dataset.id, [], 1); render(); return; }
    if (act === 'fav') {
      e.stopPropagation();
      const id = el.dataset.id, i = state.favs.indexOf(id);
      if (i >= 0) state.favs.splice(i, 1); else state.favs.push(id);
      save(); render(); return;
    }
    if (act === 'cat') { state.filter.cat = el.dataset.cat; save(); go('menu'); return; }
    if (act === 'veg') { const v = +el.dataset.v; state.filter.veg = state.filter.veg === v ? null : v; save(); render(); return; }
    if (act === 'price') { const v = +el.dataset.v; state.filter.max = state.filter.max === v ? null : v; save(); render(); return; }
    if (act === 'sort') {
      state.filter.sort = state.filter.sort === 'rating' ? 'low' : state.filter.sort === 'low' ? 'high' : 'rating';
      save(); render(); return;
    }
    if (act === 'clearq') { state.query = ''; save(); render(); return; }
    if (act === 'goMenu') { go('menu'); return; }
    if (act === 'goCart') { go('cart'); return; }
    if (act === 'closesheet') { closeSheet(); return; }
    if (act === 'addon') {
      const id = el.dataset.id, i = sheet.addons.indexOf(id);
      if (i >= 0) sheet.addons.splice(i, 1); else sheet.addons.push(id);
      drawSheet(); return;
    }
    if (act === 'sq') {
      sheet.qty = Math.max(1, sheet.qty + (+el.dataset.v));
      drawSheet(); return;
    }
    if (act === 'addcart') {
      addToCart(sheet.id, sheet.addons, sheet.qty);
      closeSheet(); render(); return;
    }
    if (act === 'inc') { bump(el.dataset.key, 1); return; }
    if (act === 'dec') { bump(el.dataset.key, -1); return; }
    if (act === 'rm') { removeLine(el.dataset.key); return; }
    if (act === 'clearcart') { state.cart = {}; state.freeId = null; save(); render(); return; }
    if (act === 'free') { openFree(); return; }
    if (act === 'pickfree') {
      const m = itemById(el.dataset.id);
      if (!offerState().unlocked) { toast(t('couponMin')); return; }
      state.freeId = (state.freeId === el.dataset.id) ? null : el.dataset.id;
      save(); closeSheet(); render();
      if (state.freeId) toast(t('freePizzaAdded'));
      return;
    }
    if (act === 'checkout') { go('pay'); return; }
    if (act === 'pay') { state.pay = el.dataset.v; save(); render(); return; }
    if (act === 'placeorder') { placeOrder(); return; }
    if (act === 'reorder') { reorder(el.dataset.id); return; }
    if (act === 'lang') { state.lang = el.dataset.v; save(); render(); return; }
    if (act === 'theme') { state.theme = state.theme === 'dark' ? 'light' : 'dark'; save(); render(); return; }
    if (act === 'rider') { toast(state.lang === 'hi' ? 'डेमो ऐप - कोई असली राइडर नहीं' : 'Demo app - there is no real rider'); return; }
  });

  document.addEventListener('input', function (e) {
    if (e.target && e.target.id === 'q') {
      state.query = e.target.value;
      const list = filtered();
      const box = document.getElementById('menulist');
      if (box) box.innerHTML = list.length ? '<div class="grid">' + list.map(itemRow).join('') + '</div>' :
        '<div class="empty">' + ico('search', 46) + '<h3>' + t('emptySearch') + '</h3><p>' + t('emptySearchSub') + '</p></div>';
    }
  });

  document.addEventListener('click', function (e) {
    if (e.target.id === 'backdrop') closeSheet();
  });

  /* ---------- boot ---------- */
  function boot() {
    const q = new URLSearchParams(location.search);
    if (q.get('lang')) state.lang = q.get('lang');
    if (q.get('theme')) state.theme = q.get('theme');
    const shot = q.get('shot');
    if (shot === 'cart' || shot === 'cartfree' || shot === 'pay' || shot === 'track') {
      state.cart = {};
      state.cart[lineKey('p3', [])] = { id: 'p3', addons: [], qty: 1 };
      state.cart[lineKey('p2', [])] = { id: 'p2', addons: [], qty: 1 };
      if (shot === 'cartfree' || shot === 'pay' || shot === 'track') {
        state.cart[lineKey('p7', [])] = { id: 'p7', addons: [], qty: 1 };
        state.freeId = 'p1';
      }
      state.favs = ['b4', 'p7', 'x1'];
    }
    if (shot === 'item') { screen = 'home'; render(); openItem('b6'); return; }
    if (shot === 'menu') screen = 'menu';
    if (shot === 'cart') screen = 'cart';
    if (shot === 'cartfree') screen = 'cart';
    if (shot === 'pay') screen = 'pay';
    if (shot === 'track') {
      state.orders = [{ id: 'BPL480112', when: '13 Dec, 06:32 PM', items: ['Paneer Tikka Pizza', 'Pepperoni Pizza', 'Margherita Pizza (FREE)'], count: 3, total: 908, stage: 1, saved: 149 }];
      state.order = state.orders[0];
      screen = 'tracking';
      render();
      startTimer();
      return;
    }
    if (shot === 'profile') screen = 'profile';
    if (shot === 'orders') {
      state.orders = [
        { id: 'BPL480112', when: '13 Dec, 06:32 PM', items: ['Paneer Tikka Pizza', 'Pepperoni Pizza', 'Margherita Pizza (FREE)'], count: 3, total: 908, stage: 2, saved: 149 },
        { id: 'BPL476003', when: '11 Dec, 08:05 PM', items: ['Double Patty Monster', 'Cheese Loaded Fries', 'Oreo Shake'], count: 3, total: 626, stage: 2, saved: 0 }
      ];
      screen = 'orders';
    }
    render();
  }
  window.addEventListener('error', function (ev) {
    const el = document.getElementById('app');
    if (el && !el.innerHTML.trim()) el.innerHTML = '<pre style="padding:20px;font-size:11px;white-space:pre-wrap">' + (ev.message || 'error') + '</pre>';
  });
  boot();
})();
