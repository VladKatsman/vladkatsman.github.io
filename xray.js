// X-ray page (xray.html): the walkthrough and the pictures. Needs rough.js, site.js and walk.js.
{
  let seed = 610;
  // sd: an own seed counter, so a drawing that is drawn again keeps its hand-drawn lines
  // ns = false: the lines scale with the drawing (the X-rays are pictures, so they scale like one)
  const pen = (svg, g, sd, ns = true) => {
    const r = rough.svg(svg);
    return (m, args, o = {}) => {
      const n = r[m](...args, {
        stroke: INK,
        strokeWidth: 2.4,
        roughness: 1.1,
        bowing: 1,
        fillStyle: 'solid',
        seed: sd ? sd.n++ : seed++,
        preserveVertices: true,
        ...o
      });
      if (ns) n.querySelectorAll('path').forEach(q => q.setAttribute('vector-effect', 'non-scaling-stroke'));
      g.append(n);
      return n
    }
  };
  const MARK = 'var(--mark)',
    MARK2 = 'var(--mark2)',
    GREEN = '#0a8a56',
    SOFT = '#4a4650',
    GREY = '#a7a3ad',
    BAR = '#e6e3ea';
  // X-ray colors: film, soft tissue, air in the lungs, organs, liver, bone, gas in the gut, the spot
  const FILM = '#1d222c',
    BODY = '#4a5263',
    AIR = '#2b313c',
    ORG = '#7b8597',
    LIV = '#5d6676',
    BONE = '#eef1f6',
    GAS = '#252a35',
    SPOT = '#d9dee6',
    EDGE = '#97a1b2';
  // body regions: neck, chest, belly
  const RC = ['#c9a6ff', '#5fe0c8', '#ffd53d'],
    RN = ['Neck', 'Chest', 'Belly'];
  const word = (g, x, y, t, f, c = INK, a = 'middle', w = 800) => {
    const e = el(g, 'text', {
      x,
      y,
      'font-size': f,
      'font-weight': w,
      fill: c,
      'text-anchor': a
    });
    e.textContent = t;
    return e
  };
  const pillW = (t, f) => t.length * f * .6 + f * 1.1;
  // a label: centered on x, text baseline at y
  const pill = (g, x, y, t, f, c, tc = '#fff') => {
    const w = pillW(t, f);
    el(g, 'rect', {
      x: x - w / 2,
      y: y - f * 1.1,
      width: w,
      height: f * 1.5,
      rx: f * .3,
      fill: c,
      stroke: '#fff',
      'stroke-width': 3,
      'vector-effect': 'non-scaling-stroke'
    });
    word(g, x, y, t, f, tc);
    return w
  };
  const line = (g, a, b, c = INK, w = 2.4, o = {}) => el(g, 'line', {
    x1: a[0],
    y1: a[1],
    x2: b[0],
    y2: b[1],
    stroke: c,
    'stroke-width': w,
    'stroke-linecap': 'round',
    'vector-effect': 'non-scaling-stroke',
    ...o
  });
  // a path that can be drawn on: set its strokeDashoffset from 1 (hidden) to 0 (drawn)
  const drawn = (g, d, c = INK, w = 2.6, o = {}) => el(g, 'path', {
    d,
    fill: 'none',
    stroke: c,
    'stroke-width': w,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    pathLength: 1,
    'stroke-dasharray': '1 2',
    'vector-effect': 'non-scaling-stroke',
    ...o
  });
  const shape = (g, d, fill, o = {}) => el(g, 'path', {
    d,
    fill,
    ...o
  });
  const oval = (g, cx, cy, rx, ry, fill, rot = 0, o = {}) => el(g, 'ellipse', {
    cx,
    cy,
    rx,
    ry,
    fill,
    transform: `rotate(${rot} ${cx} ${cy})`,
    ...o
  });

  // ---------- The five X-rays of one dog ----------
  // Each is drawn in its own frame: side views 400 x 290 (head to the left, back at the top),
  // views from above 290 x 400 (head at the top). The spot is a small round shadow in the lung.
  const LAT = [400, 290],
    TOP = [290, 400];
  const BODIES = {
    chestSide: 'M0,62C80,48 250,44 400,58L400,250C330,262 250,272 180,266C140,262 122,264 118,290L72,290C74,250 50,190 0,160Z',
    chestTop: 'M44,0C34,110 30,260 46,400L244,400C260,260 256,110 246,0Z',
    bellySide: 'M0,58C120,48 290,56 400,84L400,178C382,220 356,250 336,290L282,290C272,262 240,252 200,252C120,252 60,248 0,238Z',
    bellyTop: 'M52,0C42,120 40,250 58,330L82,400L208,400L232,330C250,250 248,120 238,0Z'
  };
  // the regions of each X-ray, in its own frame; they are cut to the body's outline
  const REGIONS = {
    chestSide: [
      [0, 'M0,0H84C80,120 86,200 100,290H0Z'],
      [1, 'M84,0H322C304,120 288,200 268,290H100C86,200 80,120 84,0Z'],
      [2, 'M322,0H400V290H268C288,200 304,120 322,0Z']
    ],
    chestTop: [
      [0, 'M0,0H290V30H0Z'],
      [1, 'M0,30H290V316C200,280 90,280 0,316Z'],
      [2, 'M0,316C90,280 200,280 290,316V400H0Z']
    ],
    bellySide: [
      [1, 'M0,0H62C70,120 86,190 98,290H0Z'],
      [2, 'M62,0H400V290H98C86,190 70,120 62,0Z']
    ],
    bellyTop: [
      [1, 'M0,0H290V44C200,84 90,84 0,44Z'],
      [2, 'M0,44C90,84 200,84 290,44V400H0Z']
    ]
  };
  // the spot: in the side views under the 7th vertebra, in the view from above on the side of the letter L
  const SPOTS = {
    chestSide: [258, 150, 9],
    chestSide2: [262, 146, 8],
    chestTop: [200, 204, 9]
  };
  const VSIDE = i => [17 + 27 * i, 71],
    VTOP = j => [145, 15 + 27 * j];
  const rib = (P, d, o = .55, w = 2.4) => P('path', [d], {
    stroke: BONE,
    strokeWidth: w,
    roughness: .8,
    bowing: .6,
    fill: 'none',
    strokeOpacity: o
  });
  const outline = (P, d) => P('path', [d], {
    stroke: EDGE,
    strokeWidth: 1.4,
    roughness: .7,
    fill: 'none'
  });
  const spot = (g, s) => {
    oval(g, s[0], s[1], s[2] + 5, s[2] + 5, SPOT, 0, {
      opacity: .3
    });
    oval(g, s[0], s[1], s[2], s[2], SPOT)
  };
  const DRAW = {
    chestSide: (g, P, s) => {
      shape(g, BODIES.chestSide, BODY);
      outline(P, BODIES.chestSide);
      shape(g, 'M318,92C300,150 290,200 270,240L400,250L400,62C370,62 340,70 318,92Z', LIV);
      const lung = 'M88,96C140,80 260,78 318,92C300,150 290,200 270,240C220,252 150,250 110,236C92,200 84,140 88,96Z';
      shape(g, lung, AIR);
      outline(P, lung);
      el(g, 'path', {
        d: 'M0,98Q80,112 150,142',
        fill: 'none',
        stroke: AIR,
        'stroke-width': 11,
        'stroke-linecap': 'round'
      });
      oval(g, 175, 185, 58, 66, ORG, -20);
      P('ellipse', [175, 185, 116, 132], {
        stroke: EDGE,
        strokeWidth: 1.4,
        roughness: .7,
        fill: 'none'
      });
      shape(g, 'M66,70L112,66L94,176Z', BONE, {
        opacity: .25
      });
      el(g, 'path', {
        d: 'M88,168L106,290',
        stroke: BONE,
        'stroke-width': 13,
        'stroke-opacity': .7,
        'stroke-linecap': 'round'
      });
      for (let i = 0; i < 10; i++) {
        const x = 96 + i * 24;
        rib(P, `M${x},80C${x+14},140 ${x-6},205 ${x-30},248`)
      }
      for (let i = 0; i < 7; i++) el(g, 'rect', {
        x: 112 + i * 22,
        y: 252,
        width: 16,
        height: 7,
        rx: 3,
        fill: BONE,
        opacity: .75
      });
      for (let i = 0; i < 15; i++) {
        const [x, y] = VSIDE(i);
        el(g, 'rect', {
          x: x - 11,
          y: y - 7,
          width: 22,
          height: 14,
          rx: 4,
          fill: BONE,
          opacity: .92
        })
      }
      spot(g, s)
    },
    chestTop: (g, P, s) => {
      shape(g, BODIES.chestTop, BODY);
      outline(P, BODIES.chestTop);
      shape(g, 'M46,316C96,286 194,286 244,316L246,400L46,400Z', LIV);
      for (const d of ['M136,34C92,40 62,140 64,300C92,322 124,312 138,292Z', 'M154,34C198,40 228,140 226,300C198,322 166,312 152,292Z']) {
        shape(g, d, AIR);
        outline(P, d)
      }
      oval(g, 140, 222, 50, 74, ORG, 12);
      for (let j = 1; j < 10; j++) {
        const y = 40 + j * 26;
        rib(P, `M138,${y}C110,${y-4} 76,${y+12} 58,${y+44}`);
        rib(P, `M152,${y}C180,${y-4} 214,${y+12} 232,${y+44}`)
      }
      for (let j = 0; j < 15; j++) {
        const [x, y] = VTOP(j);
        el(g, 'rect', {
          x: x - 8,
          y: y - 11,
          width: 16,
          height: 22,
          rx: 4,
          fill: BONE,
          opacity: .92
        })
      }
      spot(g, s);
      // the metal side letter: L
      el(g, 'rect', {
        x: 236,
        y: 14,
        width: 40,
        height: 40,
        rx: 5,
        fill: BONE
      });
      word(g, 256, 46, 'L', 32, FILM)
    },
    bellySide: (g, P) => {
      shape(g, BODIES.bellySide, BODY);
      outline(P, BODIES.bellySide);
      shape(g, 'M0,74C34,74 52,92 58,124C40,132 18,130 0,126Z', AIR);
      shape(g, 'M0,128C24,130 48,124 60,128C74,160 86,200 96,240L0,238Z', LIV);
      for (let i = 0; i < 3; i++) {
        const x = 14 + i * 22;
        rib(P, `M${x},72C${x+10},120 ${x-4},170 ${x-20},214`)
      }
      oval(g, 104, 116, 24, 16, GAS);
      oval(g, 176, 100, 26, 13, ORG, 8);
      oval(g, 214, 116, 26, 13, ORG, 8);
      for (const [x, y, r] of [[136, 184, 14], [172, 166, 12], [206, 200, 15], [244, 176, 13], [262, 214, 12], [180, 214, 11], [228, 146, 10]]) {
        oval(g, x, y, r, r, GAS);
        P('circle', [x, y, 2 * r], {
          stroke: EDGE,
          strokeWidth: 1.3,
          roughness: .6,
          fill: 'none'
        })
      }
      oval(g, 322, 206, 32, 24, ORG);
      for (let i = 0; i < 13; i++) el(g, 'rect', {
        x: 6 + i * 30,
        y: 56 + i * 1.6,
        width: 25,
        height: 16,
        rx: 4,
        fill: BONE,
        opacity: .92
      });
      shape(g, 'M326,92L400,104L400,156L350,146Z', BONE, {
        opacity: .5
      });
      el(g, 'path', {
        d: 'M372,150L344,290',
        stroke: BONE,
        'stroke-width': 13,
        'stroke-opacity': .7,
        'stroke-linecap': 'round'
      })
    },
    bellyTop: (g, P) => {
      shape(g, BODIES.bellyTop, BODY);
      outline(P, BODIES.bellyTop);
      shape(g, 'M58,0C66,22 96,34 128,40L128,0Z', AIR);
      shape(g, 'M232,0C224,22 194,34 162,40L162,0Z', AIR);
      shape(g, 'M50,40C100,82 190,82 240,40L242,92C190,112 100,112 48,92Z', LIV);
      for (let j = 0; j < 3; j++) {
        const y = 8 + j * 22;
        rib(P, `M138,${y}C114,${y+2} 84,${y+18} 66,${y+40}`);
        rib(P, `M152,${y}C176,${y+2} 206,${y+18} 224,${y+40}`)
      }
      oval(g, 104, 132, 17, 28, ORG, -8);
      oval(g, 186, 144, 17, 28, ORG, 8);
      for (const [x, y, r] of [[108, 200, 15], [156, 188, 13], [196, 226, 16], [122, 252, 14], [170, 262, 15], [92, 232, 10], [206, 180, 11]]) {
        oval(g, x, y, r, r, GAS);
        P('circle', [x, y, 2 * r], {
          stroke: EDGE,
          strokeWidth: 1.3,
          roughness: .6,
          fill: 'none'
        })
      }
      oval(g, 145, 322, 30, 22, ORG);
      for (let j = 0; j < 12; j++) {
        const [x, y] = VTOP(j);
        el(g, 'rect', {
          x: x - 8,
          y: y - 11,
          width: 16,
          height: 22,
          rx: 4,
          fill: BONE,
          opacity: .92
        })
      }
      shape(g, 'M66,322L128,334L122,384L80,372Z', BONE, {
        opacity: .5
      });
      shape(g, 'M224,322L162,334L168,384L210,372Z', BONE, {
        opacity: .5
      });
      for (const d of ['M92,372L78,400', 'M198,372L212,400']) el(g, 'path', {
        d,
        stroke: BONE,
        'stroke-width': 12,
        'stroke-opacity': .7,
        'stroke-linecap': 'round'
      })
    }
  };

  const st = $('stage'),
    defs = el(st, 'defs'),
    back = el(st, 'g'),
    fog = el(st, 'rect', {
      x: -60,
      y: -60,
      width: 1320,
      height: 880,
      fill: '#fff'
    }),
    front = el(st, 'g'),
    FOG = .95;
  // the soft glow of the model's heat map
  {
    const r = el(defs, 'radialGradient', {
      id: 'xheat'
    });
    [[0, .75], [.45, .45], [1, 0]].forEach(([o, a]) => el(r, 'stop', {
      offset: o,
      'stop-color': '#d4401f',
      'stop-opacity': a
    }))
  }
  // where each X-ray lies in the full view (upright), and how it arrives: turned by rot degrees, mirrored if flip = -1
  const FS = .8,
    F = [
      ['chestSide', 134, 50, 90, 1, 'chestSide'],
      ['chestSide', 484, 50, 0, -1, 'chestSide2'],
      ['chestTop', 834, 6, 180, 1, 'chestTop'],
      ['bellySide', 309, 410, -90, 1],
      ['bellyTop', 659, 366, 90, 1]
    ];
  const films = F.map(([k, x, y, rot, flip, sk], j) => {
    const [W, H] = k.endsWith('Top') ? TOP : LAT,
      w = W * FS,
      h = H * FS,
      o = el(back, 'g'),
      inner = el(o, 'g', {
        transform: `scale(${FS})`
      }),
      a = el(inner, 'g', {
        id: 'xr' + j
      }),
      P = pen(st, a, null, false);
    P('rectangle', [0, 0, W, H], {
      fill: FILM,
      stroke: 'none',
      roughness: .6
    });
    DRAW[k](a, P, SPOTS[sk]);
    // the frame keeps its ink line at every size
    pen(st, a)('rectangle', [0, 0, W, H], {
      strokeWidth: 2.6
    });
    const c = el(defs, 'clipPath', {
      id: 'xclip' + j
    });
    el(c, 'path', {
      d: BODIES[k]
    });
    const reg = el(inner, 'g', {
      'clip-path': `url(#xclip${j})`
    });
    REGIONS[k].forEach(([r, d]) => shape(reg, d, RC[r], {
      opacity: .55
    }));
    return {
      o,
      reg,
      x,
      y,
      w,
      h,
      rot,
      flip
    }
  });
  // e = 0: as it arrived, e = 1: upright
  const pose = (j, e, drop = 0) => {
    const f = films[j],
      sx = f.flip > 0 ? 1 : Math.cos(Math.PI * (1 - e));
    f.o.setAttribute('transform', `translate(${f.x+f.w/2},${f.y+f.h/2-drop}) rotate(${f.rot*(1-e)}) scale(${Math.abs(sx)<.02?.02*Math.sign(sx||1):sx},1) translate(${-f.w/2},${-f.h/2})`)
  };
  // green checks at the corner of each upright X-ray
  const checks = films.map(f => {
    const g = el(back, 'g'),
      c = [f.x + f.w - 2, f.y + f.h - 2];
    el(g, 'circle', {
      cx: c[0],
      cy: c[1],
      r: 26,
      fill: GREEN,
      stroke: '#fff',
      'stroke-width': 3,
      'vector-effect': 'non-scaling-stroke'
    });
    el(g, 'path', {
      d: `M${c[0]-10},${c[1]+1}l7,8l13,-15`,
      fill: 'none',
      stroke: '#fff',
      'stroke-width': 4.4,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'vector-effect': 'non-scaling-stroke'
    });
    g.c = c;
    return g
  });
  // the study's label, left of the lower row
  const tag0 = el(back, 'g');
  word(tag0, 166, 494, 'One study', 42);
  word(tag0, 166, 546, '5 X-rays,', 36, SOFT, 'middle', 700);
  word(tag0, 166, 590, 'one dog', 36, SOFT, 'middle', 700);
  // the region key, right of the lower row
  const key = RN.map((n, r) => {
    const g = el(back, 'g');
    pill(g, 1050, 482 + 76 * r, n, 40, RC[r], INK);
    g.c = [1050, 468 + 76 * r];
    return g
  });

  // ---------- Close-up and Read (front layer, over the white layer) ----------
  const s34 = el(front, 'g'),
    s3film = el(s34, 'g');
  el(s3film, 'use', {
    href: '#xr0',
    transform: `translate(134,50) scale(${FS})`
  });
  pen(st, s3film)('rectangle', [134, 50, 320, 232], {
    strokeWidth: 2.6
  });
  // the lung box, in film 1's own frame, and on the film in the full view
  const LB = [84, 76, 240, 180],
    BW = [134 + LB[0] * FS, 50 + LB[1] * FS, LB[2] * FS, LB[3] * FS];
  const s3box = el(s3film, 'rect', {
    x: BW[0],
    y: BW[1],
    width: BW[2],
    height: BW[3],
    rx: 6,
    fill: 'none',
    stroke: MARK2,
    'stroke-width': 3.4,
    'stroke-dasharray': '10 7',
    'vector-effect': 'non-scaling-stroke'
  });
  const s3lab = el(s34, 'g');
  word(s3lab, 294, 326, 'Whole image', 30, SOFT, 'middle', 700);
  const s3lab2 = el(s34, 'g');
  word(s3lab2, 760, 452, 'Close-up of the lungs', 30, INK);
  // the close-up card: the lung box of film 1 at 2.5 times its size
  const CZ = 2,
    CARD = [520, 40, LB[2] * CZ, LB[3] * CZ],
    card = el(s34, 'g');
  {
    const c = el(defs, 'clipPath', {
      id: 'xcard'
    });
    el(c, 'rect', {
      x: CARD[0],
      y: CARD[1],
      width: CARD[2],
      height: CARD[3]
    });
    const cin = el(card, 'g', {
      'clip-path': 'url(#xcard)'
    });
    el(cin, 'use', {
      href: '#xr0',
      transform: `translate(${CARD[0]-LB[0]*CZ},${CARD[1]-LB[1]*CZ}) scale(${CZ})`
    })
  }
  const SC = [CARD[0] + (SPOTS.chestSide[0] - LB[0]) * CZ, CARD[1] + (SPOTS.chestSide[1] - LB[1]) * CZ];
  const heat = el(card, 'circle', {
    cx: SC[0],
    cy: SC[1],
    r: 74,
    fill: 'url(#xheat)'
  });
  const ring = [...pen(st, card)('circle', [SC[0], SC[1], 80], {
    stroke: MARK,
    strokeWidth: 4,
    roughness: .9
  }).querySelectorAll('path')];
  ring.forEach(p => {
    p.setAttribute('pathLength', 1);
    p.setAttribute('stroke-dasharray', '1 2')
  });
  pen(st, card)('rectangle', CARD, {
    stroke: MARK2,
    strokeWidth: 3.4
  });
  // the card in the Close-up step (P3) and in the Read step (P4): [x, y, scale]
  const P3 = [CARD[0], CARD[1], 1],
    P4 = [140, 120, 420 / CARD[2]],
    PB = [BW[0], BW[1], BW[2] / CARD[2]];
  const cardAt = p => card.setAttribute('transform', `translate(${p[0]-CARD[0]*p[2]},${p[1]-CARD[1]*p[2]}) scale(${p[2]})`),
    lerp = (a, b, e) => a.map((v, n) => v + (b[n] - v) * e);
  // the chest model: one model, all chest findings
  const mc = el(s34, 'g'),
    pm = pen(st, mc);
  pm('rectangle', [600, 40, 410, 520], {
    fill: '#fff'
  });
  word(mc, 626, 98, 'Chest model', 36, INK, 'start');
  word(mc, 626, 132, 'all chest findings at once', 22, SOFT, 'start', 600);
  const ROWS = [
      ['Lung mass', .92, MARK],
      ['Big heart', .1, GREEN],
      ['Fluid', .06, GREEN],
      ['Lung infection', .14, GREEN]
    ],
    bars = ROWS.map(([n, v, c], r) => {
      const y = 194 + 84 * r;
      word(mc, 626, y, n, 28, r ? INK : MARK, 'start', r ? 700 : 800);
      el(mc, 'rect', {
        x: 626,
        y: y + 16,
        width: 350,
        height: 18,
        rx: 9,
        fill: BAR
      });
      const b = el(mc, 'rect', {
        x: 626,
        y: y + 16,
        width: 0,
        height: 18,
        rx: 9,
        fill: c
      });
      b.v = 350 * Math.max(.06, v);
      return b
    });
  // the other region models: their own findings, their own close-ups
  const others = el(mc, 'g');
  pill(others, 706, 532, 'Neck model', 24, GREY);
  pill(others, 904, 532, 'Belly model', 24, GREY);
  // from the finding to its place on the close-up
  const S4C = [P4[0] + (SC[0] - CARD[0]) * P4[2], P4[1] + (SC[1] - CARD[1]) * P4[2]],
    link4 = drawn(s34, `M600,${190}C560,190 ${S4C[0]+90},${S4C[1]-60} ${S4C[0]+38},${S4C[1]-14}`, MARK, 3, {
      'stroke-dasharray': '1 2'
    });

  // ---------- Connect: one address on two X-rays ----------
  const s5 = el(front, 'g'),
    A5 = [40, 70, 1.2],
    C5 = [560, 70, .87],
    at5 = (f, p) => [f[0] + p[0] * f[2], f[1] + p[1] * f[2]];
  el(s5, 'use', {
    href: '#xr0',
    transform: `translate(${A5[0]},${A5[1]}) scale(${A5[2]})`
  });
  el(s5, 'use', {
    href: '#xr2',
    transform: `translate(${C5[0]},${C5[1]}) scale(${C5[2]})`
  });
  word(s5, 280, 56, 'From the side', 26, SOFT, 'middle', 700);
  word(s5, 686, 56, 'From above', 26, SOFT, 'middle', 700);
  const m5 = [0, 1, 2, 3, 4, 5].map(() => el(s5, 'g'));
  {
    // side view: the spot, the line up to the spine, the 7th vertebra
    const sp = at5(A5, SPOTS.chestSide),
      v = at5(A5, VSIDE(9)),
      P = pen(st, m5[0], {
        n: 900
      });
    P('circle', [sp[0], sp[1], 46], {
      stroke: MARK,
      strokeWidth: 3.6,
      roughness: .8
    });
    line(m5[0], [sp[0], sp[1] - 26], [v[0], v[1] + 16], MARK2, 3, {
      'stroke-dasharray': '7 6'
    });
    P('rectangle', [v[0] - 19, v[1] - 13, 38, 26], {
      stroke: MARK2,
      strokeWidth: 3.6,
      roughness: .7
    });
    pill(m5[0], v[0], v[1] - 30, '7th vertebra', 22, MARK2);
    // view from above: the letter L, the spot on that side, the same vertebra
    const sq = at5(C5, SPOTS.chestTop),
      w = at5(C5, VTOP(7)),
      L = at5(C5, [256, 34]),
      Q = pen(st, m5[2], {
        n: 920
      });
    Q('rectangle', [L[0] - 25, L[1] - 25, 50, 50], {
      stroke: MARK2,
      strokeWidth: 3.6,
      roughness: .7
    });
    pill(m5[2], L[0] - 52, L[1] + 66, 'Left side', 22, MARK2);
    Q('circle', [sq[0], sq[1], 40], {
      stroke: MARK,
      strokeWidth: 3.6,
      roughness: .8
    });
    line(m5[2], [sq[0] - 22, sq[1]], [w[0] + 12, w[1]], MARK2, 3, {
      'stroke-dasharray': '7 6'
    });
    Q('rectangle', [w[0] - 12, w[1] - 12, 24, 24], {
      stroke: MARK2,
      strokeWidth: 3.6,
      roughness: .7
    });
    // the address card
    const P2 = pen(st, m5[4], {
      n: 940
    });
    P2('rectangle', [130, 462, 700, 178], {
      fill: '#fff'
    });
    line(m5[4], [363, 482], [363, 620], GREY, 2);
    line(m5[4], [597, 482], [597, 620], GREY, 2);
    word(m5[4], 480, 455, '', 1);
    const SL = [
      ['Organ', 'Lung', 'from the close-up'],
      ['Vertebra', '7th', 'from the side view'],
      ['Side', 'Left', 'from the letter L']
    ];
    m5.slots = SL.map(([a, b, c], n) => {
      const g = el(m5[4], 'g'),
        x = 247 + 233 * n;
      word(g, x, 504, a, 24, SOFT, 'middle', 700);
      word(g, x, 558, b, 42, n === 2 ? MARK2 : INK);
      word(g, x, 600, c, 20, SOFT, 'middle', 600);
      return g
    });
    // same address, same finding
    m5.arc = drawn(m5[5], `M${sp[0]+30},${sp[1]+40}Q${(sp[0]+sq[0])/2},${sp[1]+150} ${sq[0]-24},${sq[1]+36}`, MARK, 3.4);
    m5.same = el(m5[5], 'g');
    pill(m5.same, (sp[0] + sq[0]) / 2, sp[1] + 112, 'same finding', 24, MARK);
    m5.sameC = [(sp[0] + sq[0]) / 2, sp[1] + 104]
  }

  // ---------- Decide: lock out, or send to a person ----------
  const s6 = el(front, 'g'),
    six = [0, 1, 2, 3, 4, 5, 6, 7].map(() => el(s6, 'g'));
  {
    // the study: five small X-rays
    const g = six[0];
    word(g, 262, 236, 'Study', 34);
    ['xr4', 'xr3', 'xr2', 'xr1', 'xr0'].forEach((id, m) => {
      const x = 168 + 20 * m,
        y = 258 + 24 * m,
        q = el(g, 'g', {
          transform: `rotate(${m % 2 ? 3 : -3} ${x} ${y})`
        });
      el(q, 'use', {
        href: '#' + id,
        transform: `translate(${x},${y}) scale(.4)`
      });
      pen(st, q, {
        n: 990 + 2 * m
      })('rectangle', [x, y, (id === 'xr4' || id === 'xr2' ? 290 : 400) * .4, (id === 'xr4' || id === 'xr2' ? 400 : 290) * .4], {
        strokeWidth: 2.2
      })
    });
    // the question
    const P = pen(st, six[1], {
      n: 1000
    });
    P('rectangle', [440, 326, 250, 108], {
      fill: '#fff'
    });
    word(six[1], 565, 370, 'Sure about', 30);
    word(six[1], 565, 410, 'every finding?', 30);
    six.yes = drawn(six[2], 'M690,350C726,330 734,284 762,252', GREEN, 3.6);
    six.yesHead = el(six[2], 'path', {
      d: 'M748,250L762,252L760,266',
      fill: 'none',
      stroke: GREEN,
      'stroke-width': 3.6,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'vector-effect': 'non-scaling-stroke'
    });
    six.yesP = el(six[2], 'g');
    pill(six.yesP, 738, 318, 'Yes', 24, GREEN);
    // the lockout: the AI finishes the study and returns each finding with its place
    const Q = pen(st, six[3], {
      n: 1020
    });
    Q('rectangle', [762, 76, 380, 268], {
      fill: '#fff',
      stroke: GREEN,
      strokeWidth: 3.4
    });
    word(six[3], 784, 124, 'Done by AI', 36, GREEN, 'start');
    word(six[3], 784, 158, 'The AI finishes the study', 22, SOFT, 'start', 600);
    el(six[3], 'use', {
      href: '#xr0',
      transform: 'translate(784,184) scale(.46)'
    });
    pen(st, six[3], {
      n: 1040
    })('rectangle', [784, 184, 184, 133.4], {
      strokeWidth: 2.2
    });
    const sp = [784 + SPOTS.chestSide[0] * .46, 184 + SPOTS.chestSide[1] * .46];
    six.ring = [...pen(st, six[3], {
      n: 1050
    })('circle', [sp[0], sp[1], 30], {
      stroke: MARK,
      strokeWidth: 3.4,
      roughness: .8
    }).querySelectorAll('path')];
    six.ring.forEach(p => {
      p.setAttribute('pathLength', 1);
      p.setAttribute('stroke-dasharray', '1 2')
    });
    word(six[3], 984, 226, 'Lung mass', 26, MARK, 'start');
    word(six[3], 984, 260, 'left lung', 22, INK, 'start', 600);
    word(six[3], 984, 290, '7th vertebra', 22, INK, 'start', 600);
    // not sure: a human specialist reads the study
    six.no = drawn(six[4], 'M690,412C722,426 740,450 760,482', MARK, 3.6);
    six.noHead = el(six[4], 'path', {
      d: 'M746,478L760,482L762,468',
      fill: 'none',
      stroke: MARK,
      'stroke-width': 3.6,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'vector-effect': 'non-scaling-stroke'
    });
    six.noP = el(six[4], 'g');
    pill(six.noP, 748, 440, 'No', 24, MARK);
    const person = (g, x, y, c, sd) => {
      const R = pen(st, g, {
        n: sd
      });
      R('path', [`M${x-50},${y}C${x-50},${y-58} ${x+50},${y-58} ${x+50},${y}Z`], {
        fill: c
      });
      R('circle', [x, y - 84, 54], {
        fill: '#fff'
      });
      for (const e of [-9, 9]) el(g, 'circle', {
        cx: x + e,
        cy: y - 88,
        r: 3.6,
        fill: INK
      });
      el(g, 'path', {
        d: `M${x-8},${y-74}Q${x},${y-68} ${x+8},${y-74}`,
        fill: 'none',
        stroke: INK,
        'stroke-width': 2.4,
        'stroke-linecap': 'round',
        'vector-effect': 'non-scaling-stroke'
      });
      return R
    };
    const R1 = person(six[5], 880, 618, '#d9c9ff', 1060);
    R1('circle', [930, 558, 34], {
      fill: '#fff',
      fillWeight: 1,
      strokeWidth: 3.2
    });
    line(six[5], [942, 570], [958, 590], INK, 5);
    word(six[5], 930, 567, '?', 24, MARK);
    word(six[6], 880, 664, 'Human specialist', 32)
  }

  // ---------- The intro, left of the five X-rays: a sick dog, the X-ray room, the study ----------
  // Each scene has its own 1200 x 760 frame. The camera pans from one to the next, then on to the X-rays.
  const OX1 = -3500,
    OX2 = -2100,
    TAN = '#e8b273',
    TAN2 = '#b9783f',
    TAN3 = '#f6dcb4',
    SKY = '#cfe0f5',
    PEACH = '#ff9b7a',
    BEAM = '#ffd53d',
    ISD = {
      n: 700
    },
    intro = {};
  {
    const sc1 = el(st, 'g', {
        transform: `translate(${OX1},0)`
      }),
      sc2 = el(st, 'g', {
        transform: `translate(${OX2},0)`
      }),
      Q = g => pen(st, g, ISD),
      ink = (g, d, w = 3) => el(g, 'path', {
        d,
        fill: 'none',
        stroke: INK,
        'stroke-width': w,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'vector-effect': 'non-scaling-stroke'
      }),
      // a rounded bar from a to b, for legs and tails
      bar = (a, b, r) => {
        const d = Math.hypot(b[0] - a[0], b[1] - a[1]),
          nx = -(b[1] - a[1]) / d * r,
          ny = (b[0] - a[0]) / d * r;
        return `M${a[0]+nx},${a[1]+ny}L${b[0]+nx},${b[1]+ny}A${r},${r} 0 0 0 ${b[0]-nx},${b[1]-ny}L${a[0]-nx},${a[1]-ny}A${r},${r} 0 0 0 ${a[0]+nx},${a[1]+ny}Z`
      },
      head = (g, b, a) => {
        const t = Math.atan2(b[1] - a[1], b[0] - a[0]),
          h = s => [b[0] - 16 * Math.cos(t + s), b[1] - 16 * Math.sin(t + s)];
        return ink(g, `M${h(.5).join(',')}L${b.join(',')}L${h(-.5).join(',')}`, 3.2)
      },
      grp = (p, c) => {
        const g = el(p, 'g');
        g.c = c;
        return g
      },
      // a dog in its own frame at (x, y), drawn by the parts list
      dog = (p, c, at) => {
        const g = grp(p, c),
          d = el(g, 'g', {
            transform: at
          });
        return [g, d, Q(d)]
      };

    // scene 1: at home, the dog is sick
    {
      const P = Q(sc1);
      line(sc1, [40, 600], [1160, 600], GREY, 2.4);
      // the full bowl it does not touch
      [[80, 560], [108, 553], [136, 560]].forEach(([x, y]) => P('circle', [x, y, 26], {
        fill: TAN2,
        strokeWidth: 1.8
      }));
      P('path', ['M50,600L170,600L158,558L62,558Z'], {
        fill: PEACH
      });
      P('ellipse', [470, 594, 540, 54], {
        fill: SKY
      });
      // lying on its belly, the head on its paws, eyes closed
      const [g, d, D] = dog(sc1, [470, 520], 'translate(470,582)'),
        T = (q, fill) => D('path', [q], {
          fill,
          strokeWidth: 2.6
        });
      intro.dog1 = g;
      T(bar([150, -24], [246, -10], 10), TAN);
      T('M-110,0C-130,-70 -60,-120 40,-118C130,-116 175,-70 165,0Z', TAN);
      D('ellipse', [30, -84, 74, 34], {
        fill: TAN2,
        stroke: 'none'
      });
      D('ellipse', [100, -46, 120, 92], {
        fill: TAN
      });
      T(bar([118, -10], [176, -10], 12), TAN);
      T(bar([-96, -16], [-224, -16], 14), TAN);
      D('circle', [-150, -66, 112], {
        fill: TAN
      });
      T('M-150,-120C-108,-124 -94,-80 -102,-36C-106,-18 -128,-22 -131,-40C-136,-72 -150,-92 -150,-120Z', TAN2);
      D('ellipse', [-206, -46, 80, 52], {
        fill: TAN3
      });
      el(d, 'ellipse', {
        cx: -244,
        cy: -56,
        rx: 11,
        ry: 8,
        fill: INK
      });
      ink(d, 'M-190,-80Q-178,-72 -166,-80');
      ink(d, 'M-196,-102L-172,-95');
      ink(d, 'M-236,-30Q-222,-25 -210,-33');
      // it coughs
      intro.c1 = grp(sc1, [190, 480]);
      ['M212,514L194,498', 'M210,528L186,526', 'M218,506L212,484'].forEach(q => ink(intro.c1, q));
      word(intro.c1, 172, 456, 'cough', 44, SOFT);
      intro.c2 = grp(sc1, [110, 380]);
      word(intro.c2, 116, 390, 'cough!', 40, SOFT);
      // the owner is worried
      const o = grp(sc1, [806, 540]),
        O = Q(o),
        x = 806,
        y = 600;
      intro.own = o;
      O('path', [`M${x-58},${y}C${x-58},${y-66} ${x+58},${y-66} ${x+58},${y}Z`], {
        fill: '#9fe3c9'
      });
      O('circle', [x, y - 98, 124], {
        fill: '#fff'
      });
      for (const e of [-11, 11]) el(o, 'circle', {
        cx: x + e,
        cy: y - 100,
        r: 4,
        fill: INK
      });
      ink(o, `M${x-27},${y-113}L${x-9},${y-121}`);
      ink(o, `M${x+9},${y-121}L${x+27},${y-113}`);
      ink(o, `M${x-12},${y-74}q6,-6 12,0t12,0`);
      O('path', [`M${x+58},${y-158}q12,18 0,26q-12,-8 0,-26Z`], {
        fill: '#9ad0ff',
        strokeWidth: 2
      });
      // to the vet
      intro.ar1 = drawn(sc1, 'M876,520C900,500 922,500 944,510', INK, 3.2);
      intro.ah1 = head(sc1, [946, 511], [922, 500]);
      const c = grp(sc1, [1050, 470]),
        C = Q(c);
      intro.cl = c;
      C('rectangle', [960, 420, 180, 180], {
        fill: '#fff'
      });
      C('path', ['M940,424L1050,342L1160,424Z'], {
        fill: PEACH
      });
      C('rectangle', [994, 440, 112, 52], {
        fill: '#fff'
      });
      word(c, 1050, 479, 'Vet', 36, GREEN);
      C('rectangle', [1024, 516, 52, 84], {
        fill: SKY
      })
    }

    // scene 2: the X-ray room
    {
      const P = Q(sc2);
      line(sc2, [30, 640], [1170, 640], GREY, 2.4);
      P('rectangle', [110, 70, 46, 552], {
        fill: BAR
      });
      P('rectangle', [70, 620, 126, 22], {
        fill: BAR
      });
      P('rectangle', [156, 96, 250, 30], {
        fill: BAR
      });
      P('rectangle', [400, 60, 180, 104], {
        fill: '#fff'
      });
      [520, 536, 552].forEach(x => line(sc2, [x, 86], [x, 138], GREY, 3));
      P('circle', [452, 112, 40], {
        fill: BEAM
      });
      P('path', ['M450,164L530,164L516,194L464,194Z'], {
        fill: BAR
      });
      intro.beam = el(sc2, 'g');
      shape(intro.beam, 'M466,194L514,194L708,396L272,396Z', BEAM, {
        opacity: .5
      });
      [[466, 194, 272, 396], [514, 194, 708, 396]].forEach(([a, b, e, f]) => line(intro.beam, [a, b], [e, f], '#d9a800', 2.4, {
        'stroke-dasharray': '10 8'
      }));
      P('rectangle', [290, 426, 24, 214], {
        fill: BAR
      });
      P('rectangle', [666, 426, 24, 214], {
        fill: BAR
      });
      P('rectangle', [220, 396, 540, 30], {
        fill: '#fff'
      });
      P('rectangle', [360, 428, 260, 14], {
        fill: FILM,
        strokeWidth: 1.6
      });
      // the dog lies on its side, the front legs forward and the hind legs back
      const [g, d, D] = dog(sc2, [490, 350], 'translate(490,396) scale(.85)'),
        T = (q, fill) => D('path', [q], {
          fill,
          strokeWidth: 2.6
        });
      intro.dog2 = g;
      T(bar([150, -62], [250, -80], 9), TAN);
      T(bar([112, -40], [252, -32], 14), TAN);
      T(bar([104, -18], [236, -14], 14), TAN);
      T(bar([-90, -34], [-252, -22], 14), TAN);
      T(bar([-84, -18], [-240, -14], 14), TAN);
      D('ellipse', [0, -58, 280, 100], {
        fill: TAN
      });
      D('ellipse', [104, -56, 96, 86], {
        fill: TAN
      });
      D('ellipse', [6, -84, 84, 30], {
        fill: TAN2,
        stroke: 'none'
      });
      D('circle', [-150, -50, 92], {
        fill: TAN
      });
      T('M-150,-96C-112,-98 -100,-64 -106,-30C-110,-16 -128,-18 -130,-32C-134,-58 -146,-76 -150,-96Z', TAN2);
      D('ellipse', [-202, -36, 66, 42], {
        fill: TAN3
      });
      el(d, 'ellipse', {
        cx: -234,
        cy: -44,
        rx: 9,
        ry: 7,
        fill: INK
      });
      el(d, 'circle', {
        cx: -166,
        cy: -64,
        r: 4.4,
        fill: INK
      });
      ink(d, 'M-228,-24Q-216,-19 -206,-26');
      // the vet's screen shows the X-ray
      P('rectangle', [830, 538, 18, 102], {
        fill: BAR
      });
      P('rectangle', [1132, 538, 18, 102], {
        fill: BAR
      });
      P('rectangle', [810, 520, 360, 18], {
        fill: BAR
      });
      P('rectangle', [980, 470, 22, 50], {
        fill: BAR
      });
      P('rectangle', [840, 250, 300, 220], {
        fill: '#fff'
      });
      P('rectangle', [854, 264, 272, 192], {
        fill: FILM,
        strokeWidth: 1.6
      });
      intro.img = el(sc2, 'use', {
        href: '#xr0',
        transform: 'translate(858,265) scale(.66)'
      });
      // bone is white, air is black
      intro.bone = grp(sc2, [1030, 215]);
      Q(intro.bone)('rectangle', [972, 190, 116, 46], {
        fill: BONE
      });
      word(intro.bone, 1030, 223, 'bone', 30);
      line(intro.bone, [1030, 240], [1030, 304], MARK, 3);
      intro.air = grp(sc2, [888, 215]);
      Q(intro.air)('rectangle', [846, 190, 84, 46], {
        fill: FILM
      });
      word(intro.air, 888, 223, 'air', 30, '#fff');
      line(intro.air, [896, 240], [940, 332], MARK, 3)
    }

    // scene 3, right of the room: the X-rays of one visit go into one folder, the study
    {
      const f = grp(sc2, [1560, 330]),
        P = Q(f);
      intro.folder = f;
      P('path', ['M1240,152L1258,104H1440L1462,152Z'], {
        fill: '#fff3c4'
      });
      P('rectangle', [1240, 150, 640, 400], {
        fill: '#fff3c4'
      });
      word(f, 1350, 140, 'Study', 36);
      intro.cap = el(sc2, 'g');
      word(intro.cap, 1480, 140, 'one dog, one visit', 30, SOFT, 'start', 700);
      intro.th = [[1392, 254], [1582, 254], [1750, 254], [1487, 430], [1655, 430]].map(([cx, cy], j) => {
        const g = grp(sc2, [cx, cy]),
          [W, H] = F[j][0].endsWith('Top') ? TOP : LAT;
        el(g, 'use', {
          href: '#xr' + j,
          transform: `translate(${cx-W*.2},${cy-H*.2}) scale(.4)`
        });
        return g
      });
      intro.send = drawn(sc2, 'M1700,556C1720,620 1780,646 1866,646', INK, 3.2);
      intro.sendHead = head(sc2, [1870, 646], [1780, 646]);
      intro.to = grp(sc2, [1560, 650]);
      word(intro.to, 1560, 664, 'to SignalPET', 34)
    }
  }

  // camera views [x, y, width, height]; every view has the stage's shape
  const full = [0, -14, 1200, 760],
    V3 = [110, 0, 920, 582.7],
    V5 = [20, 30, 1000, 633.3],
    V6 = [150, 60, 1000, 633.3],
    VI = [OX1, 96, 1200, 760],
    VX = [OX2, -14, 1200, 760],
    VS = [OX2 + 770, -14, 1200, 760];
  // the intro has IN steps; n = step - IN counts the steps of the X-rays from 0
  const IN = 3;
  const S = [
    ['Sick', 'A dog is sick', 'The dog coughs, breathes fast and does not want to eat. Its owner is worried and takes it to the vet.', VI],
    ['X-ray', 'At the vet: X-rays', 'The dog lies on its side on the X-ray table. The machine shines X-rays through its body and makes a picture. Bones show white, and air in the lungs shows black.', VX],
    ['Images', 'A few X-rays make a study', 'The vet turns the dog and takes more X-rays: of the chest and the belly, from the side and from above. All X-rays of one dog from one visit are called a study.', VS],
    ['Study', 'The study comes in', 'The vet sends the study to SignalPET. This study has five X-rays of one dog. They arrive turned and mirrored.', full],
    ['Turn', 'Turn every image upright', 'A model sees which of eight positions each image is in, and turns it back. From here on, every model sees the dog the same way.', full],
    ['Parts', 'Which part of the body?', 'A model colors the neck, the chest and the belly on every image. One image can show two parts: the belly image also shows the back of the chest.', full],
    ['Zoom', 'Zoom in on the organ', 'On the whole image, a small spot in the lung is only a few pixels. A close-up of the lungs makes it much bigger, so a model can see it. Other organs, like the heart, get their own close-ups.', V3],
    ['Read', 'One model reads the whole chest', 'Today, almost every finding has its own model. One chest model reads all chest findings at once, so it learns how look-alikes differ. It also shows where it sees each finding.', V3],
    ['Join', 'Same spot, two images', 'Each finding gets an address: the organ, the nearest vertebra and the side. The side view gives the vertebra. The view from above adds the side, from the metal letter L. Same address, same finding.', V5],
    ['Decide', 'Finish it, or send to a person', 'If the AI is sure about every finding, it finishes the whole study on its own. It returns each finding with its place. If one finding is unsure, a human specialist reads the study.', V6]
  ];
  S.more = [1000, 600, 800, 1200, 600, 600, 1500, 2000, 3000, 3000];
  let i = 0,
    cur = [...full],
    raf, raf2;
  const still = matchMedia('(prefers-reduced-motion:reduce)'),
    put = () => st.setAttribute('viewBox', cur.join(' '));
  const ease = k => k < .5 ? 4 * k ** 3 : 1 - ((2 - 2 * k) ** 3) / 2,
    seg = (k, a, b) => ease(Math.min(1, Math.max(0, (k - a) / (b - a)))),
    // camera between two views: the zoom changes at an even speed
    mix = (a, to, e) => {
      const w = a[2] * (to[2] / a[2]) ** e,
        q = a[2] === to[2] ? e : (w - a[2]) / (to[2] - a[2]);
      return [a[0] + (to[0] - a[0]) * q, a[1] + (to[1] - a[1]) * q, w, a[3] + (to[3] - a[3]) * q]
    };
  const fly = (to, wait = 0, dur = 900) => {
    cancelAnimationFrame(raf);
    const a = [...cur],
      t0 = performance.now() + (still.matches ? 0 : wait),
      D = still.matches ? 1 : dur;
    const f = t => {
      const k = Math.min(1, Math.max(0, (t - t0) / D));
      cur = mix(a, to, ease(k));
      put();
      if (k < 1) raf = requestAnimationFrame(f)
    };
    raf = requestAnimationFrame(f)
  };
  const play = (ms, fn) => {
    cancelAnimationFrame(raf2);
    fn(0);
    const t0 = performance.now();
    const f = t => {
      const k = still.matches ? 1 : Math.min(1, Math.max(0, (t - t0) / ms));
      fn(k);
      if (k < 1) raf2 = requestAnimationFrame(f)
    };
    raf2 = requestAnimationFrame(f)
  };
  const vis = (n, on) => {
      n.style.display = on ? '' : 'none'
    },
    fade = (n, o) => {
      n.style.display = o > 0 ? '' : 'none';
      n.style.opacity = o
    },
    pop = (g, c, k) => {
      const s = .6 + .4 * k + .12 * Math.sin(Math.PI * k);
      g.style.opacity = Math.min(1, k * 2);
      g.setAttribute('transform', `translate(${c[0]},${c[1]}) scale(${s}) translate(${-c[0]},${-c[1]})`)
    },
    dash = (p, e) => p.style.strokeDashoffset = 1 - e;

  // ---------- the animation of each step, k from 0 to 1 ----------
  const studyAt = k => {
    films.forEach((f, j) => {
      const e = seg(k, .04 + .1 * j, .3 + .1 * j);
      f.o.style.opacity = e;
      pose(j, 0, 40 * (1 - e))
    });
    tag0.style.opacity = seg(k, .62, .82)
  };
  const uprightAt = k => {
    films.forEach((_, j) => pose(j, seg(k, .04 + .09 * j, .4 + .09 * j)));
    checks.forEach((c, j) => pop(c, c.c, seg(k, .42 + .1 * j, .52 + .1 * j)))
  };
  const regionsAt = k => {
    films.forEach((f, j) => f.reg.style.opacity = seg(k, .04 + .1 * j, .3 + .1 * j));
    key.forEach((g, r) => pop(g, g.c, seg(k, .62 + .1 * r, .74 + .1 * r)))
  };
  const closeAt = (k, from2) => {
    fade(fog, FOG * (from2 ? seg(k, 0, .18) : 1));
    s3box.style.opacity = seg(k, .2, .3);
    cardAt(lerp(PB, P3, seg(k, .32, .62)));
    fade(card, k >= .32 ? 1 : 0);
    s3lab.style.opacity = seg(k, .64, .74);
    s3lab2.style.opacity = seg(k, .74, .84)
  };
  const readAt = (k, from3) => {
    if (from3) {
      fade(s3film, 1 - seg(k, 0, .14));
      fade(s3lab, 1 - seg(k, 0, .14));
      fade(s3lab2, 1 - seg(k, 0, .14))
    }
    cardAt(from3 ? lerp(P3, P4, seg(k, .04, .3)) : P4);
    pop(mc, [805, 300], seg(k, .3, .42));
    bars.forEach((b, r) => b.setAttribute('width', b.v * seg(k, .42 + .06 * r, .56 + .06 * r)));
    heat.style.opacity = seg(k, .74, .84);
    ring.forEach(p => dash(p, seg(k, .8, .9)));
    dash(link4, seg(k, .9, 1))
  };
  const connectAt = (k, from4) => {
    if (from4) fade(s34, 1 - seg(k, 0, .1));
    fade(s5, seg(k, from4 ? .06 : 0, from4 ? .16 : .1));
    m5[0].style.opacity = seg(k, .18, .28);
    m5[4].style.opacity = seg(k, .18, .26);
    m5.slots.forEach((g, n) => g.style.opacity = n < 2 ? seg(k, .3 + .06 * n, .36 + .06 * n) : seg(k, .6, .68));
    m5[2].style.opacity = seg(k, .44, .56);
    dash(m5.arc, seg(k, .72, .86));
    pop(m5.same, m5.sameC, seg(k, .86, .96))
  };
  const decideAt = (k, from5) => {
    if (from5) fade(s5, 1 - seg(k, 0, .1));
    fade(s6, 1);
    six[0].style.opacity = seg(k, from5 ? .06 : 0, from5 ? .14 : .1);
    pop(six[1], [565, 380], seg(k, .12, .2));
    dash(six.yes, seg(k, .22, .32));
    six.yesHead.style.opacity = seg(k, .31, .33);
    pop(six.yesP, [738, 308], seg(k, .3, .36));
    pop(six[3], [952, 210], seg(k, .36, .46));
    six.ring.forEach(p => dash(p, seg(k, .46, .54)));
    dash(six.no, seg(k, .58, .68));
    six.noHead.style.opacity = seg(k, .67, .69);
    pop(six.noP, [748, 430], seg(k, .66, .72));
    pop(six[5], [880, 580], seg(k, .72, .84));
    pop(six[6], [880, 652], seg(k, .84, .97))
  };
  // the intro, t in ms from the start of the step
  const sickAt = t => {
    pop(intro.dog1, intro.dog1.c, seg(t, 200, 600));
    pop(intro.c1, intro.c1.c, seg(t, 800, 1050));
    pop(intro.c2, intro.c2.c, seg(t, 1050, 1300));
    pop(intro.own, intro.own.c, seg(t, 1400, 1700));
    dash(intro.ar1, seg(t, 1800, 2150));
    intro.ah1.style.opacity = seg(t, 2120, 2160);
    pop(intro.cl, intro.cl.c, seg(t, 2200, 2600))
  };
  const xrayAt = t => {
    pop(intro.dog2, intro.dog2.c, seg(t, 900, 1300));
    intro.beam.style.opacity = seg(t, 1400, 1700);
    intro.img.style.opacity = seg(t, 1800, 2200);
    pop(intro.bone, intro.bone.c, seg(t, 2300, 2550));
    pop(intro.air, intro.air.c, seg(t, 2550, 2800))
  };
  const visitAt = t => {
    pop(intro.folder, intro.folder.c, seg(t, 300, 700));
    intro.cap.style.opacity = seg(t, 600, 900);
    // each X-ray flies from the screen into the folder
    intro.th.forEach((g, j) => {
      const e = seg(t, 800 + 300 * j, 1300 + 300 * j),
        s = .35 + .65 * e;
      g.style.opacity = Math.min(1, e * 4);
      g.setAttribute('transform', `translate(${990+(g.c[0]-990)*e},${360+(g.c[1]-360)*e}) scale(${s}) translate(${-g.c[0]},${-g.c[1]})`)
    });
    dash(intro.send, seg(t, 2700, 3100));
    intro.sendHead.style.opacity = seg(t, 3080, 3120);
    pop(intro.to, intro.to.c, seg(t, 3100, 3400))
  };
  $('steps').innerHTML = S.map((s, n) => `<button id="s${n}">${s[0]}</button>`).join('');
  const text = n => {
    const s = S[n];
    $('say').innerHTML = `<h3>${s[1]}</h3><p>${s[2]}</p>`;
    S.forEach((_, k) => $('s' + k).setAttribute('aria-pressed', k === n));
    $('count').textContent = `Step ${n+1} of ${S.length}`
  };
  // steps: 0 Sick, 1 X-ray, 2 Images (the intro), then n = 0 Study, 1 Turn, 2 Parts, 3 Zoom, 4 Read, 5 Join, 6 Decide
  const show = (N, move = true) => {
    const was = i,
      n = N - IN;
    i = N;
    text(N);
    cancelAnimationFrame(raf2);
    const a = gap(S, N),
      run = fn => move ? play(a, fn) : fn(1),
      prev = move && was === N - 1;
    // the resting state of step N; the animation of step N runs on top of it
    [intro.dog1, intro.c1, intro.c2, intro.own, intro.cl, intro.dog2, intro.bone, intro.air, intro.folder, intro.to].forEach(g => pop(g, g.c, 1));
    [intro.ar1, intro.send].forEach(p => dash(p, 1));
    [intro.ah1, intro.sendHead, intro.beam, intro.img, intro.cap].forEach(p => p.style.opacity = 1);
    intro.th.forEach(g => {
      g.style.opacity = 1;
      g.removeAttribute('transform')
    });
    films.forEach((f, j) => {
      f.o.style.opacity = n >= 0 ? 1 : 0;
      pose(j, n >= 1 ? 1 : 0);
      f.reg.style.opacity = n >= 2 ? 1 : 0
    });
    checks.forEach(c => pop(c, c.c, n === 1 ? 1 : 0));
    tag0.style.opacity = n >= 0 && n <= 2 ? 1 : 0;
    key.forEach(g => pop(g, g.c, n === 2 ? 1 : 0));
    fade(fog, n >= 3 ? FOG : 0);
    fade(s34, n === 3 || n === 4 ? 1 : 0);
    fade(s3film, n === 3 ? 1 : 0);
    s3box.style.opacity = 1;
    fade(s3lab, n === 3 ? 1 : 0);
    fade(s3lab2, n === 3 ? 1 : 0);
    fade(card, 1);
    cardAt(n === 4 ? P4 : P3);
    vis(mc, n === 4);
    pop(mc, [805, 300], 1);
    bars.forEach(b => b.setAttribute('width', b.v));
    heat.style.opacity = n === 4 ? 1 : 0;
    ring.forEach(p => dash(p, n === 4 ? 1 : 0));
    dash(link4, n === 4 ? 1 : 0);
    vis(link4, n === 4);
    fade(s5, n === 5 ? 1 : 0);
    [0, 2, 4].forEach(m => m5[m].style.opacity = 1);
    m5.slots.forEach(g => g.style.opacity = 1);
    dash(m5.arc, 1);
    pop(m5.same, m5.sameC, 1);
    fade(s6, n === 6 ? 1 : 0);
    six.forEach(g => {
      g.style.opacity = 1;
      g.removeAttribute('transform')
    });
    [six.yes, six.no, ...six.ring].forEach(p => dash(p, 1));
    [six.yesHead, six.noHead].forEach(p => p.style.opacity = 1);
    pop(six.yesP, [738, 308], 1);
    pop(six.noP, [748, 430], 1);
    if (n === -3) run(k => sickAt(k * a));
    if (n === -2) run(k => xrayAt(k * a));
    if (n === -1) run(k => visitAt(k * a));
    if (n === 0) run(studyAt);
    if (n === 1) run(uprightAt);
    if (n === 2) run(regionsAt);
    if (n === 3) {
      if (prev) fade(s34, 1);
      run(k => closeAt(k, prev))
    }
    if (n === 4) {
      if (prev) {
        fade(s3film, 1);
        fade(s3lab, 1);
        fade(s3lab2, 1)
      }
      run(k => readAt(k, prev))
    }
    if (n === 5) run(k => connectAt(k, prev));
    if (n === 6) run(k => decideAt(k, prev));
    const to = S[N][3];
    if (!move) {
      cancelAnimationFrame(raf);
      cur = [...to];
      return put()
    }
    // the intro and the way to the X-rays are long pans
    fly(to, n === 3 ? 200 : 0, n >= 3 || n <= 0 ? 1200 : 900)
  };
  S.forEach((_, k) => $('s' + k).onclick = () => show(k));
  show(0, false);
  walk({
    S,
    text,
    show,
    step: () => i
  });

  // ---------- Today: a model for each finding ----------
  {
    const svg = $('today'),
      g = el(svg, 'g'),
      P = pen(svg, g, {
        n: 300
      });
    el(g, 'use', {
      href: '#xr0',
      transform: 'translate(24,142) scale(.46)'
    });
    P('rectangle', [24, 142, 184, 133.4], {
      strokeWidth: 2.4
    });
    word(g, 116, 306, 'whole image', 21, SOFT, 'middle', 700);
    const N = ['Lung mass', 'Big heart', 'Fluid in the chest', 'Swallowed object', 'Blocked gut', 'and many more'];
    N.forEach((t, m) => {
      const y = 22 + 64 * m,
        last = m === N.length - 1;
      line(g, [212, 208], [296, y + 25], GREY, 2);
      P('rectangle', [300, y, 276, 50], last ? {
        strokeLineDash: [8, 6],
        stroke: SOFT,
        strokeWidth: 2
      } : {
        fill: '#fff'
      });
      if (!last) P('rectangle', [312, y + 11, 36, 28], {
        fill: FILM,
        strokeWidth: 1.6
      });
      word(g, last ? 438 : 360, y + 33, last ? '…and many more' : t, 21, last ? SOFT : INK, last ? 'middle' : 'start', 700)
    })
  }

  // ---------- The vision: prepare once, one model for each region ----------
  {
    const svg = $('vision'),
      g = el(svg, 'g'),
      P = pen(svg, g, {
        n: 400
      });
    el(g, 'use', {
      href: '#xr0',
      transform: 'translate(14,150) scale(.4)'
    });
    P('rectangle', [14, 150, 160, 116], {
      strokeWidth: 2.4
    });
    const arrow = (a, b) => {
      line(g, a, b, INK, 2.6);
      const t = Math.atan2(b[1] - a[1], b[0] - a[0]),
        h = (s) => [b[0] - 13 * Math.cos(t + s), b[1] - 13 * Math.sin(t + s)];
      el(g, 'path', {
        d: `M${h(.5).join(',')}L${b.join(',')}L${h(-.5).join(',')}`,
        fill: 'none',
        stroke: INK,
        'stroke-width': 2.6,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'vector-effect': 'non-scaling-stroke'
      })
    };
    arrow([178, 208], [196, 208]);
    P('rectangle', [200, 112, 136, 192], {
      fill: '#f1eff4'
    });
    word(g, 268, 148, 'Prepare', 23);
    word(g, 268, 174, 'once', 23);
    ['turn upright', 'find regions', 'close-ups'].forEach((t, n) => word(g, 268, 214 + 28 * n, t, 18, SOFT, 'middle', 700));
    const M = [
      ['Neck model', 'swallowed object', 'narrow windpipe'],
      ['Chest model', 'lung mass, big heart', 'fluid, infection'],
      ['Belly model', 'blocked gut, stones', 'fluid, big liver']
    ];
    M.forEach(([h, a, b], m) => {
      const y = 22 + 132 * m;
      arrow([340, 208], [362, y + 50]);
      P('rectangle', [366, y, 218, 112], {
        fill: RC[m]
      });
      word(g, 382, y + 36, h, 23, INK, 'start');
      word(g, 382, y + 66, a, 18, INK, 'start', 600);
      word(g, 382, y + 92, b, 18, INK, 'start', 600)
    })
  }
}
