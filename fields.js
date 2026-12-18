// Ricult page (fields.html): the walkthrough (PAL = mark colors), the sensor dots and the small pictures. Needs rough.js and site.js (and walk.js).
{
  const DARK = '#1b1b1f',
    BW = 5,
    SW = 1.6; // BW = border line width
  // the mark colors: fill = field class (fa = its opacity), line = border line class, box = area box, tile = tiles (ta = strip opacity),
  // veil + va = the light layer under the marks, boxEdge / tileEdge = an edge color under box and tile lines ('' = none), ew = how much wider the edge is, tw = white under the tile strips, to = tile line opacity, tn / ts = words for the tile color in the texts,
  // sep = a thin line between the border line and the field fill, out = a thin line on the outer edge of the border line ('' = none)
  const PAL = {
    fill: '#52727e',
    fa: .8,
    line: '#aa6047',
    sep: '#ffffff',
    out: '',
    box: '#1b1b1f',
    boxEdge: '',
    tile: '#1b1b1f',
    tileEdge: '',
    ew: 1.5,
    ta: .5,
    tw: 0,
    to: .5,
    tn: 'dark',
    ts: 'dark',
    veil: '#ffffff',
    va: .55
  }; // V.K. chose A2 (12-18), then G1: slate fields (terracotta was 7.0 dE from the map, slate 18.0), terracotta border, black box, black tiles at 50%
  const on = c => {
    const n = parseInt(c.slice(1), 16),
      l = [n >> 16, n >> 8 & 255, n & 255].map(v => (v / 255) ** 2.2);
    return .2126 * l[0] + .7152 * l[1] + .0722 * l[2] < .3 ? '#fff' : DARK
  }; // text color on a color

  let seed = 3;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647
  };
  const pen = (svg, g) => {
    const r = rough.svg(svg);
    return (m, args, o = {}) => {
      const n = r[m](...args, {
        stroke: INK,
        strokeWidth: 2,
        roughness: 1,
        bowing: 1,
        fillStyle: 'solid',
        seed: 1 + Math.floor(rnd() * 1e6),
        preserveVertices: true,
        ...o
      });
      n.querySelectorAll('path').forEach(p => p.setAttribute('vector-effect', 'non-scaling-stroke'));
      g.append(n);
      return n
    }
  };
  // the land: a bent grid of fields
  const W = (x, y) => [x + .07 * (y - 380) + 9 * Math.sin(y / 95), y - .05 * (x - 600) + 8 * Math.sin(x / 120)];
  const X = [
      [-60, 126],
      [136, 286],
      [296, 436],
      [446, 596],
      [606, 720],
      [804, 944],
      [954, 1086],
      [1096, 1270]
    ],
    Y = [
      [-50, 104],
      [114, 244],
      [254, 382],
      [418, 530],
      [540, 650],
      [660, 830]
    ];
  const D = a => 'M' + a.map(q => q.map(v => v.toFixed(1)).join(',')).join('L') + 'Z';
  const round = (a, r) => {
    const n = a.length;
    let d = '';
    a.forEach((b, i) => {
      const p = a[(i + n - 1) % n],
        q = a[(i + 1) % n],
        to = (u, v) => {
          const L = Math.hypot(v[0] - u[0], v[1] - u[1]),
            k = Math.min(r / L, .45);
          return (u[0] + (v[0] - u[0]) * k).toFixed(1) + ',' + (u[1] + (v[1] - u[1]) * k).toFixed(1)
        };
      d += (i ? 'L' : 'M') + to(b, p) + 'Q' + b.map(v => v.toFixed(1)) + ' ' + to(b, q)
    });
    return d + 'Z'
  };
  const quad = (x0, y0, x1, y1, j = 4) => [
    [x0, y0],
    [x1, y0],
    [x1, y1],
    [x0, y1]
  ].map(([x, y]) => {
    const q = W(x, y);
    return [q[0] + (rnd() - .5) * j * 2, q[1] + (rnd() - .5) * j * 2]
  });
  const wide = {
      '0,1': [0, 2],
      '1,3': [2, 3],
      '3,4': [4, 4],
      '1,0': [2, 0],
      '6,2': [7, 2],
      '6,5': [7, 5]
    },
    skip = new Set(['0,2', '2,3', '4,4', '2,0', '7,2', '7,5', '5,0', '5,1', '6,0', '6,1', '5,3', '5,4', '4,3']);
  const F = [];
  for (let r = 0; r < 6; r++)
    for (let c = 0; c < 8; c++) {
      const k = c + ',' + r;
      if (skip.has(k)) continue;
      const [e, f] = wide[k] || [c, r];
      F.push({
        k,
        p: quad(X[c][0], Y[r][0], X[e][1], Y[f][1])
      })
    }
  F.push({
    k: 'a',
    p: quad(606, 418, 720, 468)
  }, {
    k: 'b',
    p: quad(606, 478, 720, 530)
  });
  const G = Object.fromEntries(F.map(f => [f.k, f]));
  const inset = (p, d) => {
    const cx = p.reduce((s, q) => s + q[0], 0) / 4,
      cy = p.reduce((s, q) => s + q[1], 0) / 4;
    return p.map(q => [q[0] - Math.sign(q[0] - cx) * d, q[1] - Math.sign(q[1] - cy) * d])
  };
  F.forEach(f => {
    f.m = inset(f.p, 5);
    f.d = round(f.m, 16)
  });
  const sand = quad(808, 424, 944, 650, 8);
  const strip = (a, b, fn) => {
    const u = [],
      v = [];
    for (let t = a; t <= b; t += 40) {
      const [p, q] = fn(t);
      u.push(W(...p));
      v.unshift(W(...q))
    }
    return u.concat(v)
  };
  const river = strip(-80, 840, y => {
      const x = 762 + 10 * Math.sin(y / 70);
      return [
        [x - 27, y],
        [x + 27, y]
      ]
    }),
    road = strip(-80, 1290, x => [
      [x, 388],
      [x, 412]
    ]);
  const st = $('stage'),
    sc = el(st, 'g', {
      id: 'sc'
    }),
    p = pen(st, sc);
  el(sc, 'rect', {
    x: -200,
    y: -200,
    width: 1600,
    height: 1200,
    fill: '#dcc7a3'
  });
  const COL = [
    ['#93d474', '#4f9e46'],
    ['#62bb70', '#2f7f45'],
    ['#f0d26c', '#b98f1d'],
    ['#c99f72', '#8d623b'],
    ['#bfe06e', '#7da32c'],
    ['#e2bd7c', '#a97a35'],
    ['#7fd096', '#3c8f5a']
  ];
  F.forEach((f, i) => {
    const c = COL[(i * 5 + (i >> 2)) % 7];
    p('path', [D(f.p)], {
      fill: c[0],
      strokeWidth: 1.6
    });
    p('path', [D(f.p)], {
      stroke: 'none',
      fill: c[1],
      fillStyle: 'hachure',
      hachureGap: i % 3 ? 9 : 14,
      fillWeight: 1.3,
      hachureAngle: i % 2 ? 4 : -84,
      roughness: .7
    })
  });
  p('path', [round(sand, 36)], {
    fill: '#f7e7bf',
    strokeWidth: 1.6
  });
  for (let i = 0; i < 70; i++) {
    const a = rnd(),
      b = rnd();
    const q = W(822 + a * 108, 440 + b * 196);
    el(sc, 'circle', {
      cx: q[0],
      cy: q[1],
      r: 1.8,
      fill: '#b99755'
    })
  }
  p('path', [D(river)], {
    fill: '#8fd3f5'
  });
  for (const y of [60, 180, 300, 480, 600, 700]) {
    const q = W(756 + 10 * Math.sin(y / 70), y);
    p('path', [`M${q[0]-12},${q[1]}q6,-7 12,0t12,0`], {
      stroke: '#2f86b5'
    })
  }
  p('path', [D(road)], {
    fill: '#b9b4ae'
  });
  for (let x = -40; x < 1260; x += 60) {
    const a = W(x, 400),
      b = W(x + 28, 400);
    p('line', [...a, ...b], {
      stroke: '#fff',
      strokeWidth: 3,
      roughness: .5
    })
  } {
    const a = W(734, 386),
      b = W(790, 386),
      c = W(790, 414),
      d = W(734, 414);
    p('path', [D([a, b, c, d])], {
      fill: '#e8e2d8'
    })
  }
  const HS = [];
  for (const [x, y, w, h, c] of [
      [818, 24, 50, 40, '#ff8f6b'],
      [888, 14, 44, 52, '#fff'],
      [960, 30, 60, 40, '#ff8f6b'],
      [1036, 22, 40, 46, '#ffd53d'],
      [822, 92, 44, 48, '#fff'],
      [900, 98, 62, 40, '#ff8f6b'],
      [990, 96, 46, 50, '#fff'],
      [826, 172, 58, 40, '#ffd53d'],
      [918, 168, 44, 50, '#ff8f6b'],
      [996, 176, 64, 40, '#fff']
    ]) {
    const q = quad(x, y, x + w, y + h, 2);
    HS.push(q);
    p('path', [D(q)], {
      fill: c
    });
    const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    p('line', w > h ? [...m(q[0], q[3]), ...m(q[1], q[2])] : [...m(q[0], q[1]), ...m(q[3], q[2])])
  }
  for (const [x, y] of [
      [130, 180],
      [131, 320],
      [291, 470],
      [441, 560],
      [601, 600],
      [602, 300],
      [880, 80],
      [972, 160],
      [1080, 90],
      [949, 300],
      [949, 560],
      [1091, 470],
      [800, 232],
      [288, 60],
      [800, 20],
      [1070, 226]
    ]) {
    const q = W(x, y);
    p('circle', [...q, 26 + rnd() * 10], {
      fill: '#3fa35c',
      roughness: 1.6
    })
  }
  // two fields with an overgrown path between them
  const A = G['2,1'].m,
    Bq = G['3,1'].m,
    mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t],
    lo = .34,
    hi = .66;
  {
    const a = G['2,1'].p,
      b = G['3,1'].p;
    p('path', [D([mix(a[1], a[2], lo), mix(b[0], b[3], lo), mix(b[0], b[3], hi), mix(a[1], a[2], hi)])], {
      stroke: 'none',
      fill: '#86c86c'
    })
  }
  const joint = round([A[0], A[1], mix(A[1], A[2], lo), mix(Bq[0], Bq[3], lo), Bq[0], Bq[1], Bq[2], Bq[3], mix(Bq[0], Bq[3], hi), mix(A[1], A[2], hi), A[2], A[3]], 8);
  // overlays
  const pale = (g, v = PAL.va) => el(g, 'rect', {
    x: -200,
    y: -200,
    width: 1600,
    height: 1200,
    fill: PAL.veil,
    'fill-opacity': v
  });
  const cpen = (svg, g, edge) => {
    const p = pen(svg, g);
    return (m, a, o = {}) => {
      if (!edge) return p(m, a, o);
      const seed = 1 + Math.floor(rnd() * 1e6);
      p(m, a, {
        ...o,
        stroke: edge,
        strokeWidth: o.strokeWidth + PAL.ew,
        seed
      });
      return p(m, a, {
        ...o,
        seed
      })
    }
  };
  const bar = (g, y1, y2) => {
    const b = el(g, 'g');
    for (const [c, w] of PAL.boxEdge ? [
        [PAL.boxEdge, 5 + PAL.ew],
        [PAL.box, 5]
      ] : [
        [PAL.box, 5]
      ]) el(b, 'line', {
      x1: 0,
      x2: 0,
      y1,
      y2,
      stroke: c,
      'stroke-width': w,
      'vector-effect': 'non-scaling-stroke'
    });
    return b
  }; // a scan beam
  let tn = 0;
  const tint = (d, g, c = PAL.fill) => {
    el(g, 'path', {
      d,
      fill: '#fff',
      'fill-opacity': .5
    });
    el(g, 'path', {
      d,
      fill: c,
      'fill-opacity': PAL.fa
    });
    el(el(g, 'clipPath', {
      id: 't' + ++tn
    }), 'path', {
      d
    });
    for (const [c, w] of [...PAL.sep ? [
          [PAL.sep, BW + SW]
        ] : [],
        [PAL.line, BW], ...PAL.out ? [
          [PAL.out, SW]
        ] : []
      ]) el(g, 'path', {
      d,
      fill: 'none',
      stroke: c,
      'stroke-width': 2 * w,
      'stroke-linejoin': 'round',
      'clip-path': `url(#t${tn})`
    })
  };
  const label = (g, x, y, t, f, c = PAL.box, tc = on(c)) => {
    el(g, 'rect', {
      x,
      y: y - f * 1.5,
      width: t.length * f * .58 + f * .8,
      height: f * 1.5,
      fill: c,
      rx: f * .2,
      ...(c === PAL.box && PAL.boxEdge ? {
        stroke: PAL.boxEdge,
        'stroke-width': f * .12
      } : {})
    });
    el(g, 'text', {
      x: x + f * .4,
      y: y - f * .42,
      'font-size': f,
      'font-weight': 800,
      fill: tc
    }).textContent = t
  };
  const R = [150, 100, 912, 556],
    ll = (x, y) => (12.39 - (y - 100) * .00007).toFixed(4) + ', ' + (65.4 + (x - 150) * .00007).toFixed(4);
  const place = el(st, 'g');
  {
    const s = cpen(st, place, PAL.boxEdge);
    el(place, 'path', {
      d: `M-200,-200H1400V1000H-200ZM${R[0]},${R[1]}V${R[1]+R[3]}H${R[0]+R[2]}V${R[1]}Z`,
      fill: '#fff',
      'fill-opacity': .5
    });
    s('rectangle', R, {
      stroke: PAL.box,
      strokeWidth: 5,
      roughness: .6
    });
    label(place, R[0], R[1] - 6, ll(R[0], R[1]), 36);
    label(place, R[0] + R[2] - 363, R[1] + R[3] + 60, ll(R[0] + R[2], R[1] + R[3]), 36)
  }
  const tiles = el(st, 'g');
  {
    let tl;
    const s = (...a) => cpen(st, tl || (tl = el(tiles, 'g', {
      opacity: PAL.to
    })), PAL.tileEdge)(...a);
    for (let c = 1; c < 5; c++)
      for (const [q, o] of [
          ['#fff', PAL.tw],
          [PAL.tile, PAL.ta]
        ]) el(tiles, 'rect', {
        x: R[0] + 178 * c,
        y: R[1],
        width: 22,
        height: R[3],
        fill: q,
        'fill-opacity': o
      });
    for (let r = 1; r < 3; r++)
      for (const [q, o] of [
          ['#fff', PAL.tw],
          [PAL.tile, PAL.ta]
        ]) el(tiles, 'rect', {
        x: R[0],
        y: R[1] + 178 * r,
        width: R[2],
        height: 22,
        fill: q,
        'fill-opacity': o
      });
    for (let r = 0; r < 3; r++)
      for (let c = 0; c < 5; c++) s('rectangle', [R[0] + 178 * c, R[1] + 178 * r, 200, 200], {
        stroke: PAL.tile,
        strokeWidth: 3.5,
        roughness: .5
      });
    el(tiles, 'path', {
      d: `M-200,-200H1400V1000H-200ZM${R[0]},${R[1]}V${R[1]+R[3]}H${R[0]+R[2]}V${R[1]}Z`,
      fill: '#fff',
      'fill-opacity': .75
    })
  }
  const defs = el(st, 'defs'),
    clip = el(defs, 'clipPath', {
      id: 'area'
    });
  el(clip, 'rect', {
    x: R[0],
    y: R[1],
    width: R[2],
    height: R[3]
  });
  const inR = f => f.p.some(q => q[0] > R[0] && q[0] < R[0] + R[2] && q[1] > R[1] && q[1] < R[1] + R[3]),
    near = F.filter(inR),
    pairK = ['2,1', '3,1'];
  const veil = g => el(g, 'path', {
    d: `M-200,-200H1400V1000H-200ZM${R[0]},${R[1]}V${R[1]+R[3]}H${R[0]+R[2]}V${R[1]}Z`,
    fill: '#fff',
    'fill-opacity': .75
  });
  const T = [328, 278, 200],
    K = [T[0] + 11, T[1] + 11, 178, 178]; // K = the middle of the Model tile that is kept
  el(el(defs, 'clipPath', {
    id: 'kept'
  }), 'rect', {
    x: K[0],
    y: K[1],
    width: K[2],
    height: K[3]
  });
  el(el(defs, 'clipPath', {
    id: 'rest'
  }), 'path', {
    d: `M${R[0]},${R[1]}h${R[2]}v${R[3]}h${-R[2]}ZM${K[0]},${K[1]}h${K[2]}v${K[3]}h${-K[2]}Z`,
    'clip-rule': 'evenodd'
  });
  const marks = el(st, 'g');
  let fade, cells;
  {
    const g = el(defs, 'g', {
        id: 'mk'
      }),
      solo = near.filter(f => !pairK.includes(f.k));
    [...solo.map(f => f.d), joint].forEach(d => tint(d, g));
    el(marks, 'rect', {
      x: R[0],
      y: R[1],
      width: R[2],
      height: R[3],
      fill: PAL.veil,
      'fill-opacity': PAL.va
    });
    el(el(marks, 'g', {
      'clip-path': 'url(#kept)'
    }), 'use', {
      href: '#mk'
    });
    fade = el(el(marks, 'g', {
      'clip-path': 'url(#rest)'
    }), 'g');
    el(fade, 'use', {
      href: '#mk'
    });
    veil(marks);
    cells = el(marks, 'g');
    for (let k = 0; k < 15; k++) {
      const c = k % 5,
        q = Math.floor(k / 5),
        x = R[0] + 178 * c + (c && 11),
        y = R[1] + 178 * q + (q && 11);
      {
        const a = {
          x,
          y,
          width: c % 4 ? 178 : 189,
          height: q % 2 ? 178 : 189,
          fill: 'none'
        };
        if (PAL.tileEdge) el(cells, 'rect', {
          ...a,
          stroke: PAL.tileEdge,
          'stroke-width': 3.5 + PAL.ew
        });
        el(cells, 'rect', {
          ...a,
          stroke: PAL.tile,
          'stroke-width': 3.5,
          'stroke-opacity': PAL.to
        })
      }
    }
  }
  const join = v => {
    const e = v * v * (3 - 2 * v);
    fade.setAttribute('opacity', e);
    cells.setAttribute('opacity', 1 - e)
  };
  // one tile
  const one = el(st, 'g'),
    sweep = el(el(defs, 'clipPath', {
      id: 'sweep'
    }), 'rect', {
      x: T[0],
      y: T[1],
      width: 0,
      height: T[2]
    });
  el(one, 'path', {
    d: `M-200,-200H1400V1000H-200ZM${T[0]},${T[1]}v200h200v-200Z`,
    fill: '#fff',
    'fill-opacity': .86
  });
  {
    const g = el(one, 'g', {
      'clip-path': 'url(#sweep)'
    });
    pale(g);
    el(g, 'use', {
      href: '#mk'
    })
  }
  const late = el(one, 'g');
  el(late, 'path', {
    d: `M${T[0]},${T[1]}h200v200h-200ZM${T[0]+11},${T[1]+11}v178h178v-178Z`,
    fill: PAL.tile,
    'fill-opacity': PAL.to < 1 ? PAL.to : .85
  });
  pen(st, late)('rectangle', [T[0] + 11, T[1] + 11, 178, 178], {
    strokeWidth: 2,
    roughness: .3,
    strokeLineDash: [6, 6]
  });
  cpen(st, one, PAL.tileEdge)('rectangle', [...T, 200], {
    stroke: PAL.tile,
    strokeWidth: 4.5,
    roughness: .4
  }).setAttribute('opacity', PAL.to);
  const beam = bar(one, T[1] - 8, T[1] + 208);
  const BL = (() => {
    const [, , b, a] = G['3,2'].m, e = [b[0] - a[0], b[1] - a[1]], L = Math.hypot(...e), t = .41;
    return [a[0] + e[0] * t + e[1] / L * BW / 2, a[1] + e[1] * t - e[0] / L * BW / 2]
  })();
  for (const [t, lx, ly, q, c] of [
      ['field', 250, 338, W(352, 310), PAL.fill],
      ['border line', 532, 364, BL, PAL.line],
      ['neither', 532, 424, W(500, 400), 'var(--ink)']
    ]) {
    const w = t.length * 12 * .58 + 9.6,
      x = lx < 400 ? lx + w : lx;
    el(late, 'path', {
      d: `M${x},${ly-8}L${q}`,
      stroke: '#fff',
      'stroke-width': 7,
      'vector-effect': 'non-scaling-stroke'
    });
    el(late, 'path', {
      d: `M${x},${ly-8}L${q}`,
      stroke: c,
      'stroke-width': 3.5,
      'vector-effect': 'non-scaling-stroke'
    });
    el(late, 'circle', {
      cx: q[0],
      cy: q[1],
      r: 3.4,
      fill: c,
      stroke: '#fff',
      'stroke-width': 1
    });
    label(late, lx, ly, t, 12, c, c === INK ? '#fff' : on(c))
  }
  const scan = v => {
    sweep.setAttribute('width', T[2] * v);
    beam.setAttribute('transform', `translate(${T[0]+T[2]*v},0)`);
    beam.style.display = v > 0 && v < 1 ? '' : 'none';
    late.style.display = v < 1 ? 'none' : ''
  };
  const split = el(st, 'g'),
    rub = [];
  pale(split, .55);
  const worn = (id, d) => {
    const g = el(split, 'g'),
      mk = k => el(defs, 'mask', {
        id: id + k,
        maskUnits: 'userSpaceOnUse',
        x: 0,
        y: 0,
        width: 1200,
        height: 760
      }),
      j = {
        'stroke-linejoin': 'round'
      };
    const a = mk('f'),
      b = mk('b'),
      f = el(g, 'g', {
        mask: `url(#${id}f)`
      });
    el(f, 'path', {
      d,
      fill: '#fff',
      'fill-opacity': .5
    });
    el(f, 'path', {
      d,
      fill: PAL.fill,
      'fill-opacity': PAL.fa
    });
    if (PAL.sep) {
      const c = mk('s');
      el(g, 'path', {
        d,
        fill: PAL.sep,
        mask: `url(#${id}s)`
      });
      rub.push([el(c, 'path', {
        d,
        fill: 'none',
        stroke: '#fff',
        ...j
      }), BW + SW], [el(c, 'path', {
        d,
        fill: 'none',
        stroke: '#000',
        ...j
      }), 0])
    }
    el(g, 'path', {
      d,
      fill: PAL.line,
      mask: `url(#${id}b)`
    });
    if (PAL.out) {
      const c = mk('o');
      el(g, 'path', {
        d,
        fill: PAL.out,
        mask: `url(#${id}o)`
      });
      rub.push([el(c, 'path', {
        d,
        fill: 'none',
        stroke: '#fff',
        ...j
      }), SW], [el(c, 'path', {
        d,
        fill: 'none',
        stroke: '#000',
        ...j
      }), 0])
    }
    rub.push([el(a, 'path', {
      d,
      fill: '#fff',
      stroke: '#000',
      ...j
    }), 0], [el(b, 'path', {
      d,
      fill: 'none',
      stroke: '#fff',
      ...j
    }), BW], [el(b, 'path', {
      d,
      fill: 'none',
      stroke: '#000',
      ...j
    }), 0]);
    return g
  };
  const gJ = worn('mj', joint),
    gA = worn('ma', G['2,1'].d),
    gB = worn('mb', G['3,1'].d);
  const knife = v => {
    const r = 26 * (v < 50 ? v : 100 - v) / 50,
      two = v >= 50;
    gJ.style.display = two ? 'none' : '';
    gA.style.display = gB.style.display = two ? '' : 'none';
    for (const [p, w] of rub) p.setAttribute('stroke-width', 2 * (r + w));
    const b = Math.hypot(mix(A[1], A[2], lo)[0] - mix(A[1], A[2], hi)[0], mix(A[1], A[2], lo)[1] - mix(A[1], A[2], hi)[1]) / 2;
    $('n').textContent = two || r > b ? '2 fields' : '1 field'
  };
  const back = el(st, 'g');
  const inner = near.filter(f => f.m.every(q => q[0] > R[0] && q[0] < R[0] + R[2] && q[1] > R[1] && q[1] < R[1] + R[3]));
  // the Map step: soft shapes turn into outlines; from the known corner of the area, zoom on one field and give its corners latitude and longitude
  const cL = el(el(defs, 'clipPath', {
      id: 'mapL'
    }), 'rect', {
      x: -200,
      y: -200,
      width: 0,
      height: 1400
    }),
    cR = el(el(defs, 'clipPath', {
      id: 'mapR'
    }), 'rect', {
      x: -200,
      y: -200,
      width: 1800,
      height: 1400
    });
  const soft = el(el(back, 'g', {
    'clip-path': 'url(#area)'
  }), 'g', {
    'clip-path': 'url(#mapR)'
  });
  pale(soft);
  near.forEach(f => tint(f.d, soft));
  {
    const g = el(el(back, 'g', {
        'clip-path': 'url(#area)'
      }), 'g', {
        'clip-path': 'url(#mapL)'
      }),
      s = cpen(st, g, PAL.out);
    near.forEach(f => {
      f.o = el(g, 'path', {
        d: D(f.m),
        fill: '#fff',
        'fill-opacity': .35
      });
      s('path', [D(f.m)], {
        stroke: PAL.line,
        strokeWidth: 4,
        roughness: .5
      });
      f.m.map(q => el(g, 'circle', {
        cx: q[0],
        cy: q[1],
        r: 5,
        fill: '#fff',
        stroke: PAL.out || PAL.line,
        'stroke-width': 3
      }));
      if (inner.includes(f)) {
        const h = el(g, 'path', {
          d: D(f.m),
          fill: 'transparent',
          style: 'cursor:pointer'
        });
        h.onclick = () => pick(inner.indexOf(f))
      }
    });
    veil(back);
    cpen(st, back, PAL.boxEdge)('rectangle', R, {
      stroke: PAL.box,
      strokeWidth: 4,
      roughness: .6
    })
  }
  const beam2 = bar(back, R[1], R[1] + R[3]);
  const note = el(back, 'g', {
    'pointer-events': 'none'
  });
  let at = -1,
    part;
  const sm = t => t * t * (3 - 2 * t),
    io = t => t < .5 ? 4 * t ** 3 : 1 - ((2 - 2 * t) ** 3) / 2;
  const view = f => {
    const xs = f.m.map(q => q[0]),
      ys = f.m.map(q => q[1]);
    let w = 300,
      v;
    for (let r = 0; r < 8; r++) {
      const s = w / 33,
        x0 = Math.min(...xs) - 6.44 * s - 16,
        x1 = Math.max(...xs) + 6.44 * s + 16,
        y0 = Math.min(...ys) - 1.3 * s - 16,
        y1 = Math.max(...ys) + 1.3 * s + 16;
      w = Math.max(x1 - x0, (y1 - y0) * 1200 / 760);
      v = [(x0 + x1 - w) / 2, (y0 + y1) / 2 - w * 380 / 1200, w, w * 760 / 1200]
    }
    return v
  };
  const lerpV = (a, to, e) => {
    const w = a[2] * (to[2] / a[2]) ** e,
      q = a[2] === to[2] ? e : (w - a[2]) / (to[2] - a[2]);
    return [a[0] + (to[0] - a[0]) * q, a[1] + (to[1] - a[1]) * q, w, a[3] + (to[3] - a[3]) * q]
  };
  const build = n => {
    at = n;
    note.textContent = '';
    const f = inner[n],
      Q = f.m,
      q = Q[0];
    const gl = [
      ['#fff', 8, ''],
      [INK, 3, '10 8']
    ].map(([c, w, d]) => el(note, 'path', {
      fill: 'none',
      stroke: c,
      'stroke-width': w,
      'stroke-dasharray': d,
      'stroke-linecap': 'round',
      'vector-effect': 'non-scaling-stroke'
    }));
    const kc = el(note, 'g'),
      kd = el(kc, 'circle', {
        cx: R[0],
        cy: R[1],
        r: 11,
        fill: PAL.box,
        stroke: '#fff',
        'stroke-width': 3
      }),
      kl = el(kc, 'g');
    label(kl, R[0] + 18, R[1] + 54, ll(R[0], R[1]), 28);
    const V = view(f),
      FS = V[2] / 33,
      LW = 5.44 * FS,
      h = 2.55 * FS,
      pts = Q.map((v, j) => {
        const g = el(note, 'g'),
          x = j === 0 || j === 3 ? v[0] - FS - LW : v[0] + FS,
          y = v[1] - h / 2;
        el(g, 'rect', {
          x,
          y,
          width: LW,
          height: h,
          fill: DARK,
          rx: FS * .25
        });
        return {
          g,
          v,
          t: [1.15, 2.2].map(b => el(g, 'text', {
            x: x + FS * .4,
            y: y + b * FS,
            'font-size': FS,
            'font-weight': 800,
            fill: '#fff'
          }))
        }
      });
    pts.forEach(P => P.d = el(note, 'circle', {
      cx: P.v[0],
      cy: P.v[1],
      r: FS * .46,
      fill: DARK,
      stroke: '#fff',
      'stroke-width': FS * .19
    }));
    part = {
      f,
      gl,
      kc,
      kd,
      kl,
      pts,
      L: [
        [R[0], R[1]],
        [q[0], R[1]], q
      ],
      V,
      FS
    }
  };
  const cl = v => Math.min(1, Math.max(0, v)),
    ZF = 2; // ZF = the field the Map step zooms on: green on its left and the river on its right, so the highlight stands out (V.K. 12-18)
  // phases: a = shapes become outlines, b = the known corner of the area, g = the guide to the field, z = zoom on the field, p = its 4 corners get coordinates
  const mapAt = (k, n = ZF, cam = true) => {
    if (n !== at) build(n);
    const a = cl(k / .22),
      b = cl((k - .24) / .12),
      g = cl((k - .36) / .12),
      z = cl((k - .46) / .22),
      p = cl((k - .7) / .3),
      {
        f,
        gl,
        kc,
        kd,
        kl,
        pts,
        L,
        V,
        FS
      } = part;
    const X = R[0] - 6 + a * (R[2] + 12);
    cL.setAttribute('width', X + 200);
    cR.setAttribute('x', X);
    beam2.setAttribute('transform', `translate(${X},0)`);
    beam2.style.display = a > 0 && a < 1 ? '' : 'none';
    near.forEach(q => {
      q.o.setAttribute('fill', '#fff');
      q.o.setAttribute('fill-opacity', .35)
    });
    if (z > 0) {
      const e = sm(z);
      f.o.setAttribute('fill', `color-mix(in srgb,${PAL.fill} ${Math.round(80*e)}%,#fff)`);
      f.o.setAttribute('fill-opacity', .35 + .53 * e)
    }
    kc.style.display = b > 0 ? '' : 'none';
    kc.setAttribute('opacity', 1 - sm(z));
    kd.setAttribute('r', 11 * (1 + .6 * Math.sin(Math.PI * b)));
    kl.setAttribute('opacity', sm(cl((b - .3) / .7)));
    const l1 = Math.abs(L[1][0] - L[0][0]),
      l2 = Math.abs(L[2][1] - L[1][1]),
      d = sm(g) * (l1 + l2),
      e = d <= l1 ? [L[0][0] + Math.sign(L[1][0] - L[0][0]) * d, L[0][1]] : [L[1][0], L[1][1] + Math.sign(L[2][1] - L[1][1]) * (d - l1)];
    gl.forEach(q => q.setAttribute('d', g > 0 ? `M${L[0]}L${d<=l1?e:L[1]+'L'+e}` : ''));
    if (cam && z > 0) {
      cancelAnimationFrame(raf);
      cur = lerpV(area, V, io(z));
      st.setAttribute('viewBox', cur.join(' '))
    }
    pts.forEach((P, j) => {
      const t = cl(p * 4 - j),
        e = sm(t);
      P.g.style.display = P.d.style.display = t > 0 ? '' : 'none';
      P.d.setAttribute('r', FS * .46 * (1 + .6 * Math.sin(Math.PI * cl(t * 1.6))));
      P.g.setAttribute('opacity', sm(cl(t * 3)));
      ll(R[0] + (P.v[0] - R[0]) * e, R[1] + (P.v[1] - R[1]) * e).split(', ').forEach((c, i) => P.t[i].textContent = c)
    })
  };
  const pick = n => {
    if (i !== 5) return;
    cancelAnimationFrame(raf2);
    mapAt(1, n, false);
    fly(part.V, 700)
  };
  const why = el(st, 'g'),
    WV = view(inner[ZF]);
  let whyAt = () => {}; // the Why step (V.K. 12-18) stays on the Map step's field and camera WV; its dots live in the Map group, drawn at the end of the script
  // steps
  const full = [0, 0, 1200, 760],
    area = [116, 72, 980, 620.7],
    duo = (() => {
      const c = mix(mix(A[0], Bq[1], .5), mix(A[3], Bq[2], .5), .5);
      return [c[0] - 190, c[1] - 120.3, 380, 240.7]
    })();
  const S = [
    ['Place', 'Pick a place on the map', 'The input is a rectangle: the coordinates of two corners. The program gets the satellite images by itself.', full, place],
    ['Tiles', 'Cut it into tiles', 'The area is too big for one look, so it is cut into small squares. The ' + PAL.ts + ' strips show where they overlap.', area, tiles],
    ['Model', 'Look at one tile', 'The model looks at one tile at a time. For every pixel it says: field, border line, or neither, like this road. The ' + PAL.tn + ' edge is cut off.', [T[0] - 99, T[1] - 26, 398, 252], one],
    ['Fields', 'Put the tiles together', 'Every tile goes through the model in the same way. Then the parts are joined, and a field that was cut by a tile is whole again.', area, marks],
    ['Split', 'One field or two?', 'When the border line has a gap, two fields come out as one. So each shape is shrunk. If it breaks in two, these are two fields, and each one grows back alone.', duo, split],
    ['Map', 'Put the borders back on the map', 'Each field becomes a simple outline. The corners of the area are known, so every corner of a field gets its latitude and longitude. Now other algorithms can use it. Tap a field to see its corners.', area, back],
    ['Why', 'Why find the fields?', 'The growing conditions on a farm are predicted from satellite sensor data. With its borders, each field uses only its own data: not the river, the ground or the fields next to it.', WV, why]
  ];
  S.more = [0, 1000, 1500, 1000, 1000, 3500, 1000]; // V.K.: +1 s on every step after Place, Model +0.5 s more; the Map step also has its own animation (corner, zoom, points)
  let i = 0,
    cur = [...full],
    raf, raf2;
  const still = matchMedia('(prefers-reduced-motion:reduce)');
  const fly = (to, dur = 900) => {
    cancelAnimationFrame(raf);
    const a = [...cur],
      t0 = performance.now(),
      T = still.matches ? 1 : dur;
    const f = t => {
      const k = Math.min(1, Math.max(0, (t - t0) / T)),
        e = k < .5 ? 4 * k ** 3 : 1 - ((2 - 2 * k) ** 3) / 2,
        w = a[2] * (to[2] / a[2]) ** e,
        q = a[2] === to[2] ? e : (w - a[2]) / (to[2] - a[2]);
      cur = [a[0] + (to[0] - a[0]) * q, a[1] + (to[1] - a[1]) * q, w, a[3] + (to[3] - a[3]) * q];
      st.setAttribute('viewBox', cur.join(' '));
      if (k < 1) raf = requestAnimationFrame(f)
    };
    raf = requestAnimationFrame(f)
  };
  const play = (ms, fn, wait = 900) => {
    cancelAnimationFrame(raf2);
    fn(0);
    const t0 = performance.now() + wait;
    const f = t => {
      const k = still.matches ? 1 : Math.min(1, Math.max(0, (t - t0) / ms));
      fn(k);
      if (k < 1) raf2 = requestAnimationFrame(f)
    };
    raf2 = requestAnimationFrame(f)
  };
  $('cut').oninput = e => {
    cancelAnimationFrame(raf2);
    knife(+e.target.value)
  };
  $('steps').innerHTML = S.map((s, n) => `<button id="s${n}">${s[0]}</button>`).join('');
  const text = n => {
    const s = S[n];
    $('say').innerHTML = `<h3>${s[1]}</h3><p>${s[2]}</p>`;
    S.forEach((_, k) => $('s' + k).setAttribute('aria-pressed', k === n));
    $('knife').hidden = n !== 4;
    $('count').textContent = `Step ${n+1} of ${S.length}`
  };
  let first = true;
  const show = n => {
    i = n;
    cancelAnimationFrame(raf2);
    const s = S[n];
    text(n);
    S.forEach((q, k) => {
      const g = q[4].style,
        on = k === n || n === 6 && k === 5;
      g.transition = first || still.matches ? 'none' : on ? 'opacity .6s ease,visibility 0s' : 'opacity .6s ease,visibility 0s .6s';
      g.opacity = on ? 1 : 0;
      g.visibility = on ? 'visible' : 'hidden'
    });
    first = false;
    const a = gap(S, n),
      more = n >= 2;
    if (n === 2) play(a - 900, scan);
    if (n === 3) play(a - 900, join);
    if (n === 4) play(a - 900, k => {
      $('cut').value = k * 100;
      knife(k * 100)
    });
    if (n === 5) play(a - 900, k => mapAt(k, ZF));
    if (n === 6) {
      mapAt(1, ZF, false);
      play(a - 900, whyAt)
    } else whyAt(0);
    fly(s[3], more ? 900 : a)
  };
  S.forEach((_, k) => $('s' + k).onclick = () => show(k));
  knife(0);
  show(0);
  walk({
    S,
    text,
    show,
    step: () => i
  });
  // sensor dots
  const cx = document.createElement('canvas').getContext('2d'),
    P = F.map(f => new Path2D(D(f.p))),
    hit = (x, y) => P.some(q => cx.isPointInPath(q, x, y));
  const heat = (x, y) => {
    const v = Math.sin(x / 170 + 1) + Math.sin(y / 120 + x / 400) + .5 * Math.sin((x + y) / 60);
    return v > .75 ? '#2e9e5b' : v > -.35 ? '#f2b92e' : '#e0533a'
  };
  for (const id of ['all', 'only']) {
    const N = 60,
      M = 38,
      q = 20;
    let s = '';
    for (let r = 0; r < M; r++)
      for (let c = 0; c < N; c++) {
        const x = (c + .5) * q,
          y = (r + .5) * q,
          f = id === 'all' || hit(x, y);
        s += `<circle cx="${x}" cy="${y}" r="${f?8:3}" fill="${f?heat(x,y):'#c9c9d2'}"/>`
      }
    $(id).setAttribute('viewBox', '0 0 1200 760');
    $(id).innerHTML = s;
    (id === 'only' ? F.map(f => f.p) : [river, road, ...HS]).forEach(q => el($(id), 'path', {
      d: D(q),
      fill: 'none',
      stroke: 'var(--ink)',
      'stroke-width': id === 'only' ? 3 : 5
    }))
  }
  // small pictures
  const small = (id, v) => {
    const g = $(id);
    g.setAttribute('viewBox', v.join(' '));
    el(g, 'use', {
      href: '#sc'
    });
    el(g, 'rect', {
      x: v[0],
      y: v[1],
      width: v[2],
      height: v[3],
      fill: '#fff',
      'fill-opacity': .45
    });
    return g
  };
  const four = ['1,4', '2,4', '1,5', '2,5'].map(k => G[k]),
    vf = [118, 536, 372, 235.6];
  {
    const g = small('melt', vf);
    const m = el(g, 'mask', {
      id: 'one',
      maskUnits: 'userSpaceOnUse',
      x: 0,
      y: 0,
      width: 1200,
      height: 900
    });
    four.forEach(f => el(m, 'path', {
      d: f.d,
      fill: '#fff',
      stroke: '#fff',
      'stroke-width': 36,
      'stroke-linejoin': 'round'
    }));
    const Q = four.flatMap(f => f.p),
      mid = Object.fromEntries(['cx', 'cy'].map((k, i) => [k, Q.reduce((s, q) => s + q[i], 0) / Q.length]));
    el(m, 'circle', {
      ...mid,
      r: 24,
      fill: '#fff'
    });
    const e = el(g, 'mask', {
      id: 'rim',
      maskUnits: 'userSpaceOnUse',
      x: 0,
      y: 0,
      width: 1200,
      height: 900
    });
    for (const [c, w] of [
        ['#fff', 42],
        ['#000', 36]
      ]) four.forEach(f => el(e, 'path', {
      d: f.d,
      fill: c,
      stroke: c,
      'stroke-width': w,
      'stroke-linejoin': 'round'
    }));
    el(e, 'circle', {
      ...mid,
      r: 24,
      fill: '#000'
    });
    el(g, 'rect', {
      x: 0,
      y: 400,
      width: 1200,
      height: 500,
      fill: PAL.fill,
      mask: 'url(#rim)'
    });
    const w = el(g, 'g', {
      mask: 'url(#one)'
    });
    el(w, 'rect', {
      x: 0,
      y: 400,
      width: 1200,
      height: 500,
      fill: '#fff',
      'fill-opacity': .5
    });
    el(w, 'rect', {
      x: 0,
      y: 400,
      width: 1200,
      height: 500,
      fill: PAL.fill,
      'fill-opacity': PAL.fa
    })
  } {
    const g = small('ring', vf);
    four.forEach(f => tint(f.d, g))
  }
  const C = G['2,2'],
    vt = [206, 232, 312, 197.6],
    sx = 352;
  for (const id of ['side', 'over']) {
    const g = small(id, vt),
      m = el(g, 'g');
    tint(C.d, m);
    if (id === 'side') {
      const k = el(g, 'mask', {
        id: 'gap',
        maskUnits: 'userSpaceOnUse',
        x: 0,
        y: 0,
        width: 1200,
        height: 900
      });
      el(k, 'rect', {
        width: 1200,
        height: 900,
        fill: '#fff'
      });
      el(k, 'path', {
        d: `M${sx-14},230L${sx-26},285L${sx-9},312L${sx-31},345L${sx-12},372L${sx-20},430H${sx+16}L${sx+31},368L${sx+10},340L${sx+27},308L${sx+12},280L${sx+22},230Z`,
        fill: '#000'
      });
      m.setAttribute('mask', 'url(#gap)');
      pen(g, g)('line', [sx, 200, sx, 460], {
        strokeWidth: 3.5,
        roughness: .4
      })
    } else {
      el(g, 'rect', {
        x: sx - 16,
        y: 200,
        width: 32,
        height: 260,
        fill: PAL.tile,
        'fill-opacity': PAL.ta
      });
      for (const x of [sx - 16, sx + 16]) pen(g, g)('line', [x, 200, x, 460], {
        strokeWidth: 3,
        roughness: .4
      })
    }
  }
  // the Why step (V.K. 12-18: focus on the Map step's field, no data anywhere else): the camera goes closer, the coordinate labels give way, the rest of the map turns pale, and only this field gets its sensor data
  whyAt = (() => {
    const f = inner[ZF],
      P = f.m,
      g = el(back, 'g', {
        'pointer-events': 'none'
      });
    back.insertBefore(g, note); // under the corner points
    const xs = P.map(q => q[0]),
      ys = P.map(q => q[1]),
      X0 = Math.min(...xs),
      X1 = Math.max(...xs),
      Y0 = Math.min(...ys),
      Y1 = Math.max(...ys),
      H = Y1 - Y0 + 20,
      W2 = H * 1200 / 760,
      Z = [(X0 + X1 - W2) / 2, (Y0 + Y1 - H) / 2, W2, H]; // the field fills the height
    const mk = el(defs, 'mask', {
      id: 'whyM',
      maskUnits: 'userSpaceOnUse',
      x: 0,
      y: 0,
      width: 1200,
      height: 760
    });
    el(mk, 'rect', {
      width: 1200,
      height: 760,
      fill: '#fff'
    });
    el(mk, 'path', {
      d: D(P),
      fill: '#000',
      stroke: '#000',
      'stroke-width': 10
    });
    const fog = el(g, 'rect', {
        width: 1200,
        height: 760,
        fill: '#fff',
        'fill-opacity': 0,
        mask: 'url(#whyM)'
      }),
      sw = el(el(defs, 'clipPath', {
        id: 'whyC'
      }), 'rect', {
        x: X0 - 10,
        y: Y0 - 10,
        width: 0,
        height: Y1 - Y0 + 20
      }),
      d = el(g, 'g', {
        'clip-path': 'url(#whyC)'
      });
    const w = Math.hypot(P[1][0] - P[0][0], P[1][1] - P[0][1]),
      h = Math.hypot(P[3][0] - P[0][0], P[3][1] - P[0][1]),
      n = Math.max(1, Math.round((w - 28) / 20)),
      m = Math.max(1, Math.round((h - 28) / 20)); // dots follow the field, 14 units inside its outline
    for (let c = 0; c <= n; c++)
      for (let r = 0; r <= m; r++) {
        const u = (14 + (w - 28) * c / n) / w,
          v = (14 + (h - 28) * r / m) / h,
          [x, y] = [0, 1].map(k => (P[0][k] * (1 - u) + P[1][k] * u) * (1 - v) + (P[3][k] * (1 - u) + P[2][k] * u) * v);
        el(d, 'circle', {
          cx: x,
          cy: y,
          r: 7,
          fill: c >= n - 1 && r >= m - 1 ? '#e0533a' : c >= n - 2 && r >= m - 2 ? '#f2b92e' : '#2e9e5b',
          stroke: '#fff',
          'stroke-width': 1.5
        })
      } // V.K.: mostly green, a little yellow, a 2 by 2 block of red in one corner
    const beam = bar(g, Y0 - 8, Y1 + 8);
    // z = closer, a = the data sweeps over the field
    return k => {
      const z = cl(k / .3),
        a = cl((k - .36) / .5),
        X = X0 - 10 + a * (X1 - X0 + 20);
      sw.setAttribute('width', X - X0 + 10);
      beam.setAttribute('transform', `translate(${X},0)`);
      beam.style.display = a > 0 && a < 1 ? '' : 'none';
      fog.setAttribute('fill-opacity', .55 * sm(z));
      if (part)[...part.pts.map(q => q.g), ...part.gl].forEach(q => q.setAttribute('opacity', 1 - sm(cl(z * 1.6))));
      if (z > 0) {
        cancelAnimationFrame(raf);
        cur = lerpV(WV, Z, io(z));
        st.setAttribute('viewBox', cur.join(' '))
      }
    }
  })();
  whyAt(0); // labels and the dashed guide give way
}
