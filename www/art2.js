/* Burger Pizza Lover - richer "photo-style" renderers.
   Layered gradients, soft shadows, specular highlights, texture and a plate so each
   dish reads like a food photo rather than a flat icon. Loaded after art.js and
   overrides the kinds it defines. */
(function () {
  let seq = 0;
  const uid = () => 'p' + (++seq).toString(36);
  const wrap = (inner, label) => '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + (label || 'dish') + '">' + inner + '</svg>';

  /* shared photographic set-up: warm backdrop, ceramic plate, grain, gloss */
  function stage(id, plate) {
    let s = '<defs>' +
      '<radialGradient id="bg' + id + '" cx="50%" cy="38%" r="72%"><stop offset="0" stop-color="#FFF9F0"/><stop offset=".62" stop-color="#FFEEDC"/><stop offset="1" stop-color="#F6DCC0"/></radialGradient>' +
      '<linearGradient id="pl' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".55" stop-color="#F7EFE6"/><stop offset="1" stop-color="#E3D3C2"/></linearGradient>' +
      '<linearGradient id="pr' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBF4EC"/><stop offset="1" stop-color="#D8C6B4"/></linearGradient>' +
      '<radialGradient id="gl' + id + '" cx="38%" cy="26%" r="46%"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".55"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>' +
      '<filter id="sh' + id + '" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter>' +
      '<filter id="bl' + id + '" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.4"/></filter>' +
      '<filter id="gr' + id + '"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="7"/><feColorMatrix type="saturate" values="0"/></filter>' +
      '</defs>';
    s += '<rect width="200" height="200" fill="url(#bg' + id + ')"/>';
    if (plate !== false) {
      s += '<ellipse cx="100" cy="166" rx="70" ry="17" fill="#8A5A38" opacity=".18" filter="url(#sh' + id + ')"/>';
      s += '<ellipse cx="100" cy="160" rx="72" ry="20" fill="url(#pr' + id + ')"/>';
      s += '<ellipse cx="100" cy="157" rx="66" ry="17" fill="url(#pl' + id + ')"/>';
      s += '<ellipse cx="100" cy="157" rx="52" ry="12" fill="#FFFFFF" opacity=".5"/>';
    }
    return s;
  }
  function grain(id, opacity) {
    return '<rect width="200" height="200" filter="url(#gr' + id + ')" opacity="' + (opacity || 0.07) + '" style="mix-blend-mode:multiply"/>';
  }
  function gloss(id, d, op) {
    return '<path d="' + d + '" fill="url(#gl' + id + ')" opacity="' + (op || 0.5) + '"/>';
  }
  function steam(id) {
    return '<g opacity=".3" filter="url(#bl' + id + ')" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round">' +
      '<path d="M82 52 q6 -12 -2 -22"/><path d="M100 46 q7 -14 -2 -26"/><path d="M118 52 q6 -12 -2 -22"/></g>';
  }

  /* ---------------- BURGER ---------------- */
  function burger(o) {
    o = o || {};
    const id = uid();
    const veg = !!o.veg, dbl = !!o.double, crisp = !!o.crispy;
    const pA = o.pattyA || (veg ? '#57973F' : '#8E4E27');
    const pB = o.pattyB || (veg ? '#2C5B22' : '#3F1B0B');
    let s = stage(id, true) + '<defs>' +
      '<linearGradient id="bun' + id + '" x1=".15" y1="0" x2=".85" y2="1"><stop offset="0" stop-color="#FFDCA0"/><stop offset=".32" stop-color="#F5B968"/><stop offset=".66" stop-color="#E29A45"/><stop offset="1" stop-color="#B96C26"/></linearGradient>' +
      '<linearGradient id="bunb' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F0B264"/><stop offset=".5" stop-color="#DC9748"/><stop offset="1" stop-color="#A65D1C"/></linearGradient>' +
      '<linearGradient id="meat' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + pA + '"/><stop offset=".55" stop-color="' + pA + '"/><stop offset="1" stop-color="' + pB + '"/></linearGradient>' +
      '<linearGradient id="chz' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFEFAE"/><stop offset=".45" stop-color="#FFCE58"/><stop offset="1" stop-color="#E79A12"/></linearGradient>' +
      '<linearGradient id="let' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A3D95F"/><stop offset=".6" stop-color="#5FA83A"/><stop offset="1" stop-color="#2F6C1F"/></linearGradient>' +
      '<linearGradient id="tom' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F2684C"/><stop offset="1" stop-color="#C42B17"/></linearGradient>' +
      '</defs>';
    s += '<ellipse cx="100" cy="150" rx="58" ry="12" fill="#5C2E12" opacity=".22" filter="url(#bl' + id + ')"/>';
    // bottom bun
    s += '<path d="M44 146 h112 a8 8 0 0 1 8 8 v2 a12 12 0 0 1 -12 12 H48 a12 12 0 0 1 -12 -12 v-2 a8 8 0 0 1 8 -8 z" fill="url(#bunb' + id + ')"/>';
    s += '<path d="M46 150 h108" stroke="#FFF0D0" stroke-width="2" opacity=".45"/>';
    s += '<path d="M48 160 q52 10 104 0" stroke="#8A4A14" stroke-width="2" opacity=".18" fill="none"/>';
    // lettuce
    s += '<path d="M34 146 q9 -15 21 -5 q9 -15 21 -4 q9 -15 21 -4 q9 -15 21 -4 q9 -15 21 -3 q8 -10 17 0 q5 10 -5 13 q-13 5 -27 2 q-13 5 -27 1 q-13 5 -27 1 q-12 3 -21 -1 q-8 -3 -5 -10 z" fill="url(#let' + id + ')"/>';
    s += '<path d="M40 140 q12 -8 24 -2 q12 -8 24 -2" stroke="#C6EE8E" stroke-width="2" fill="none" opacity=".55"/>';
    // tomato slices
    [[60, 142], [140, 142]].forEach(function (t) {
      s += '<ellipse cx="' + t[0] + '" cy="' + t[1] + '" rx="9" ry="7" fill="url(#tom' + id + ')"/>';
      s += '<ellipse cx="' + t[0] + '" cy="' + t[1] + '" rx="5.5" ry="4" fill="#F58C74" opacity=".55"/>';
      s += '<circle cx="' + (t[0] - 2) + '" cy="' + (t[1] - 1) + '" r="1.2" fill="#FFE2D4" opacity=".8"/>';
    });
    const patty = (y) => {
      let p = '<path d="M36 ' + y + ' q64 -6 128 0 v14 q0 11 -11 11 H47 q-11 0 -11 -11 z" fill="url(#meat' + id + ')"/>';
      p += '<path d="M44 ' + (y + 4) + ' q56 -5 112 0" stroke="' + pB + '" stroke-width="2.6" opacity=".35" fill="none"/>';
      if (crisp) {
        for (let i = 0; i < 12; i++) p += '<circle cx="' + (44 + i * 11) + '" cy="' + (y + 5 + (i % 4) * 5) + '" r="2.2" fill="#E3A45F" opacity=".75"/>';
      } else {
        for (let i = 0; i < 9; i++) p += '<ellipse cx="' + (48 + i * 13) + '" cy="' + (y + 8 + (i % 3) * 5) + '" rx="3" ry="1.6" fill="#2A1005" opacity=".28"/>';
      }
      p += '<path d="M40 ' + (y + 2) + ' q60 -4 120 0" stroke="#FFD9A8" stroke-width="1.6" opacity=".28" fill="none"/>';
      return p;
    };
    const cheese = (y) => '<path d="M34 ' + y + ' h132 v8 q-9 8 -18 2 q-9 10 -19 2 q-10 10 -20 2 q-9 9 -19 1 q-9 7 -18 0 q-8 6 -16 -1 z" fill="url(#chz' + id + ')"/>' +
      '<path d="M42 ' + (y + 2) + ' q26 4 54 1" stroke="#FFF6D0" stroke-width="2.4" opacity=".6" fill="none"/>';
    let topBase;
    if (dbl) {
      s += patty(104); s += cheese(96); s += patty(76); s += cheese(68); topBase = 64;
    } else {
      s += patty(104); s += cheese(96); topBase = 92;
    }
    const h = 48;
    s += '<path d="M38 ' + topBase + ' q0 -' + h + ' 62 -' + h + ' q62 0 62 ' + h + ' q0 8 -9 8 H47 q-9 0 -9 -8 z" fill="url(#bun' + id + ')"/>';
    s += gloss(id, 'M50 ' + (topBase - 12) + ' q14 -' + (h - 10) + ' 50 -' + (h - 6) + ' q-30 4 -42 ' + (h - 8) + ' z', 0.55);
    s += '<path d="M52 ' + (topBase - h + 18) + ' q14 -14 34 -14" stroke="#FFF3D6" stroke-width="4" fill="none" stroke-linecap="round" opacity=".55"/>';
    const sy = topBase - h + 8;
    [[70, 16], [90, 7], [110, 12], [128, 22], [80, 29], [102, 24], [120, 34], [60, 28], [96, 40]].forEach(function (p, i) {
      s += '<ellipse cx="' + p[0] + '" cy="' + (sy + p[1]) + '" rx="3.6" ry="2.1" fill="#FFF8E6" transform="rotate(' + ((p[0] % 26) - 13) + ' ' + p[0] + ' ' + (sy + p[1]) + ')"/>';
      s += '<ellipse cx="' + (p[0] + 1) + '" cy="' + (sy + p[1] + 1.4) + '" rx="2.6" ry="1" fill="#C98B45" opacity=".35"/>';
    });
    s += steam(id);
    s += grain(id, 0.06);
    return wrap(s, o.name || 'burger');
  }

  /* ---------------- PIZZA ---------------- */
  function pizza(o) {
    o = o || {};
    const id = uid();
    const tops = o.tops || ['tomato'];
    let s = stage(id, true) + '<defs>' +
      '<radialGradient id="cz' + id + '" cx="42%" cy="34%" r="72%"><stop offset="0" stop-color="#FFF0BC"/><stop offset=".55" stop-color="#FAD274"/><stop offset="1" stop-color="#DFA03A"/></radialGradient>' +
      '<linearGradient id="cr' + id + '" x1=".2" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#F6C67F"/><stop offset=".5" stop-color="#DCA255"/><stop offset="1" stop-color="#AE6C22"/></linearGradient>' +
      '<linearGradient id="sc' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E85535"/><stop offset="1" stop-color="#A72713"/></linearGradient>' +
      '<radialGradient id="sheen' + id + '" cx="36%" cy="28%" r="60%"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".42"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>' +
      '</defs>';
    s += '<ellipse cx="100" cy="158" rx="66" ry="13" fill="#6B3A14" opacity=".22" filter="url(#bl' + id + ')"/>';
    s += '<circle cx="100" cy="98" r="78" fill="url(#cr' + id + ')"/>';
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      s += '<circle cx="' + (100 + Math.cos(a) * 74) + '" cy="' + (98 + Math.sin(a) * 74) + '" r="' + (3 + (i % 3)) + '" fill="#C98840" opacity=".35"/>';
    }
    s += '<circle cx="100" cy="98" r="68" fill="url(#sc' + id + ')"/>';
    s += '<circle cx="100" cy="97" r="64" fill="url(#cz' + id + ')"/>';
    [[84, 72, 18], [120, 80, 15], [92, 118, 16], [124, 120, 13], [64, 100, 12], [138, 100, 12], [100, 96, 14]].forEach(function (b) {
      s += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '" fill="#FFE49A" opacity=".55"/>';
      s += '<circle cx="' + (b[0] - 3) + '" cy="' + (b[1] - 4) + '" r="' + (b[2] * 0.45) + '" fill="#FFF6D2" opacity=".55"/>';
    });
    const put = function (x, y, kind, sc) {
      sc = sc || 1;
      if (kind === 'pepperoni') {
        return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
          '<circle r="10.5" fill="#9E2413"/><circle r="9" fill="#CE4529"/><circle cx="-2.8" cy="-2.6" r="2.6" fill="#F58A6B" opacity=".85"/>' +
          '<circle cx="3" cy="2" r="1.5" fill="#7C1A0B" opacity=".55"/><circle cx="-4" cy="4" r="1.2" fill="#7C1A0B" opacity=".45"/></g>';
      }
      if (kind === 'chicken') {
        return '<g transform="translate(' + x + ' ' + y + ') rotate(' + ((x * 7) % 40 - 20) + ')">' +
          '<rect x="-9.5" y="-6" width="19" height="12" rx="5" fill="#D08543"/><rect x="-9.5" y="-6" width="19" height="5" rx="4" fill="#E5A465"/>' +
          '<rect x="-4" y="-2" width="8" height="4" rx="2" fill="#F3BE85"/></g>';
      }
      if (kind === 'paneer') {
        return '<g transform="translate(' + x + ' ' + y + ')"><rect x="-7" y="-7" width="14" height="14" rx="3" fill="#FFF9EC" stroke="#E0C79B" stroke-width="1.2"/>' +
          '<rect x="-4" y="-4" width="5" height="5" rx="1.2" fill="#F2E1C0"/></g>';
      }
      if (kind === 'capsicum') {
        return '<path d="M' + (x - 9) + ' ' + y + ' q9 -8 18 0" stroke="#2C8437" stroke-width="4.6" fill="none" stroke-linecap="round"/>' +
          '<path d="M' + (x - 6) + ' ' + (y + 5) + ' q6 -5 12 0" stroke="#46AC50" stroke-width="3.2" fill="none" stroke-linecap="round"/>';
      }
      if (kind === 'corn') {
        return '<g><circle cx="' + x + '" cy="' + y + '" r="4.4" fill="#FFC72C"/><circle cx="' + (x - 1.2) + '" cy="' + (y - 1.2) + '" r="1.6" fill="#FFECAF"/></g>';
      }
      if (kind === 'onion') {
        return '<path d="M' + (x - 8) + ' ' + y + ' q8 -9 16 0" stroke="#C9A6D8" stroke-width="3.2" fill="none" stroke-linecap="round"/>' +
          '<path d="M' + (x - 5) + ' ' + (y + 6) + ' q5 -6 10 0" stroke="#E3CDEC" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
      }
      if (kind === 'olive') {
        return '<g><circle cx="' + x + '" cy="' + y + '" r="5.4" fill="#33241B"/><circle cx="' + x + '" cy="' + y + '" r="2.2" fill="#7C5C46"/></g>';
      }
      if (kind === 'mushroom') {
        return '<g><path d="M' + (x - 9) + ' ' + (y + 3) + ' q0 -10 9 -10 q9 0 9 10 z" fill="#EBDCC8"/>' +
          '<rect x="' + (x - 2.8) + '" y="' + (y + 1) + '" width="5.6" height="6" rx="2" fill="#CBB59A"/></g>';
      }
      if (kind === 'tomato') {
        return '<g><circle cx="' + x + '" cy="' + y + '" r="6.6" fill="#DF3A24"/><circle cx="' + x + '" cy="' + y + '" r="2.8" fill="#F79279" opacity=".85"/></g>';
      }
      return '';
    };
    [[100, 68], [70, 86], [130, 90], [86, 112], [122, 118], [100, 132], [62, 108], [140, 108], [78, 62], [124, 64], [100, 96]].forEach(function (p, i) {
      s += put(p[0], p[1], tops[i % tops.length], i % 3 === 0 ? 1.06 : 0.94);
    });
    [[88, 84], [116, 100], [72, 122], [132, 74]].forEach(function (p, i) {
      s += '<path d="M' + p[0] + ' ' + p[1] + ' q7 -7 14 0 q-7 7 -14 0" fill="#3E8E3A" opacity=".92" transform="rotate(' + (i * 47) + ' ' + p[0] + ' ' + p[1] + ')"/>';
    });
    s += '<g stroke="#B9762A" stroke-width="2" opacity=".22"><line x1="100" y1="34" x2="100" y2="162"/><line x1="36" y1="98" x2="164" y2="98"/></g>';
    s += '<circle cx="100" cy="97" r="64" fill="url(#sheen' + id + ')"/>';
    s += steam(id);
    s += grain(id, 0.06);
    return wrap(s, o.name || 'pizza');
  }

  window.__richArt = { burger: burger, pizza: pizza, stage: stage, uid: uid, wrap: wrap, grain: grain, gloss: gloss, steam: steam };
})();
