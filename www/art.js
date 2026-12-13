/* Burger Pizza Lover - vector food art. Every dish draws as inline SVG so the app stays offline. */
(function () {
  let seq = 0;
  const uid = () => (++seq).toString(36);
  const wrap = (inner, label) => '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + (label || 'food') + '">' + inner + '</svg>';
  const shadow = (cx, cy, rx, ry, op) => '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="#3A1C0C" opacity="' + (op || 0.14) + '"/>';
  const backdrop = (id) =>
    '<radialGradient id="g' + id + '" cx="50%" cy="40%" r="62%"><stop offset="0" stop-color="#FFF4E4"/><stop offset="1" stop-color="#FFE3C8" stop-opacity="0"/></radialGradient>' +
    '<circle cx="100" cy="92" r="86" fill="url(#g' + id + ')"/>';

  /* ================= BURGER ================= */
  function burger(o) {
    o = o || {};
    const id = uid();
    const veg = !!o.veg;
    const dbl = !!o.double;
    const crisp = !!o.crispy;
    const pA = o.pattyA || (veg ? '#4E8F3E' : '#8A4A25');
    const pB = o.pattyB || (veg ? '#2F6127' : '#4E2410');
    let s = '<defs>' + backdrop(id) +
      '<linearGradient id="bt' + id + '" x1=".2" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#FFD08A"/><stop offset=".5" stop-color="#F0AE5C"/><stop offset="1" stop-color="#CE8134"/></linearGradient>' +
      '<linearGradient id="bb' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E5A253"/><stop offset="1" stop-color="#B96C24"/></linearGradient>' +
      '<linearGradient id="mt' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + pA + '"/><stop offset="1" stop-color="' + pB + '"/></linearGradient>' +
      '<linearGradient id="ch' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE486"/><stop offset="1" stop-color="#F2A616"/></linearGradient>' +
      '<linearGradient id="lt' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#86CB4F"/><stop offset="1" stop-color="#3D8A28"/></linearGradient>' +
      '</defs>';
    s += shadow(100, 178, 64, 9, 0.16);

    // bottom bun
    s += '<path d="M40 148 h120 a9 9 0 0 1 9 9 v3 a13 13 0 0 1 -13 13 H44 a13 13 0 0 1 -13 -13 v-3 a9 9 0 0 1 9 -9 z" fill="url(#bb' + id + ')"/>';
    s += '<path d="M42 158 h116" stroke="#9C5A1D" stroke-width="2" opacity=".28"/>';
    s += '<path d="M32 150 q9 -14 21 -5 q9 -14 21 -4 q9 -14 21 -4 q9 -14 21 -4 q9 -14 21 -3 q8 -9 17 0 q5 10 -5 13 q-13 5 -27 2 q-13 5 -27 1 q-13 5 -27 1 q-12 3 -21 -1 q-8 -3 -5 -10 z" fill="url(#lt' + id + ')"/>';
    s += '<circle cx="60" cy="144" r="8.5" fill="#E03A26"/><circle cx="60" cy="144" r="3.6" fill="#F5795F" opacity=".85"/>';
    s += '<circle cx="140" cy="144" r="8.5" fill="#E03A26"/><circle cx="140" cy="144" r="3.6" fill="#F5795F" opacity=".85"/>';

    const patty = (y) => {
      let p = '<rect x="34" y="' + y + '" width="132" height="26" rx="12" fill="url(#mt' + id + ')"/>';
      p += '<path d="M48 ' + (y + 8) + ' h104" stroke="' + pB + '" stroke-width="3" opacity=".4" stroke-linecap="round"/>';
      p += '<path d="M56 ' + (y + 17) + ' h88" stroke="' + pB + '" stroke-width="2.2" opacity=".3" stroke-linecap="round"/>';
      if (crisp) for (let i = 0; i < 8; i++) p += '<circle cx="' + (46 + i * 15) + '" cy="' + (y + 5 + (i % 3) * 7) + '" r="2.4" fill="#D99A56" opacity=".75"/>';
      return p;
    };
    const cheese = (y) => '<path d="M34 ' + y + ' h132 v8 q-9 7 -18 2 q-9 10 -19 2 q-10 10 -20 2 q-9 9 -19 1 q-9 7 -18 0 q-8 6 -16 -1 z" fill="url(#ch' + id + ')"/>';

    let topBase;
    if (dbl) {
      s += patty(108); s += cheese(100); s += patty(80); s += cheese(72); topBase = 68;
    } else {
      s += patty(108); s += cheese(100); topBase = 96;
    }
    const h = 46;
    s += '<path d="M38 ' + topBase + ' q0 -' + h + ' 62 -' + h + ' q62 0 62 ' + h + ' q0 8 -9 8 H47 q-9 0 -9 -8 z" fill="url(#bt' + id + ')"/>';
    s += '<path d="M54 ' + (topBase - h + 16) + ' q13 -13 32 -13" stroke="#FFE0AE" stroke-width="5" fill="none" stroke-linecap="round" opacity=".65"/>';
    const sy = topBase - h + 9;
    [[70, 18], [90, 8], [110, 13], [128, 24], [80, 31], [102, 26], [120, 36], [60, 30]].forEach(function (p) {
      s += '<ellipse cx="' + p[0] + '" cy="' + (sy + p[1]) + '" rx="3.4" ry="2" fill="#FFF6E0" opacity=".95" transform="rotate(' + ((p[0] % 26) - 13) + ' ' + p[0] + ' ' + (sy + p[1]) + ')"/>';
    });
    return wrap(s, o.name || 'burger');
  }

  /* ================= PIZZA ================= */
  function pizza(o) {
    o = o || {};
    const id = uid();
    const tops = o.tops || ['tomato'];
    let s = '<defs>' + backdrop(id) +
      '<radialGradient id="cz' + id + '" cx="46%" cy="38%" r="70%"><stop offset="0" stop-color="#FFEDB4"/><stop offset=".65" stop-color="#F8CD68"/><stop offset="1" stop-color="#E9A93C"/></radialGradient>' +
      '<linearGradient id="cr' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EFBB72"/><stop offset="1" stop-color="#C07C2C"/></linearGradient>' +
      '<linearGradient id="sc' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#DE4A2E"/><stop offset="1" stop-color="#AE2A18"/></linearGradient>' +
      '</defs>';
    s += shadow(100, 178, 68, 9, 0.16);
    // crust ring with bumps
    let crust = 'M100 20 ';
    for (let i = 0; i < 12; i++) {
      const a0 = (i / 12) * Math.PI * 2, a1 = ((i + 1) / 12) * Math.PI * 2, am = (a0 + a1) / 2;
      const r = 78 + (i % 2 ? 3.5 : 0);
      crust += 'A78 78 0 0 1 ' + (100 + Math.cos(a1) * 78) + ' ' + (98 + Math.sin(a1) * 78) + ' ';
    }
    s += '<circle cx="100" cy="98" r="78" fill="url(#cr' + id + ')"/>';
    s += '<circle cx="100" cy="98" r="68" fill="url(#sc' + id + ')"/>';
    s += '<circle cx="100" cy="97" r="64" fill="url(#cz' + id + ')"/>';
    // melted cheese blotches
    [[84, 74, 17], [118, 82, 14], [92, 116, 15], [122, 118, 12], [66, 100, 12], [136, 100, 11]].forEach(function (b) {
      s += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '" fill="#FFDF8C" opacity=".5"/>';
      s += '<circle cx="' + (b[0] - 3) + '" cy="' + (b[1] - 3) + '" r="' + (b[2] * 0.42) + '" fill="#FFF0C0" opacity=".5"/>';
    });
    const put = function (x, y, kind, sc) {
      sc = sc || 1;
      if (kind === 'pepperoni') {
        return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')"><circle r="10" fill="#B92E1B"/><circle r="8.4" fill="#D4482C"/><circle cx="-2.6" cy="-2.4" r="2.4" fill="#F0795C" opacity=".85"/><circle cx="3" cy="2" r="1.4" fill="#8E1F10" opacity=".6"/></g>';
      }
      if (kind === 'chicken') {
        return '<g transform="translate(' + x + ' ' + y + ') rotate(' + ((x * 7) % 40 - 20) + ')"><rect x="-9" y="-5.5" width="18" height="11" rx="4.5" fill="#D98B45" stroke="#A85F24" stroke-width="1.1"/><rect x="-4" y="-2" width="8" height="4" rx="2" fill="#F0B87C"/></g>';
      }
      if (kind === 'paneer') {
        return '<g transform="translate(' + x + ' ' + y + ')"><rect x="-6.5" y="-6.5" width="13" height="13" rx="3" fill="#FFF7E6" stroke="#E2C79C" stroke-width="1.2"/><rect x="-3" y="-3" width="4" height="4" rx="1" fill="#F3E2C2"/></g>';
      }
      if (kind === 'capsicum') {
        return '<path d="M' + (x - 9) + ' ' + y + ' q9 -8 18 0" stroke="#2E8A3A" stroke-width="4.6" fill="none" stroke-linecap="round"/><path d="M' + (x - 6) + ' ' + (y + 5) + ' q6 -5 12 0" stroke="#3AA047" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
      }
      if (kind === 'corn') {
        return '<g><circle cx="' + x + '" cy="' + y + '" r="4.2" fill="#FFC933"/><circle cx="' + (x - 1) + '" cy="' + (y - 1) + '" r="1.5" fill="#FFE9A8"/></g>';
      }
      if (kind === 'onion') {
        return '<path d="M' + (x - 8) + ' ' + y + ' q8 -9 16 0" stroke="#C6A2D6" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M' + (x - 5) + ' ' + (y + 6) + ' q5 -6 10 0" stroke="#D8BCE4" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
      }
      if (kind === 'olive') {
        return '<g><circle cx="' + x + '" cy="' + y + '" r="5.2" fill="#3B2A20"/><circle cx="' + x + '" cy="' + y + '" r="2.1" fill="#7A5B48"/></g>';
      }
      if (kind === 'mushroom') {
        return '<g><path d="M' + (x - 8.5) + ' ' + (y + 3) + ' q0 -9.5 8.5 -9.5 q8.5 0 8.5 9.5 z" fill="#E6D5BF"/><rect x="' + (x - 2.6) + '" y="' + (y + 1) + '" width="5.2" height="6" rx="2" fill="#C9B49A"/></g>';
      }
      if (kind === 'tomato') {
        return '<g><circle cx="' + x + '" cy="' + y + '" r="6.4" fill="#E03A26"/><circle cx="' + x + '" cy="' + y + '" r="2.6" fill="#F58C74" opacity=".85"/></g>';
      }
      return '';
    };
    const layout = [[100, 70], [70, 86], [130, 90], [86, 112], [122, 118], [100, 132], [62, 108], [140, 108], [78, 62], [124, 64], [100, 96]];
    layout.forEach(function (p, i) {
      s += put(p[0], p[1], tops[i % tops.length], i % 3 === 0 ? 1.05 : 0.95);
    });
    // basil + oregano flecks
    [[88, 86], [116, 100], [72, 124], [132, 76]].forEach(function (p, i) {
      s += '<path d="M' + p[0] + ' ' + p[1] + ' q7 -7 14 0 q-7 7 -14 0" fill="#3E8E3A" opacity=".9" transform="rotate(' + (i * 47) + ' ' + p[0] + ' ' + p[1] + ')"/>';
    });
    // cut lines
    s += '<g stroke="#C4802F" stroke-width="2" opacity=".28"><line x1="100" y1="34" x2="100" y2="162"/><line x1="36" y1="98" x2="164" y2="98"/></g>';
    s += '<path d="M46 70 a78 78 0 0 1 26 -30" stroke="#FFD79A" stroke-width="5" fill="none" stroke-linecap="round" opacity=".5"/>';
    return wrap(s, o.name || 'pizza');
  }

  /* ================= FRIES ================= */
  function fries(o) {
    o = o || {};
    const id = uid();
    const peri = !!o.peri;
    let s = '<defs>' + backdrop(id) +
      '<linearGradient id="ct' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4543E"/><stop offset="1" stop-color="#B02016"/></linearGradient>' +
      '<linearGradient id="fr' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE49B"/><stop offset="1" stop-color="#EFAC33"/></linearGradient>' +
      '</defs>';
    s += shadow(100, 176, 56, 9, 0.16);
    const sticks = [[64, 58, -8], [78, 46, -3], [92, 54, 4], [106, 44, 7], [120, 52, -4], [134, 62, 8], [70, 74, 2], [100, 70, -6], [126, 78, 3]];
    sticks.forEach(function (t) {
      s += '<rect x="' + t[0] + '" y="' + t[1] + '" width="12" height="66" rx="5" fill="url(#fr' + id + ')" transform="rotate(' + t[2] + ' ' + (t[0] + 6) + ' ' + (t[1] + 33) + ')"/>';
      s += '<rect x="' + (t[0] + 3) + '" y="' + (t[1] + 8) + '" width="3" height="42" rx="1.5" fill="#FFF0C4" opacity=".55" transform="rotate(' + t[2] + ' ' + (t[0] + 6) + ' ' + (t[1] + 33) + ')"/>';
    });
    if (peri) {
      for (let i = 0; i < 16; i++) s += '<circle cx="' + (62 + (i * 41) % 70) + '" cy="' + (54 + (i * 27) % 54) + '" r="1.9" fill="#C03A1C" opacity=".65"/>';
    }
    s += '<path d="M54 100 h92 l-11 62 a9 9 0 0 1 -9 7 H74 a9 9 0 0 1 -9 -7 z" fill="url(#ct' + id + ')"/>';
    s += '<path d="M54 100 h92 l-2 13 H56 z" fill="#FF7A62" opacity=".45"/>';
    s += '<circle cx="100" cy="138" r="15" fill="#FFF8EE"/><text x="100" y="143" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="12" font-weight="bold" fill="#C22A1C">BPL</text>';
    s += '<path d="M62 120 h76" stroke="#8E160F" stroke-width="2" opacity=".25"/>';
    return wrap(s, o.name || 'fries');
  }

  function wedges(o) {
    const id = uid();
    let s = '<defs>' + backdrop(id) +
      '<linearGradient id="wd' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F8CE84"/><stop offset="1" stop-color="#C9832A"/></linearGradient></defs>';
    s += shadow(100, 174, 60, 9, 0.16);
    [[58, 66, 14], [86, 54, -8], [114, 62, 10], [138, 76, -12], [74, 92, 6], [106, 88, -4], [130, 100, 8]].forEach(function (t) {
      s += '<path d="M' + t[0] + ' ' + t[1] + ' q14 -9 27 0 l-6 60 q-8 6 -15 0 z" fill="url(#wd' + id + ')" transform="rotate(' + t[2] + ' ' + (t[0] + 13) + ' ' + (t[1] + 30) + ')"/>';
      s += '<path d="M' + (t[0] + 7) + ' ' + (t[1] + 14) + ' q8 -4 14 0" stroke="#FFF2CF" stroke-width="2.4" fill="none" opacity=".6"/>';
      s += '<circle cx="' + (t[0] + 12) + '" cy="' + (t[1] + 36) + '" r="1.6" fill="#8B5A1C" opacity=".5"/>';
    });
    return wrap(s, o.name || 'wedges');
  }

  function garlicBread(o) {
    o = o || {};
    const id = uid();
    const cheesy = !!o.cheesy;
    let s = '<defs>' + backdrop(id) +
      '<linearGradient id="br' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7D795"/><stop offset="1" stop-color="#CB9346"/></linearGradient></defs>';
    s += shadow(100, 170, 62, 9, 0.15);
    for (let i = 0; i < 3; i++) {
      const y = 60 + i * 36;
      s += '<rect x="38" y="' + y + '" width="124" height="27" rx="13" fill="url(#br' + id + ')" transform="rotate(' + (i - 1) * 4 + ' 100 ' + (y + 13) + ')"/>';
      s += '<path d="M52 ' + (y + 13) + ' h96" stroke="#B0762C" stroke-width="2" opacity=".35"/>';
      if (cheesy) s += '<path d="M46 ' + (y + 3) + ' q13 9 26 0 q13 9 26 0 q13 9 26 0 q13 9 26 0 v-4 q-13 7 -26 0 q-13 7 -26 0 q-13 7 -26 0 q-13 7 -26 0 z" fill="#FFD75E"/>';
      for (let k = 0; k < 5; k++) s += '<circle cx="' + (54 + k * 22) + '" cy="' + (y + 8) + '" r="1.8" fill="#4E8B3A" opacity=".85"/>';
    }
    return wrap(s, o.name || 'garlic bread');
  }

  function rings(o) {
    const id = uid();
    let s = '<defs>' + backdrop(id) +
      '<linearGradient id="rg' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F5C169"/><stop offset="1" stop-color="#C07F28"/></linearGradient></defs>';
    s += shadow(100, 170, 60, 9, 0.15);
    [[70, 88, 27], [124, 98, 25], [98, 130, 22], [140, 66, 18], [56, 62, 16]].forEach(function (p) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="none" stroke="url(#rg' + id + ')" stroke-width="' + (p[2] * 0.55) + '"/>';
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (p[2] * 0.76) + '" fill="none" stroke="#FFE6B4" stroke-width="2" opacity=".5"/>';
      s += '<circle cx="' + (p[0] - p[2] * 0.3) + '" cy="' + (p[1] - p[2] * 0.5) + '" r="2" fill="#8A5A18" opacity=".5"/>';
    });
    return wrap(s, o.name || 'onion rings');
  }

  function nuggets(o) {
    o = o || {};
    const id = uid();
    const chicken = !!o.chicken;
    let s = '<defs>' + backdrop(id) +
      '<linearGradient id="ng' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + (chicken ? '#F0BC6C' : '#F8D991') + '"/><stop offset="1" stop-color="' + (chicken ? '#C07C2C' : '#D2A038') + '"/></linearGradient></defs>';
    s += shadow(100, 170, 62, 9, 0.15);
    [[70, 74, 8], [104, 66, -6], [136, 84, 12], [66, 116, -10], [102, 112, 4], [134, 126, -8], [88, 148, 6], [122, 152, -4]].forEach(function (t) {
      s += '<path d="M' + (t[0] - 17) + ' ' + (t[1] + 4) + ' q5 -16 18 -14 q15 2 15 15 q0 13 -15 14 q-15 1 -18 -15 z" fill="url(#ng' + id + ')" transform="rotate(' + t[2] + ' ' + t[0] + ' ' + t[1] + ')"/>';
      s += '<circle cx="' + (t[0] - 6) + '" cy="' + (t[1] + 2) + '" r="1.6" fill="#8E5A1C" opacity=".45"/>';
      s += '<circle cx="' + (t[0] + 5) + '" cy="' + (t[1] + 10) + '" r="1.4" fill="#8E5A1C" opacity=".4"/>';
    });
    return wrap(s, o.name || 'nuggets');
  }

  function wings(o) {
    const id = uid();
    let s = '<defs>' + backdrop(id) +
      '<linearGradient id="wg' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#CE5A24"/><stop offset="1" stop-color="#8A2A0F"/></linearGradient></defs>';
    s += shadow(100, 170, 62, 9, 0.16);
    [[74, 86, -14], [118, 78, 12], [92, 124, 6], [136, 114, -10], [62, 128, 14]].forEach(function (t) {
      s += '<path d="M' + (t[0] - 21) + ' ' + (t[1] + 9) + ' q4 -21 23 -19 q19 2 21 17 q2 13 -15 15 q-21 3 -29 -13 z" fill="url(#wg' + id + ')" transform="rotate(' + t[2] + ' ' + t[0] + ' ' + t[1] + ')"/>';
      s += '<path d="M' + (t[0] - 8) + ' ' + (t[1] - 4) + ' q10 -6 18 2" stroke="#E8803F" stroke-width="3" fill="none" stroke-linecap="round" opacity=".75"/>';
      s += '<circle cx="' + (t[0] + 7) + '" cy="' + (t[1] + 9) + '" r="2.8" fill="#F4E4D2" opacity=".75"/>';
    });
    return wrap(s, o.name || 'wings');
  }

  function popcorn(o) {
    const id = uid();
    let s = '<defs>' + backdrop(id) +
      '<linearGradient id="pc' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F9D591"/><stop offset="1" stop-color="#CB8F38"/></linearGradient></defs>';
    s += shadow(100, 172, 58, 9, 0.15);
    for (let i = 0; i < 12; i++) {
      const x = 56 + (i * 31) % 92, y = 56 + (i * 37) % 54;
      s += '<circle cx="' + x + '" cy="' + y + '" r="' + (7 + (i % 3) * 2) + '" fill="url(#pc' + id + ')" stroke="#B37A2B" stroke-width="1"/>';
      s += '<circle cx="' + (x - 2) + '" cy="' + (y - 2) + '" r="2" fill="#FFF2D2" opacity=".85"/>';
    }
    s += '<path d="M58 112 h84 l-10 52 a8 8 0 0 1 -8 6 H76 a8 8 0 0 1 -8 -6 z" fill="#C23A2A"/>';
    s += '<path d="M58 112 h84 l-3 14 H61 z" fill="#E85B45" opacity=".55"/>';
    return wrap(s, o.name || 'popcorn');
  }

  function nachos(o) {
    const id = uid();
    let s = '<defs>' + backdrop(id) +
      '<linearGradient id="nc' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FCDD87"/><stop offset="1" stop-color="#D49B2B"/></linearGradient></defs>';
    s += shadow(100, 170, 62, 9, 0.15);
    for (let i = 0; i < 9; i++) {
      const x = 54 + (i * 43) % 86, y = 56 + (i * 31) % 70, a = (i * 37) % 80 - 40;
      s += '<path d="M' + x + ' ' + y + ' l25 6 l-17 23 z" fill="url(#nc' + id + ')" stroke="#B8811F" stroke-width="1.1" transform="rotate(' + a + ' ' + x + ' ' + y + ')"/>';
    }
    s += '<path d="M78 118 q10 9 21 0 q10 9 22 0 q10 9 20 0" stroke="#D93B2B" stroke-width="7" fill="none" stroke-linecap="round" opacity=".85"/>';
    s += '<circle cx="96" cy="108" r="5" fill="#7CB342"/><circle cx="122" cy="110" r="4" fill="#7CB342"/>';
    return wrap(s, o.name || 'nachos');
  }

  /* ================= DRINKS ================= */
  function cup(o) {
    o = o || {};
    const id = uid();
    const c1 = o.c1 || '#8B1A12', c2 = o.c2 || '#3E0704';
    let s = '<defs>' + backdrop(id) +
      '<linearGradient id="lq' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient>' +
      '<linearGradient id="shn' + id + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".3" stop-color="#fff" stop-opacity=".05"/><stop offset=".75" stop-color="#fff" stop-opacity=".02"/><stop offset="1" stop-color="#fff" stop-opacity=".22"/></linearGradient></defs>';
    s += shadow(100, 176, 46, 8, 0.16);
    s += '<path d="M63 64 h74 l-9 102 a10 10 0 0 1 -10 9 H82 a10 10 0 0 1 -10 -9 z" fill="url(#lq' + id + ')"/>';
    // ice cubes
    s += '<rect x="76" y="74" width="20" height="17" rx="5" fill="#fff" opacity=".18" transform="rotate(-8 86 82)"/>';
    s += '<rect x="106" y="88" width="18" height="15" rx="5" fill="#fff" opacity=".14" transform="rotate(12 115 95)"/>';
    s += '<path d="M63 64 h74 l-9 102 a10 10 0 0 1 -10 9 H82 a10 10 0 0 1 -10 -9 z" fill="url(#shn' + id + ')"/>';
    s += '<rect x="57" y="48" width="86" height="19" rx="8" fill="#F4F4F4"/><rect x="57" y="48" width="86" height="6" rx="3" fill="#FFFFFF"/>';
    s += '<rect x="95" y="16" width="10" height="44" rx="5" fill="#E8422F" transform="rotate(10 100 38)"/>';
    s += '<path d="M64 68 q18 8 36 0 q18 8 36 0" stroke="#fff" stroke-width="2" opacity=".12" fill="none"/>';
    s += '<circle cx="84" cy="120" r="2.4" fill="#fff" opacity=".3"/><circle cx="112" cy="138" r="2" fill="#fff" opacity=".25"/><circle cx="94" cy="154" r="2.2" fill="#fff" opacity=".22"/>';
    return wrap(s, o.name || 'drink');
  }

  function shake(o) {
    o = o || {};
    const id = uid();
    const c1 = o.c1 || '#C98A55', c2 = o.c2 || '#8A5327';
    const cream = o.cream || '#FFFCF5';
    let s = '<defs>' + backdrop(id) +
      '<linearGradient id="sk' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient>' +
      '<linearGradient id="gl2' + id + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".4" stop-color="#fff" stop-opacity=".04"/><stop offset="1" stop-color="#fff" stop-opacity=".18"/></linearGradient></defs>';
    s += shadow(100, 178, 42, 8, 0.16);
    // glass
    s += '<path d="M68 72 h64 l-7 90 a10 10 0 0 1 -10 9 H85 a10 10 0 0 1 -10 -9 z" fill="url(#sk' + id + ')"/>';
    s += '<path d="M72 96 q28 11 56 0" stroke="#fff" stroke-width="3" opacity=".18" fill="none"/>';
    s += '<path d="M68 72 h64 l-7 90 a10 10 0 0 1 -10 9 H85 a10 10 0 0 1 -10 -9 z" fill="url(#gl2' + id + ')" stroke="rgba(0,0,0,.06)" stroke-width="1.4"/>';
    // whipped cream: three lobes + peak
    s += '<path d="M70 70 q-6 -16 8 -18 q-4 -16 12 -16 q4 -14 18 -8 q14 -6 18 8 q14 2 10 16 q12 6 4 18 z" fill="' + cream + '"/>';
    s += '<path d="M84 44 q8 -10 18 -4" stroke="#fff" stroke-width="3" opacity=".8" fill="none" stroke-linecap="round"/>';
    // drizzle
    s += '<path d="M74 58 q10 9 20 1 q10 9 20 0 q8 7 14 0" stroke="#6B3E1E" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".55"/>';
    // cherry + straw
    s += '<circle cx="100" cy="34" r="7" fill="#D93B2B"/><circle cx="97" cy="31" r="2.4" fill="#FF8E80" opacity=".8"/>';
    s += '<path d="M100 27 q5 -9 12 -9" stroke="#3E7C36" stroke-width="3" fill="none" stroke-linecap="round"/>';
    s += '<rect x="106" y="8" width="9" height="42" rx="4.5" fill="#F2C14E" transform="rotate(14 110 29)"/>';
    // cookie crumbs for oreo style
    if (o.crumbs) {
      [[84, 110], [112, 124], [94, 140], [120, 152], [82, 156]].forEach(function (p) {
        s += '<rect x="' + p[0] + '" y="' + p[1] + '" width="5" height="4" rx="1.4" fill="#3A2B24" opacity=".8" transform="rotate(' + (p[0] % 40) + ' ' + p[0] + ' ' + p[1] + ')"/>';
      });
    }
    return wrap(s, o.name || 'shake');
  }

  function bottle(o) {
    const id = uid();
    let s = '<defs>' + backdrop(id) +
      '<linearGradient id="bt2' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E6F6FF"/><stop offset="1" stop-color="#9FD6F2"/></linearGradient></defs>';
    s += shadow(100, 176, 34, 7, 0.14);
    s += '<path d="M86 34 h28 v16 q14 10 14 28 v78 a10 10 0 0 1 -10 10 H82 a10 10 0 0 1 -10 -10 V78 q0 -18 14 -28 z" fill="url(#bt2' + id + ')"/>';
    s += '<rect x="84" y="26" width="32" height="12" rx="5" fill="#2C7FB8"/>';
    s += '<rect x="76" y="96" width="48" height="44" rx="6" fill="#FFFFFF" opacity=".85"/>';
    s += '<text x="100" y="118" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="bold" fill="#2C7FB8">BPL</text>';
    s += '<text x="100" y="130" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="8" fill="#4C93BE">500 ml</text>';
    return wrap(s, o.name || 'bottle');
  }

  function glass(o) {
    o = o || {};
    const id = uid();
    const c1 = o.c1 || '#FFE28A', c2 = o.c2 || '#F2B21B';
    let s = '<defs>' + backdrop(id) +
      '<linearGradient id="gl' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient></defs>';
    s += shadow(100, 176, 40, 8, 0.15);
    s += '<path d="M70 72 h60 l-8 92 a9 9 0 0 1 -9 8 H87 a9 9 0 0 1 -9 -8 z" fill="url(#gl' + id + ')"/>';
    s += '<rect x="66" y="60" width="68" height="14" rx="6" fill="#FFFFFF" opacity=".38"/>';
    s += '<rect x="76" y="86" width="17" height="14" rx="4" fill="#fff" opacity=".22" transform="rotate(-7 84 93)"/>';
    s += '<circle cx="86" cy="112" r="2.8" fill="#fff" opacity=".55"/><circle cx="108" cy="132" r="2.2" fill="#fff" opacity=".5"/><circle cx="96" cy="152" r="2.4" fill="#fff" opacity=".45"/>';
    s += '<path d="M98 50 q10 -14 24 -12" stroke="#5C8A3A" stroke-width="4" fill="none" stroke-linecap="round"/>';
    s += '<circle cx="122" cy="36" r="9" fill="#7CB342" opacity=".95"/><circle cx="119" cy="33" r="3" fill="#B6E07A" opacity=".8"/>';
    return wrap(s, o.name || 'drink');
  }

  /* ================= DESSERTS ================= */
  function donut(o) {
    const id = uid();
    let s = '<defs>' + backdrop(id) +
      '<linearGradient id="dn' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F5C68C"/><stop offset="1" stop-color="#D0934D"/></linearGradient>' +
      '<linearGradient id="gz' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7A3B22"/><stop offset="1" stop-color="#431B0C"/></linearGradient></defs>';
    s += shadow(100, 172, 56, 9, 0.16);
    s += '<circle cx="100" cy="98" r="58" fill="url(#dn' + id + ')"/>';
    s += '<circle cx="100" cy="96" r="56" fill="url(#gz' + id + ')"/>';
    s += '<circle cx="100" cy="98" r="20" fill="#FFF8F0"/>';
    s += '<path d="M58 118 q16 22 42 22 q26 0 42 -22 q-16 16 -42 16 q-26 0 -42 -16 z" fill="#3E1809" opacity=".5"/>';
    const spr = ['#FF6B6B', '#FFD93D', '#6BCB77', '#4D96FF', '#FF9F68', '#C780FA'];
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2, r = 28 + (i % 5) * 6;
      const x = 100 + Math.cos(a) * r, y = 96 + Math.sin(a) * r;
      s += '<rect x="' + (x - 3) + '" y="' + (y - 1.4) + '" width="6" height="2.8" rx="1.4" fill="' + spr[i % spr.length] + '" transform="rotate(' + (i * 47) + ' ' + x + ' ' + y + ')"/>';
    }
    s += '<path d="M66 74 q13 -13 28 -15" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".28"/>';
    return wrap(s, o.name || 'donut');
  }

  function cake(o) {
    o = o || {};
    const id = uid();
    const g1 = o.c1 || '#6B3A1E', g2 = o.c2 || '#33170A';
    const sponge = o.sponge || '#C58A48';
    let s = '<defs>' + backdrop(id) +
      '<linearGradient id="gn' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + g1 + '"/><stop offset="1" stop-color="' + g2 + '"/></linearGradient>' +
      '<linearGradient id="sp' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + sponge + '"/><stop offset="1" stop-color="#96602A"/></linearGradient></defs>';
    s += shadow(100, 166, 54, 8, 0.16);
    s += '<ellipse cx="100" cy="160" rx="60" ry="12" fill="#EFE0CE"/><ellipse cx="100" cy="157" rx="60" ry="11" fill="#FFFAF3"/>';
    // cake body
    s += '<rect x="56" y="78" width="88" height="76" rx="9" fill="url(#sp' + id + ')"/>';
    s += '<rect x="56" y="104" width="88" height="13" fill="#FBEEDA" opacity=".92"/>';
    s += '<rect x="56" y="130" width="88" height="11" fill="#FBEEDA" opacity=".85"/>';
    s += '<rect x="56" y="78" width="88" height="6" fill="#8A5522" opacity=".25"/>';
    // ganache top with drips
    s += '<path d="M56 84 v-8 a10 10 0 0 1 10 -10 h68 a10 10 0 0 1 10 10 v8 q-11 6 -22 0 q-11 7 -22 1 q-11 6 -22 0 q-11 6 -22 -1 z" fill="url(#gn' + id + ')"/>';
    s += '<rect x="62" y="80" width="12" height="14" rx="6" fill="url(#gn' + id + ')"/>';
    s += '<rect x="94" y="80" width="13" height="20" rx="6.5" fill="url(#gn' + id + ')"/>';
    s += '<rect x="128" y="80" width="11" height="12" rx="5.5" fill="url(#gn' + id + ')"/>';
    s += '<path d="M64 72 q10 -6 20 -6" stroke="#B98055" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".45"/>';
    // cherry
    s += '<circle cx="100" cy="58" r="9" fill="#D93B2B"/><circle cx="97" cy="55" r="2.8" fill="#FF9A8C" opacity=".85"/>';
    s += '<path d="M100 50 q6 -9 14 -8" stroke="#3E7C36" stroke-width="3" fill="none" stroke-linecap="round"/>';
    // crumbs on plate
    s += '<circle cx="66" cy="158" r="2.4" fill="#8A5A2C" opacity=".4"/><circle cx="136" cy="159" r="2" fill="#8A5A2C" opacity=".35"/>';
    return wrap(s, o.name || 'cake');
  }

  function brownie(o) {
    const id = uid();
    let s = '<defs>' + backdrop(id) +
      '<linearGradient id="bw' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6B3B23"/><stop offset="1" stop-color="#2E150B"/></linearGradient></defs>';
    s += shadow(100, 166, 58, 9, 0.18);
    s += '<path d="M52 76 L124 60 L152 120 L80 140 z" fill="url(#bw' + id + ')"/>';
    s += '<path d="M52 76 L124 60 L128 72 L56 88 z" fill="#83502F"/>';
    s += '<path d="M56 88 L128 72 L152 120 L80 140 z" fill="#3B1B0E" opacity=".42"/>';
    s += '<path d="M70 100 q14 8 26 -2 q10 8 22 -4" stroke="#96603B" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>';
    s += '<path d="M92 74 q10 14 4 26 q-8 10 -2 22" stroke="#D08F55" stroke-width="4.5" fill="none" stroke-linecap="round" opacity=".85"/>';
    s += '<circle cx="120" cy="64" r="5" fill="#FFF7EC" opacity=".9"/><circle cx="128" cy="70" r="3" fill="#FFF7EC" opacity=".65"/>';
    return wrap(s, o.name || 'brownie');
  }

  function cookie(o) {
    const id = uid();
    let s = '<defs>' + backdrop(id) +
      '<linearGradient id="ck2' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EABE75"/><stop offset="1" stop-color="#B27B34"/></linearGradient></defs>';
    s += shadow(100, 168, 56, 9, 0.16);
    s += '<circle cx="100" cy="98" r="54" fill="url(#ck2' + id + ')"/>';
    s += '<circle cx="100" cy="98" r="54" fill="none" stroke="#96631F" stroke-width="3" opacity=".45"/>';
    [[80, 80, 7], [116, 76, 6], [92, 112, 8], [124, 108, 5.5], [70, 110, 5], [108, 60, 4.5], [134, 92, 4]].forEach(function (c) {
      s += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="#3A1E12"/><circle cx="' + (c[0] - 1.5) + '" cy="' + (c[1] - 1.5) + '" r="' + (c[2] * 0.35) + '" fill="#6B4030" opacity=".65"/>';
    });
    s += '<path d="M70 70 q14 -12 30 -12" stroke="#FFE2B4" stroke-width="3.4" fill="none" opacity=".45" stroke-linecap="round"/>';
    return wrap(s, o.name || 'cookie');
  }

  function icecream(o) {
    o = o || {};
    const id = uid();
    const c = o.c1 || '#FFF3D6', c2 = o.c2 || '#F3D19A';
    let s = '<defs>' + backdrop(id) +
      '<linearGradient id="ic' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient>' +
      '<linearGradient id="cn' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EDBE73"/><stop offset="1" stop-color="#B07C34"/></linearGradient></defs>';
    s += shadow(100, 178, 40, 8, 0.16);
    s += '<path d="M70 104 L130 104 L100 180 z" fill="url(#cn' + id + ')"/>';
    s += '<path d="M78 116 L122 116 M86 138 L114 138 M92 158 L108 158" stroke="#96631F" stroke-width="2" opacity=".45"/>';
    s += '<circle cx="84" cy="90" r="24" fill="url(#ic' + id + ')"/>';
    s += '<circle cx="116" cy="90" r="24" fill="url(#ic' + id + ')"/>';
    s += '<circle cx="100" cy="66" r="25" fill="url(#ic' + id + ')"/>';
    s += '<path d="M80 60 q10 -14 26 -11" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".55"/>';
    s += '<circle cx="100" cy="40" r="7" fill="#D93B2B"/><path d="M100 34 q4 -8 11 -8" stroke="#3E7C36" stroke-width="3" fill="none" stroke-linecap="round"/>';
    return wrap(s, o.name || 'ice cream');
  }

  function jamun(o) {
    const id = uid();
    let s = '<defs>' + backdrop(id) +
      '<radialGradient id="jm' + id + '" cx="35%" cy="28%" r="78%"><stop offset="0" stop-color="#B06C33"/><stop offset="1" stop-color="#451D07"/></radialGradient></defs>';
    s += shadow(100, 168, 56, 9, 0.15);
    s += '<ellipse cx="100" cy="138" rx="58" ry="20" fill="#C99A4E"/><ellipse cx="100" cy="134" rx="48" ry="14" fill="#8B5A1C" opacity=".5"/>';
    s += '<circle cx="82" cy="104" r="27" fill="url(#jm' + id + ')"/>';
    s += '<circle cx="121" cy="108" r="25" fill="url(#jm' + id + ')"/>';
    s += '<circle cx="73" cy="94" r="7" fill="#fff" opacity=".22"/><circle cx="112" cy="98" r="6" fill="#fff" opacity=".18"/>';
    s += '<path d="M58 130 q42 15 84 0" stroke="#E8C06A" stroke-width="3" fill="none" opacity=".45"/>';
    return wrap(s, o.name || 'gulab jamun');
  }

  function kulfi(o) {
    const id = uid();
    let s = '<defs>' + backdrop(id) +
      '<linearGradient id="kf' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF8E8"/><stop offset="1" stop-color="#EBD3A4"/></linearGradient></defs>';
    s += shadow(100, 174, 34, 7, 0.15);
    s += '<path d="M78 38 q22 -8 44 0 l-6 110 q-16 8 -32 0 z" fill="url(#kf' + id + ')"/>';
    s += '<rect x="94" y="152" width="12" height="30" rx="6" fill="#D6A96B"/>';
    s += '<path d="M84 60 q16 6 32 0 M86 88 q14 6 28 0" stroke="#E0C48E" stroke-width="2" fill="none" opacity=".75"/>';
    s += '<circle cx="92" cy="50" r="3" fill="#8FB84A"/><circle cx="110" cy="46" r="2.4" fill="#8FB84A"/>';
    return wrap(s, o.name || 'kulfi');
  }

  function tiramisu(o) {
    const id = uid();
    let s = '<defs>' + backdrop(id) +
      '<linearGradient id="tr' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F8EAD6"/><stop offset="1" stop-color="#D6BA95"/></linearGradient></defs>';
    s += shadow(100, 172, 44, 8, 0.16);
    s += '<path d="M68 58 h64 l-6 106 a8 8 0 0 1 -8 7 H82 a8 8 0 0 1 -8 -7 z" fill="url(#tr' + id + ')"/>';
    s += '<path d="M70 90 h60 l-2 26 H72 z" fill="#6B4226"/>';
    s += '<path d="M70 126 h58 l-2 24 H72 z" fill="#6B4226"/>';
    s += '<path d="M68 58 h64 l-1 18 H69 z" fill="#42260F"/>';
    s += '<path d="M76 54 q8 -11 20 -7 q10 4 20 0 q8 -4 12 6" stroke="#FFF7EC" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/>';
    s += '<circle cx="100" cy="44" r="4.5" fill="#42260F"/>';
    return wrap(s, o.name || 'tiramisu');
  }

  function combo(o) {
    o = o || {};
    const id = uid();
    let s = '<defs>' + backdrop(id) + '</defs>';
    s += shadow(100, 178, 74, 9, 0.14);
    s += '<g transform="translate(0,18) scale(.66)">' + burger({ veg: o.veg }).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '') + '</g>';
    s += '<g transform="translate(78,86) scale(.46)">' + fries({}).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '') + '</g>';
    s += '<g transform="translate(112,40) scale(.4)">' + cup({}).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '') + '</g>';
    return wrap(s, o.name || 'combo');
  }

  const ART = { burger: burger, pizza: pizza, fries: fries, wedges: wedges, garlic: garlicBread, rings: rings, nuggets: nuggets, wings: wings, popcorn: popcorn, nachos: nachos, cup: cup, shake: shake, bottle: bottle, glass: glass, donut: donut, cake: cake, brownie: brownie, cookie: cookie, icecream: icecream, jamun: jamun, kulfi: kulfi, tiramisu: tiramisu, combo: combo };

  window.art = function (kind, opts) {
    const fn = ART[kind] || burger;
    try { return fn(opts || {}); } catch (e) { return burger(opts || {}); }
  };
})();
