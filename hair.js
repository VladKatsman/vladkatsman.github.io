// DeepNan page (hair.html): the walkthrough and the pictures. Needs rough.js and site.js (and walk.js) and portrait.js.
{
  const HAIR = 'var(--hair,#7b4a2c)';

  // the portrait: drawn and rendered with Three.js (ink lines in hair_ink.png); these outlines come from the same drawing

  const B = { // a mirror selfie: the room in the mirror, the person in front
    frame: 'M40,800L40,300C40,70 290,8 600,8C910,8 1160,70 1160,300L1160,800Z',
    glass: 'M68,800L68,304C68,98 306,36 600,36C894,36 1132,98 1132,304L1132,800Z',
    door: 'M118,196L318,192L322,800L118,800Z',
    shelf: 'M930,372L1132,372L1132,390L930,390Z',
    pot: 'M960,300L1030,300L1020,372L970,372Z',
    leaves: 'M1000,300C972,282 958,252 972,226C990,246 998,268 1000,300C1001,250 1015,214 1046,196C1054,236 1036,276 1000,300Z',
    bottle: 'M1078,292L1094,292L1094,312L1104,316L1104,372L1068,372L1068,316L1078,312Z',
    torso: 'M592,330C552,344 500,356 466,382C444,400 432,430 428,480L414,800L872,800L858,560C850,470 838,412 812,386C784,358 724,346 684,340Z',
    neckline: 'M590,328L686,340C664,384 608,380 590,328Z',
    armU: 'M812,386C846,400 874,460 888,540L904,660C890,690 852,694 838,672L826,560C822,500 814,456 796,430Z',
    armF: 'M838,676C832,648 818,604 794,572L836,544C862,580 884,618 904,660C892,690 850,698 838,676Z',
    hand: 'M770,544C770,520 790,510 808,514C830,520 838,544 830,564C820,580 792,582 778,570C772,564 770,554 770,544Z',
    phone: 'M724,434L812,434L812,590L724,590Z'
  };
  let seed = 7;
  const pen = (svg, g) => {
    const r = rough.svg(svg);
    return (m, args, o = {}) => {
      const n = r[m](...args, {
        stroke: INK,
        strokeWidth: 2.4,
        roughness: 1.1,
        bowing: 1,
        fillStyle: 'solid',
        seed: seed++,
        preserveVertices: true,
        ...o
      });
      n.querySelectorAll('path').forEach(p => p.setAttribute('vector-effect', 'non-scaling-stroke'));
      g.append(n);
      return n
    }
  };
  const HAIRF = 'color-mix(in srgb,var(--hair,#7b4a2c) 60%,#fff)';
  const head = (svg, g) => {
    for (const [k, f] of [
        ['back', HAIRF],
        ['neck', 'var(--neck,#f1cdb4)'],
        ['face', 'var(--skin,#f8dcc6)'],
        ['bang', HAIRF]
      ]) el(g, 'path', {
      d: H[k],
      fill: f
    });
    el(g, 'image', {
      href: 'hair_ink.png',
      x: -150,
      y: -125,
      width: 300,
      height: 300
    })
  };
  const st = $('stage'),
    wrap = el(st, 'g'),
    sc = el(wrap, 'g', {
      id: 'sc'
    }),
    p = pen(st, sc),
    K = 1,
    HX = 640,
    HY = 273,
    T = 20,
    TR = T * Math.PI / 180,
    RX = HX + 75 * K * Math.sin(TR),
    RY = HY + 95 * K - 75 * K * Math.cos(TR),
    HT = `translate(${HX},${HY}) scale(${K}) rotate(${T} 0 95)`;
  // the room in the mirror
  p('rectangle', [-60, -60, 1320, 880], {
    fill: '#f3e3cf',
    stroke: 'none'
  });
  for (let k = 0; k <= 1320; k += 66) el(sc, 'path', {
    d: `M${k-60},-60V880M-60,${k-60}H1260`,
    stroke: '#0002',
    'stroke-width': 2,
    fill: 'none'
  });
  p('path', [B.frame], {
    fill: '#c98e5b'
  });
  p('path', [B.glass], {
    fill: '#e3f2ea'
  });
  p('path', [B.door], {
    fill: '#efcfa4'
  });
  for (const y of [236, 470]) p('rectangle', [148, y, 140, y > 300 ? 200 : 180], {
    stroke: '#0005',
    strokeWidth: 2
  });
  p('circle', [296, 452, 22], {
    fill: '#ffd53d'
  });
  p('path', [B.shelf], {
    fill: '#c98e5b'
  });
  p('path', [B.leaves], {
    fill: '#5fc27e'
  });
  p('path', [B.pot], {
    fill: '#d9622b'
  });
  p('path', [B.bottle], {
    fill: '#f7a8c8'
  });
  // the person, with the phone in front of the chest; DY moves the whole person down
  const DY = 48,
    me = el(sc, 'g', {
      transform: `translate(0,${DY})`
    }),
    q = pen(st, me);
  q('path', [B.torso], {
    fill: '#6f8fe8'
  });
  q('path', [B.neckline], {
    fill: '#f3c3a2'
  });
  q('path', ['M470,404C456,500 450,620 452,800'], {
    stroke: '#0005',
    strokeWidth: 2
  });
  q('path', [B.armU], {
    fill: '#6f8fe8'
  });
  q('path', [B.armF], {
    fill: '#6f8fe8'
  });
  q('path', ['M800,432C820,480 830,560 838,672'], {
    stroke: '#0005',
    strokeWidth: 2
  });
  q('path', ['M790,576C806,564 822,554 838,546'], {
    strokeWidth: 2.4
  });
  q('path', [B.hand], {
    fill: '#f9d2b4'
  });
  q('path', [B.phone], {
    fill: '#2c2c36'
  });
  q('circle', [748, 460, 22], {
    fill: '#6b6b78'
  });
  q('circle', [748, 494, 17], {
    fill: '#6b6b78'
  });
  for (const y of [476, 502, 528]) q('ellipse', [804, y, 44, 20], {
    fill: '#f9d2b4'
  });
  const hg = el(sc, 'g', {
    transform: HT
  });
  head(st, hg);
  for (const [a, b, c, d] of [
      [96, 262, 236, 112],
      [100, 330, 292, 124]
    ]) el(sc, 'line', {
    x1: a,
    y1: b,
    x2: c,
    y2: d,
    stroke: '#fff',
    'stroke-width': 9,
    'stroke-linecap': 'round',
    opacity: .85
  });
  // overlays
  const tag = (x, y, w, h, t, f, ly = y) => {
    const g = el(wrap, 'g');
    g.box = el(g, 'g');
    g.lab = el(g, 'g');
    pen(st, g.box)('rectangle', [x, y, w, h], {
      stroke: 'var(--mark)',
      strokeWidth: 4,
      roughness: .5
    });
    const W = t.length * f * .6 + f * .8;
    el(g.lab, 'rect', {
      x,
      y: ly - f * 1.5,
      width: W,
      height: f * 1.5,
      fill: 'var(--mark)',
      rx: f * .2
    });
    el(g.lab, 'text', {
      x: x + f * .4,
      y: ly - f * .42,
      'font-size': f,
      'font-weight': 800,
      fill: '#fff'
    }).textContent = t;
    return g
  };
  const boxF = tag(RX - 67 * K, RY - 93 * K, 140 * K, 170 * K, 'face', 30, RY - 93 * K);
  const marks = el(wrap, 'g', {
      transform: HT
    }),
    kp = pen(st, marks);
  kp('line', [-62, 13, 62, 13], {
    stroke: 'var(--mark)',
    strokeWidth: 3,
    roughness: .6
  });
  for (const [x, y] of [
      [-22.4, 13],
      [22.4, 13],
      [0, 36],
      [-12, 52],
      [12, 52]
    ]) el(marks, 'circle', {
    cx: x,
    cy: y,
    r: 5,
    fill: 'var(--mark)',
    stroke: '#fff',
    'stroke-width': 2,
    'vector-effect': 'non-scaling-stroke'
  });
  const level = el(st, 'line', {
    x1: RX - 247 * K,
    x2: RX + 247 * K,
    y1: RY - 7 * K,
    y2: RY - 7 * K,
    stroke: INK,
    'stroke-width': 3,
    'stroke-dasharray': '9 8',
    'vector-effect': 'non-scaling-stroke'
  });
  // the second zoom: the hair model reads only a square with the hair and the face
  const cropV = el(wrap, 'g', {
    transform: HT
  });
  el(cropV, 'path', {
    d: 'M-900,-900H900V900H-900ZM-145,-122V168H145V-122Z',
    'fill-rule': 'evenodd',
    fill: '#fff'
  });
  pen(st, cropV)('rectangle', [-145, -122, 290, 290], {
    strokeWidth: 2.6,
    strokeLineDash: [10, 8],
    roughness: .4
  });
  const mask = el(wrap, 'g', {
      transform: HT
    }),
    mp = pen(st, mask);
  const cut = el(mask, 'mask', {
    id: 'cut',
    maskUnits: 'userSpaceOnUse',
    x: -200,
    y: -200,
    width: 400,
    height: 400
  });
  el(cut, 'path', {
    d: 'M-200,-200H200V200H-200Z',
    fill: '#fff'
  });
  for (const k of ['face', 'neck']) el(cut, 'path', {
    d: H[k],
    fill: '#000'
  });
  const cutF = el(mask, 'mask', {
    id: 'cutF',
    maskUnits: 'userSpaceOnUse',
    x: -200,
    y: -200,
    width: 400,
    height: 400
  });
  el(cutF, 'path', {
    d: 'M-200,-200H200V200H-200Z',
    fill: '#fff'
  });
  el(cutF, 'path', {
    d: H.bang,
    fill: '#000'
  });
  // a pale layer under the marks, and no double stripes where the front hair covers the back hair
  {
    const u = el(mask, 'g', {
      opacity: 0
    });
    el(u, 'path', {
      d: H.back,
      fill: '#fff',
      mask: 'url(#cut)'
    });
    el(u, 'path', {
      d: H.bang,
      fill: '#fff'
    });
    const b = cut.cloneNode(true);
    b.id = 'cutB';
    mask.append(b);
    el(b, 'path', {
      d: H.bang,
      fill: '#000'
    })
  } {
    const f = el(mask, 'mask', {
      id: 'onFace',
      maskUnits: 'userSpaceOnUse',
      x: -200,
      y: -200,
      width: 400,
      height: 400
    });
    el(f, 'path', {
      d: H.face,
      fill: '#fff'
    })
  }
  for (const [k, c, q] of [
      ['face', 'url(#cutF)', 'var(--mark2)'],
      ['back', 'url(#cut)', 'var(--mark)'],
      ['bang', '', 'var(--mark)']
    ]) {
    const n = el(mask, 'path', {
      d: H[k],
      fill: q,
      opacity: .5
    });
    if (c) n.setAttribute('mask', k === 'back' ? 'url(#cutB)' : c);
    const e = el(mask, 'path', {
      d: H[k],
      fill: 'none',
      stroke: q,
      'stroke-width': 2.5,
      'vector-effect': 'non-scaling-stroke'
    });
    e.setAttribute('mask', k === 'bang' ? 'url(#onFace)' : c)
  }
  for (const [x, y, t, q] of [
      [-196, -60, 'hair', 'var(--mark)'],
      [146, 40, 'face', 'var(--mark2)']
    ]) {
    el(mask, 'rect', {
      x,
      y: y - 20,
      width: 56,
      height: 28,
      rx: 5,
      fill: q
    });
    el(mask, 'text', {
      x: x + 28,
      y,
      'text-anchor': 'middle',
      'font-size': 20,
      'font-weight': 800,
      fill: '#fff'
    }).textContent = t
  }
  mp('line', [-140, -66, -100, -58], {
    stroke: 'var(--mark)',
    strokeWidth: 3
  });
  mp('line', [146, 36, 44, 40], {
    stroke: 'var(--mark2)',
    strokeWidth: 3
  });
  const full = [0, 0, 1200, 760, 0],
    face = [RX - 253 * K, RY - 156 * K, 506 * K, 506 * K * .6333, -T],
    tilt = [RX - 253 * K, RY - 156 * K, 506 * K, 506 * K * .6333, 0],
    crop = [RX - 240 * K, RY + 3 * K - 152 * K, 480 * K, 304 * K, -T];
  const S = [
    ['Photo', 'Start with a photo', 'Usually a selfie or a photo in a mirror. The person is in front, but the head is tilted.', full],
    ['Face', 'Find the face', 'A detector draws a box around the face. If there are several people, it takes the main one.', full, boxF],
    ['Zoom', 'Zoom in', 'Cut out an area 2.5 times wider than the face, so all the hair fits. The body and the room are gone, but the head is still tilted.', tilt],
    ['Align', 'Turn it upright', 'Points on the eyes, nose and mouth show how the head is tilted. Then the image is turned until the eyes are level.', face, marks],
    ['Hair', 'Mark the hair and the face', 'Zoom in once more, to a square with only the hair and the face. A model decides for every pixel: hair, face or background. I trained this part.', crop, mask],
    ['Color', 'Change only the color', 'Pick a color. Light and dark parts of the hair stay as they were, so it still looks like hair.', crop]
  ];
  // V.K. 12-18: Photo shorter (nothing moves), Zoom faster, Color has its own animation
  S.more = [];
  S.more[0] = 1500 - pace(S, 0);
  S.more[2] = 1900 - pace(S, 2);
  S.more[5] = 1000;
  let i = 1,
    cur = [...full],
    raf, raf3;
  const still = matchMedia('(prefers-reduced-motion:reduce)');
  const fly = (to, wait = 0, dur = 900) => {
    cancelAnimationFrame(raf);
    const a = [...cur],
      t0 = performance.now() + (still.matches ? 0 : wait),
      D = still.matches ? 1 : dur;
    const f = t => {
      const k = Math.min(1, Math.max(0, (t - t0) / D)),
        e = k < .5 ? 4 * k ** 3 : 1 - ((2 - 2 * k) ** 3) / 2,
        w = a[2] * (to[2] / a[2]) ** e,
        q = a[2] === to[2] ? e : (w - a[2]) / (to[2] - a[2]);
      cur = [a[0] + (to[0] - a[0]) * q, a[1] + (to[1] - a[1]) * q, w, a[3] + (to[3] - a[3]) * q, a[4] + (to[4] - a[4]) * e];
      st.setAttribute('viewBox', cur.slice(0, 4).join(' '));
      wrap.setAttribute('transform', `rotate(${cur[4]} ${RX} ${RY})`);
      if (k < 1) raf = requestAnimationFrame(f)
    };
    raf = requestAnimationFrame(f)
  };
  $('steps').innerHTML = S.map((s, n) => `<button id="s${n}">${s[0]}</button>`).join('');
  const C = [
    ['Brown', '#7b4a2c'],
    ['Copper', '#d9622b'],
    ['Blonde', '#f2c14e'],
    ['Pink', '#f55fa6'],
    ['Blue', '#3d7bf0'],
    ['Mint', '#35c2a0'],
    ['Lilac', '#a67bf0']
  ];
  $('dye').innerHTML = C.map(([n, c], k) => `<button id="c${k}" aria-label="${n}" title="${n}" style="background:${c}"></button>`).join('');
  const press = k => C.forEach((_, n) => $('c' + n).setAttribute('aria-pressed', n === k)),
    dye = k => {
      document.documentElement.style.setProperty('--hair', C[k][1]);
      press(k)
    };
  const text = n => {
    const s = S[n];
    $('say').innerHTML = `<h3>${s[1]}</h3><p>${s[2]}</p>`;
    S.forEach((_, k) => $('s' + k).setAttribute('aria-pressed', k === n));
    $('dye').hidden = n < 5;
    $('count').textContent = `Step ${n+1} of ${S.length}`
  };
  const anim = (dur, fn) => {
    cancelAnimationFrame(raf3);
    const t0 = performance.now(),
      f = t => {
        const k = still.matches ? 1 : Math.min(1, Math.max(0, (t - t0) / dur));
        fn(k);
        if (k < 1) raf3 = requestAnimationFrame(f)
      };
    f(t0)
  };
  const ease = k => k < .5 ? 4 * k ** 3 : 1 - ((2 - 2 * k) ** 3) / 2,
    FB = [RX - 91 * K, RY - 100 * K, 182 * K, 197 * K],
    F0 = [24, 24, 1152, 712];
  // Face: the box starts around the whole photo and closes in on the face
  const findBox = k => {
    const e = ease(k),
      r = FB.map((v, j) => F0[j] + (v - F0[j]) * e);
    boxF.box.setAttribute('transform', `translate(${r[0]-FB[0]*r[2]/FB[2]},${r[1]-FB[1]*r[3]/FB[3]}) scale(${r[2]/FB[2]},${r[3]/FB[3]})`);
    boxF.lab.style.display = k < 1 ? 'none' : ''
  };
  // Color: brown, then pink, then mint
  // the new color runs down the hair with a soft edge: a second set of fills under the ink lines, shown through a moving gradient
  const hg2 = el(hg, 'g');
  hg.insertBefore(hg2, hg.querySelector('image'));
  for (const [k, f] of [
      ['back', HAIRF],
      ['neck', 'var(--neck,#f1cdb4)'],
      ['face', 'var(--skin,#f8dcc6)'],
      ['bang', HAIRF]
    ]) el(hg2, 'path', {
    d: H[k],
    fill: f
  });
  const wm = el(st, 'mask', {
      id: 'wipe',
      maskUnits: 'userSpaceOnUse',
      x: -220,
      y: -220,
      width: 440,
      height: 460
    }),
    wg = el(st, 'linearGradient', {
      id: 'wipeG',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      x2: 0,
      y1: -205,
      y2: -145
    });
  el(wg, 'stop', {
    offset: 0,
    'stop-color': '#fff'
  });
  el(wg, 'stop', {
    offset: 1,
    'stop-color': '#000'
  });
  el(wm, 'rect', {
    x: -220,
    y: -220,
    width: 440,
    height: 460,
    fill: 'url(#wipeG)'
  });
  hg2.setAttribute('mask', 'url(#wipe)');
  hg2.style.display = 'none';
  const recolor = k => {
    const [B, P, M] = [0, 3, 5].map(n => C[n][1]), w = (a, b) => ease(Math.min(1, Math.max(0, (k - a) / (b - a)))), one = k < .62, y = -175 + 380 * (one ? w(.12, .47) : w(.62, 1));
    st.style.setProperty('--hair', one ? B : P);
    hg2.style.setProperty('--hair', one ? P : M);
    hg2.style.display = '';
    wg.setAttribute('y1', y - 30);
    wg.setAttribute('y2', y + 30);
    press(k < .47 ? 0 : k < 1 ? 3 : 5);
    if (k >= 1) {
      dye(5);
      st.style.removeProperty('--hair');
      hg2.style.display = 'none'
    }
  };
  const show = (n, move = true) => {
    i = n;
    const s = S[n];
    text(n);
    cancelAnimationFrame(raf3);
    st.style.removeProperty('--hair');
    hg2.style.display = 'none';
    if (n < 5) dye(0);
    [boxF, marks, mask].forEach(g => g.style.display = g === s[4] ? '' : 'none');
    level.style.display = n === 3 ? '' : 'none';
    cropV.style.display = n >= 4 ? '' : 'none';
    cropV.style.opacity = mask.style.opacity = 1;
    findBox(1);
    if (!move) {
      if (n === 5) dye(5);
      return
    }
    const a = gap(S, n);
    if (n === 1) {
      fly(s[3], 0, 900);
      anim(a, findBox)
    } else if (n === 4) {
      fly(s[3], 0, a / 2);
      anim(a, k => {
        cropV.style.opacity = Math.min(1, 2 * k);
        mask.style.opacity = Math.max(0, 2 * k - 1)
      })
    } else if (n === 5) {
      fly(s[3], 0, 900);
      anim(a, recolor)
    } else {
      const w = n === 3 ? 700 : 0;
      fly(s[3], w, a - w)
    }
  };
  S.forEach((_, k) => $('s' + k).onclick = () => show(k));
  C.forEach((_, k) => $('c' + k).onclick = () => {
    cancelAnimationFrame(raf3);
    st.style.removeProperty('--hair');
    hg2.style.display = 'none';
    dye(k)
  });
  dye(0);
  show(0, false);
  walk({
    S,
    text,
    show,
    step: () => i
  });
  // what the model sees
  const cx = document.createElement('canvas').getContext('2d'),
    P2 = o => Object.fromEntries(Object.entries(o).map(([k, d]) => [k, new Path2D(d)])),
    h = P2(H),
    b = P2(B);
  const me0 = {
    phone: 1,
    hand: 1,
    armF: 1,
    armU: 1,
    neckline: 1,
    torso: 1
  };
  const turn = (x, y, cx, cy, d) => {
    const t = d * Math.PI / 180,
      c = Math.cos(t),
      n = Math.sin(t);
    return [cx + (x - cx) * c - (y - cy) * n, cy + (x - cx) * n + (y - cy) * c]
  };
  const at = (X, Y, d) => {
    const [x, y] = turn(X, Y, RX, RY, -d), [u, v] = turn((x - HX) / K, (y - HY) / K, 0, 95, -T), hit = (q, X, Y) => cx.isPointInPath(q, X, Y);
    if (hit(h.bang, u, v)) return 'H';
    if (hit(h.face, u, v) || hit(h.neck, u, v)) return '#f3b48c';
    if (hit(h.back, u, v)) return 'H';
    for (const [k, c] of [
        ['phone', '#2c2c36'],
        ['hand', '#f3c3a2'],
        ['armF', '#6f8fe8'],
        ['armU', '#6f8fe8'],
        ['neckline', '#f3c3a2'],
        ['torso', '#6f8fe8'],
        ['bottle', '#f7a8c8'],
        ['pot', '#d9622b'],
        ['leaves', '#5fc27e'],
        ['shelf', '#c98e5b'],
        ['door', '#efcfa4'],
        ['glass', '#e3f2ea'],
        ['frame', '#c98e5b']
      ])
      if (hit(b[k], x, k in me0 ? y - 48 : y)) return c;
    return '#f3e3cf'
  };
  const dots = (id, v, N = 56) => {
    const M = Math.round(N * v[3] / v[2]),
      q = v[2] / N;
    let n = 0,
      s = '';
    for (let r = 0; r < M; r++)
      for (let c = 0; c < N; c++) {
        const k = at(v[0] + (c + .5) * q, v[1] + (r + .5) * v[3] / M, v[4]);
        if (k === 'H') n++;
        s += `<circle cx="${c+.5}" cy="${r+.5}" r="${k==='H'?.47:.4}" style="fill:${k==='H'?'var(--hair)':k}"/>`
      }
    $(id).setAttribute('viewBox', `-1 ${(M-N)/2-1} ${N+2} ${N+2}`);
    $(id).innerHTML = s;
    $(id).setAttribute('role', 'img');
    $(id).setAttribute('aria-label', n + ' dots of hair');
    $(id + 'N').textContent = n + ' dots of hair'
  };
  dots('far', full);
  dots('near', [RX - 145 * K, RY - 142 * K, 290 * K, 290 * K, -T]);
  const six = [
    [-24, -16, 10, .72, '#7b4a2c', '#f9d2b4', '#f3c3a2'],
    [31, 12, -8, .9, '#2b2430', '#c98d62', '#b87a50'],
    [-9, 20, 22, .6, '#f2c14e', '#f9d2b4', '#f3c3a2'],
    [17, -18, -4, 1.12, '#d9622b', '#f9d2b4', '#f3c3a2'],
    [-38, 10, 14, .8, '#3a2a22', '#8f5d3c', '#7d4e31'],
    [12, -14, 26, .66, '#a67bf0', '#f0c39c', '#e3b088']
  ].map(v => {
    const g = el($('heads'), 'svg', {
      class: 'paper',
      viewBox: '-150 -128 300 300',
      role: 'img',
      'aria-label': 'Doodle head'
    });
    g.style.cssText = `--hair:${v[4]};--skin:${v[5]};--neck:${v[6]}`;
    const k = el(g, 'g');
    head(g, k);
    el(g, 'line', {
      x1: -150,
      x2: 150,
      y1: 13,
      y2: 13,
      stroke: 'var(--mark)',
      'stroke-width': 3,
      'stroke-dasharray': '8 7',
      'vector-effect': 'non-scaling-stroke'
    });
    return [k, v]
  });
  let neat = false;
  const tidy = on => {
    neat = on;
    six.forEach(([k, [a, x, y, z]]) => k.style.transform = on ? 'translate(0px,0px) rotate(0deg) scale(1)' : `translate(${x}px,${y}px) rotate(${a}deg) scale(${z})`);
    $('mix').textContent = on ? 'Mix them up' : 'Align them'
  };
  tidy(false);
  $('mix').onclick = () => tidy(!neat);
  const seen = new IntersectionObserver(e => {
    if (e.some(q => q.isIntersecting)) {
      seen.disconnect();
      setTimeout(() => tidy(true), 900)
    }
  }, {
    threshold: .9
  });
  seen.observe($('heads'));
  const isHair = (u, v) => {
    const q = k => cx.isPointInPath(h[k], u, v);
    return q('bang') || q('back') && !q('face') && !q('neck')
  };
  for (const k of ['bad', 'good']) {
    const g = $(k);
    g.style.setProperty('--hair', '#eadbd0');
    head(g, el(g, 'g'));
    const m = el(g, 'g', {
      style: 'mix-blend-mode:multiply',
      fill: 'color-mix(in srgb,var(--mark) 62%,#fff)'
    });
    if (k === 'good') {
      el(m, 'path', {
        d: H.back,
        mask: 'url(#cut)'
      });
      el(m, 'path', {
        d: H.bang
      })
    } else {
      const q = 19;
      let d = '';
      for (let v = -126; v < 175; v += q)
        for (let u = -132; u < 135; u += q)
          if (isHair(u + q * .5, v + q * .5)) d += `M${u},${v}h${q+.3}v${q+.3}h${-q-.3}z`;
      el(m, 'path', {
        d
      })
    }
  }
}
