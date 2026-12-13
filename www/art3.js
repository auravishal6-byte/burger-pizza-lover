/* Burger Pizza Lover - richer renderers, part 2: sides, drinks, desserts, combos. */
(function () {
  const R = window.__richArt;
  const wrap = R.wrap;
  const uid = R.uid;
  const stage = R.stage;
  const grain = R.grain;
  const gloss = R.gloss;
  const steam = R.steam;

  /* ---------------- FRIES ---------------- */
  function fries(o) {
    o = o || {};
    const id = uid();
    const peri = !!o.peri;
    let s = stage(id, true) + '<defs>' +
      '<linearGradient id="ct' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F86A50"/><stop offset=".5" stop-color="#E23A26"/><stop offset="1" stop-color="#9C1810"/></linearGradient>' +
      '<linearGradient id="fr' + id + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFEBB0"/><stop offset=".45" stop-color="#FBCB6F"/><stop offset="1" stop-color="#E29A28"/></linearGradient>' +
      '</defs>';
    s += '<ellipse cx="100" cy="158" rx="54" ry="11" fill="#6B3A14" opacity=".2" filter="url(#bl' + id + ')"/>';
    const sticks = [[62, 56, -9], [76, 44, -3], [90, 52, 5], [104, 42, 8], [118, 50, -5], [132, 60, 9], [68, 72, 3], [98, 68, -7], [124, 76, 4]];
    sticks.forEach(function (t) {
      s += '<rect x="' + t[0] + '" y="' + t[1] + '" width="12" height="68" rx="5" fill="url(#fr' + id + ')" transform="rotate(' + t[2] + ' ' + (t[0] + 6) + ' ' + (t[1] + 34) + ')"/>';
      s += '<rect x="' + (t[0] + 3) + '" y="' + (t[1] + 7) + '" width="3.4" height="46" rx="1.7" fill="#FFF7DA" opacity=".6" transform="rotate(' + t[2] + ' ' + (t[0] + 6) + ' ' + (t[1] + 34) + ')"/>';
    });
    if (peri) for (let i = 0; i < 18; i++) s += '<circle cx="' + (60 + (i * 41) % 72) + '" cy="' + (52 + (i * 27) % 56) + '" r="1.9" fill="#C03A1C" opacity=".6"/>';
    s += '<path d="M52 98 h96 l-11 64 a9 9 0 0 1 -9 7 H73 a9 9 0 0 1 -9 -7 z" fill="url(#ct' + id + ')"/>';
    s += '<path d="M52 98 h96 l-2.4 14 H54.4 z" fill="#FF8A72" opacity=".45"/>';
    s += '<path d="M58 112 q42 8 84 0" stroke="#FFFFFF" stroke-width="2" opacity=".16" fill="none"/>';
    s += '<circle cx="100" cy="136" r="15" fill="#FFF9F0"/><text x="100" y="141" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="12" font-weight="bold" fill="#C22A1C">BPL</text>';
    s += steam(id);
    s += grain(id, 0.06);
    return wrap(s, o.name || 'fries');
  }

  /* ---------------- SHAKE ---------------- */
  function shake(o) {
    o = o || {};
    const id = uid();
    const c1 = o.c1 || '#C98A55', c2 = o.c2 || '#8A5327';
    const cream = o.cream || '#FFFDF7';
    let s = stage(id, false) + '<defs>' +
      '<linearGradient id="sk' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c1 + '"/><stop offset=".65" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient>' +
      '<linearGradient id="gl2' + id + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".3" stop-color="#fff" stop-opacity=".06"/><stop offset=".72" stop-color="#fff" stop-opacity=".02"/><stop offset="1" stop-color="#fff" stop-opacity=".26"/></linearGradient>' +
      '<linearGradient id="cr' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="' + cream + '"/></linearGradient>' +
      '</defs>';
    s += '<ellipse cx="100" cy="176" rx="42" ry="8" fill="#6B3A14" opacity=".2" filter="url(#bl' + id + ')"/>';
    s += '<path d="M68 70 h64 l-7 92 a10 10 0 0 1 -10 9 H85 a10 10 0 0 1 -10 -9 z" fill="url(#sk' + id + ')"/>';
    s += '<path d="M72 96 q28 11 56 0" stroke="#fff" stroke-width="3" opacity=".2" fill="none"/>';
    s += '<path d="M68 70 h64 l-7 92 a10 10 0 0 1 -10 9 H85 a10 10 0 0 1 -10 -9 z" fill="url(#gl2' + id + ')" stroke="rgba(60,30,10,.12)" stroke-width="1.2"/>';
    s += '<path d="M70 68 q-6 -17 9 -19 q-4 -16 12 -16 q4 -15 19 -8 q14 -6 18 8 q14 2 10 17 q12 6 4 18 z" fill="url(#cr' + id + ')"/>';
    s += '<path d="M84 42 q9 -11 19 -4" stroke="#FFFFFF" stroke-width="3" opacity=".85" fill="none" stroke-linecap="round"/>';
    s += '<path d="M74 56 q10 9 20 1 q10 9 20 0 q8 7 14 0" stroke="#6B3E1E" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".5"/>';
    s += '<circle cx="100" cy="32" r="7.5" fill="#D93B2B"/><circle cx="97" cy="29" r="2.6" fill="#FF9E90" opacity=".85"/>';
    s += '<path d="M100 25 q5 -9 13 -9" stroke="#3E7C36" stroke-width="3" fill="none" stroke-linecap="round"/>';
    s += '<rect x="106" y="6" width="9" height="44" rx="4.5" fill="#F2C14E" transform="rotate(14 110 28)"/>';
    if (o.crumbs) [[84, 110], [112, 124], [94, 140], [120, 152], [82, 156]].forEach(function (p) {
      s += '<rect x="' + p[0] + '" y="' + p[1] + '" width="5" height="4" rx="1.4" fill="#3A2B24" opacity=".8" transform="rotate(' + (p[0] % 40) + ' ' + p[0] + ' ' + p[1] + ')"/>';
    });
    s += grain(id, 0.05);
    return wrap(s, o.name || 'shake');
  }

  /* ---------------- COLA CUP ---------------- */
  function cup(o) {
    o = o || {};
    const id = uid();
    const c1 = o.c1 || '#8B1A12', c2 = o.c2 || '#3E0704';
    let s = stage(id, false) + '<defs>' +
      '<linearGradient id="lq' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c1 + '"/><stop offset=".7" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient>' +
      '<linearGradient id="shn' + id + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".36"/><stop offset=".28" stop-color="#fff" stop-opacity=".05"/><stop offset=".74" stop-color="#fff" stop-opacity=".02"/><stop offset="1" stop-color="#fff" stop-opacity=".24"/></linearGradient>' +
      '<linearGradient id="lid' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#D9D9D9"/></linearGradient>' +
      '</defs>';
    s += '<ellipse cx="100" cy="176" rx="44" ry="8" fill="#6B3A14" opacity=".2" filter="url(#bl' + id + ')"/>';
    s += '<path d="M63 62 h74 l-9 104 a10 10 0 0 1 -10 9 H82 a10 10 0 0 1 -10 -9 z" fill="url(#lq' + id + ')"/>';
    s += '<rect x="76" y="72" width="20" height="17" rx="5" fill="#fff" opacity=".2" transform="rotate(-8 86 80)"/>';
    s += '<rect x="106" y="86" width="18" height="15" rx="5" fill="#fff" opacity=".15" transform="rotate(12 115 93)"/>';
    s += '<path d="M63 62 h74 l-9 104 a10 10 0 0 1 -10 9 H82 a10 10 0 0 1 -10 -9 z" fill="url(#shn' + id + ')" stroke="rgba(60,20,10,.14)" stroke-width="1.2"/>';
    s += '<rect x="56" y="46" width="88" height="20" rx="8" fill="url(#lid' + id + ')"/><rect x="56" y="46" width="88" height="6" rx="3" fill="#FFFFFF"/>';
    s += '<rect x="94" y="14" width="10" height="44" rx="5" fill="#E8422F" transform="rotate(10 99 36)"/>';
    s += '<circle cx="84" cy="118" r="2.4" fill="#fff" opacity=".3"/><circle cx="112" cy="136" r="2" fill="#fff" opacity=".25"/><circle cx="94" cy="152" r="2.2" fill="#fff" opacity=".22"/>';
    s += grain(id, 0.05);
    return wrap(s, o.name || 'drink');
  }

  /* ---------------- CAKE SLICE ---------------- */
  function cake(o) {
    o = o || {};
    const id = uid();
    const g1 = o.c1 || '#6B3A1E', g2 = o.c2 || '#33170A';
    const sponge = o.sponge || '#C58A48';
    let s = stage(id, true) + '<defs>' +
      '<linearGradient id="gn' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + g1 + '"/><stop offset="1" stop-color="' + g2 + '"/></linearGradient>' +
      '<linearGradient id="sp' + id + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E0A566"/><stop offset=".5" stop-color="' + sponge + '"/><stop offset="1" stop-color="#9A6329"/></linearGradient>' +
      '</defs>';
    s += '<ellipse cx="100" cy="152" rx="48" ry="10" fill="#6B3A14" opacity=".2" filter="url(#bl' + id + ')"/>';
    s += '<rect x="56" y="76" width="88" height="74" rx="9" fill="url(#sp' + id + ')"/>';
    s += '<rect x="56" y="102" width="88" height="13" fill="#FDF3E0" opacity=".95"/>';
    s += '<rect x="56" y="128" width="88" height="11" fill="#FDF3E0" opacity=".9"/>';
    s += '<rect x="56" y="76" width="88" height="6" fill="#8A5522" opacity=".22"/>';
    s += '<path d="M56 82 v-6 a10 10 0 0 1 10 -10 h68 a10 10 0 0 1 10 10 v6 q-11 6 -22 0 q-11 7 -22 1 q-11 6 -22 0 q-11 6 -22 -1 z" fill="url(#gn' + id + ')"/>';
    s += '<rect x="62" y="78" width="12" height="14" rx="6" fill="url(#gn' + id + ')"/>';
    s += '<rect x="94" y="78" width="13" height="20" rx="6.5" fill="url(#gn' + id + ')"/>';
    s += '<rect x="128" y="78" width="11" height="12" rx="5.5" fill="url(#gn' + id + ')"/>';
    s += gloss(id, 'M64 74 q12 -7 24 -6 q-14 3 -18 10 z', 0.6);
    s += '<circle cx="100" cy="56" r="9" fill="#D93B2B"/><circle cx="97" cy="53" r="2.8" fill="#FF9E90" opacity=".85"/>';
    s += '<path d="M100 48 q6 -9 14 -8" stroke="#3E7C36" stroke-width="3" fill="none" stroke-linecap="round"/>';
    s += grain(id, 0.06);
    return wrap(s, o.name || 'cake');
  }

  /* ---------------- DONUT ---------------- */
  function donut(o) {
    const id = uid();
    let s = stage(id, true) + '<defs>' +
      '<linearGradient id="dn' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F8CD96"/><stop offset="1" stop-color="#CE8F47"/></linearGradient>' +
      '<linearGradient id="gz' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8A4526"/><stop offset=".6" stop-color="#5C2711"/><stop offset="1" stop-color="#33130A"/></linearGradient>' +
      '</defs>';
    s += '<ellipse cx="100" cy="156" rx="52" ry="11" fill="#6B3A14" opacity=".2" filter="url(#bl' + id + ')"/>';
    s += '<circle cx="100" cy="96" r="56" fill="url(#dn' + id + ')"/>';
    s += '<circle cx="100" cy="94" r="54" fill="url(#gz' + id + ')"/>';
    s += '<circle cx="100" cy="96" r="19" fill="#FFF9F2"/>';
    s += '<path d="M60 116 q16 22 40 22 q24 0 40 -22 q-16 16 -40 16 q-24 0 -40 -16 z" fill="#2E1206" opacity=".55"/>';
    const spr = ['#FF6B6B', '#FFD93D', '#6BCB77', '#4D96FF', '#FF9F68', '#C780FA'];
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2, r = 27 + (i % 5) * 6;
      const x = 100 + Math.cos(a) * r, y = 94 + Math.sin(a) * r;
      s += '<rect x="' + (x - 3) + '" y="' + (y - 1.4) + '" width="6" height="2.8" rx="1.4" fill="' + spr[i % spr.length] + '" transform="rotate(' + (i * 47) + ' ' + x + ' ' + y + ')"/>';
    }
    s += gloss(id, 'M62 70 q16 -16 34 -18 q-22 6 -30 22 z', 0.5);
    s += grain(id, 0.06);
    return wrap(s, o.name || 'donut');
  }

  /* ---------------- COMBO ---------------- */
  function combo(o) {
    o = o || {};
    const id = uid();
    const inner = (svg) => svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
    let s = stage(id, true) + '<defs></defs>';
    s += '<g transform="translate(-2,10) scale(.64)">' + inner(burger({ veg: o.veg })) + '</g>';
    s += '<g transform="translate(80,84) scale(.44)">' + inner(fries({})) + '</g>';
    s += '<g transform="translate(114,34) scale(.38)">' + inner(cup({})) + '</g>';
    return wrap(s, o.name || 'combo');
  }

  const RICH = { burger: R.burger, pizza: R.pizza, fries: fries, shake: shake, cup: cup, cake: cake, donut: donut, combo: combo };
  const prev = window.art;
  window.art = function (kind, opts) {
    const fn = RICH[kind];
    try { return fn ? fn(opts || {}) : prev(kind, opts); } catch (e) { return prev(kind, opts); }
  };
})();
