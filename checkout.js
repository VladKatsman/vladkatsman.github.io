// Supersmart page (checkout.html): the station, the walkthrough and the pictures. Needs rough.js and site.js (and walk.js).
{
  const MARK = 'var(--mark)',
    SHAPED = 'var(--mark2)';

  let seed = 5;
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
  let rs = 9;
  const rnd = () => {
    rs = (rs * 16807) % 2147483647;
    return rs / 2147483647
  };
  const word = (g, x, y, t, f, c = '#fff') => {
    const n = el(g, 'text', {
      x,
      y,
      'text-anchor': 'middle',
      'font-size': f,
      'font-weight': 800,
      fill: c
    });
    n.textContent = t;
    return n
  };
  const label = (g, x, y, t, f, c = MARK) => {
    const q = el(g, 'g');
    el(q, 'rect', {
      x,
      y: y - f * 1.5,
      width: t.length * f * .6 + f * .8,
      height: f * 1.5,
      fill: c,
      rx: f * .2
    });
    el(q, 'text', {
      x: x + f * .4,
      y: y - f * .42,
      'font-size': f,
      'font-weight': 800,
      fill: '#fff'
    }).textContent = t;
    return q
  };
  // products, drawn with the long side horizontal
  const SZ = {
    milk: [242, 116],
    pasta: [270, 100],
    soda: [170, 90],
    tea: [190, 124],
    choco: [220, 96],
    dark: [220, 96],
    nuts: [220, 96]
  };
  const bar = (d, g, c, t) => {
    d('rectangle', [-110, -48, 220, 96], {
      fill: '#7b4a2c'
    });
    d('rectangle', [-110, 20, 220, 28], {
      fill: c,
      strokeWidth: 1.6
    });
    for (const x of [-98, 98]) d('line', [x, -46, x, 46], {
      strokeWidth: 1.4
    });
    word(g, 0, 8, 'Choco', 40);
    word(g, 0, 42, t, 21, 'var(--ink)')
  };
  const DRAW = {
    milk(d, g) {
      d('rectangle', [-121, -58, 196, 116], {
        fill: '#fff'
      });
      d('path', ['M75,-58L121,-32L121,32L75,58Z'], {
        fill: '#bfe0ff'
      });
      d('path', ['M-121,24Q-90,6 -60,24T0,24T75,22L75,58L-121,58Z'], {
        fill: '#4a90e8'
      });
      word(g, -24, 8, 'Milk', 46, 'var(--ink)')
    },
    pasta(d, g) {
      d('rectangle', [-135, -50, 270, 100], {
        fill: '#f6b73c'
      });
      d('rectangle', [-6, -34, 124, 68], {
        fill: '#fff3cf'
      });
      for (const y of [-22, -10, 2, 14, 26]) d('line', [0, y, 112, y], {
        stroke: '#d99a1c'
      });
      word(g, -70, 13, 'Pasta', 36, 'var(--ink)')
    },
    soda(d, g) {
      d('rectangle', [-76, -45, 152, 90], {
        fill: '#e8453c'
      });
      d('ellipse', [-76, 0, 18, 88], {
        fill: '#cfd3da'
      });
      d('ellipse', [76, 0, 18, 88], {
        fill: '#cfd3da'
      });
      d('path', ['M-60,22Q-20,2 14,22T64,20'], {
        stroke: '#fff',
        strokeWidth: 4
      });
      word(g, 0, 8, 'Soda', 40)
    },
    tea(d, g) {
      d('rectangle', [-95, -62, 190, 124], {
        fill: '#4fae6a'
      });
      d('path', ['M28,16C34,-26 66,-34 78,-34C80,-4 62,20 28,16ZM28,16L64,-20'], {
        fill: '#bff0c6'
      });
      word(g, -34, 16, 'Tea', 46)
    },
    choco(d, g) {
      bar(d, g, '#ffd53d', 'milk')
    },
    dark(d, g) {
      bar(d, g, '#f2a58c', 'dark')
    },
    nuts(d, g) {
      bar(d, g, '#9fe0b0', 'nuts')
    }
  };
  const prod = (svg, p, k, t = '') => {
    const g = el(p, 'g', {
      transform: t
    });
    DRAW[k](pen(svg, g), g);
    return g
  };
  // what the camera sees (layout A, V.K. 12-18: the chocolate and the soda lie side by side and touch)
  const ITEMS = [
      ['tea', 640, 382, 64, 1.45],
      ['milk', 352, 220, -12, 1.5],
      ['pasta', 848, 206, 8, 1.45],
      ['soda', 463, 593, -25, 1.5],
      ['choco', 360, 490, -25, 1.5]
    ],
    TF = v => `translate(${v[1]},${v[2]}) rotate(${v[3]}) scale(${v[4]})`;
  const plate = (svg, g) => {
    const d = pen(svg, g);
    el(g, 'rect', {
      x: 0,
      y: 0,
      width: 1200,
      height: 760,
      fill: '#b9d3ea'
    });
    d('path', ['M170,40L1030,40Q1070,40 1070,80L1070,680Q1070,720 1030,720L170,720Q130,720 130,680L130,80Q130,40 170,40Z'], {
      fill: '#f3f5f8'
    })
  };
  // what the two models find: straight boxes (detector) and exact shapes (segmentation), both with a white edge so they stay clear on every product
  const line = (g, t, a, c, w = 5) => {
    for (const [s, k] of [
        ['#fff', w + 5],
        [c, w]
      ]) el(g, t, {
      ...a,
      fill: 'none',
      stroke: s,
      'stroke-width': k,
      'stroke-linejoin': 'round',
      'vector-effect': 'non-scaling-stroke'
    })
  };
  // the detector's box of one item: [x, y, width, height]
  const rectOf = ([k, x, y, r, s]) => {
    const a = r * Math.PI / 180,
      [w, h] = SZ[k],
      c = Math.abs(Math.cos(a)),
      n = Math.abs(Math.sin(a)),
      W = (w * c + h * n) * s + 16,
      H = (w * n + h * c) * s + 16;
    return [x - W / 2, y - H / 2, W, H]
  };
  const boxes = (g, list = ITEMS.slice(1)) => list.forEach(v => {
    const [x, y, width, height] = rectOf(v);
    line(g, 'rect', {
      x,
      y,
      width,
      height,
      rx: 6
    }, MARK)
  });
  const SHAPE = {
    milk: 'M-121,-58H75L121,-32V32L75,58H-121Z',
    pasta: 'M-135,-50H135V50H-135Z',
    soda: 'M-76,-45H76A9,45 0 0 1 76,45H-76A9,45 0 0 1 -76,-45Z',
    tea: 'M-95,-62H95V62H-95Z',
    choco: 'M-110,-48H110V48H-110Z'
  };
  // V.K.'s rule: the chocolate and the soda touch, so the segmentation marks them as ONE shape, with no line between them.
  // UNION = their joint outline, CUT = the line where they meet; both in the chocolate's own units (both lie at the same angle and size).
  const [UNION, CUT, CX] = (() => {
    const [, x, y, r, s] = ITEMS[4],
      a = -r * Math.PI / 180,
      dx = (ITEMS[3][1] - x) / s,
      dy = (ITEMS[3][2] - y) / s,
      f = n => +n.toFixed(2),
      u = f(dx * Math.cos(a) - dy * Math.sin(a)),
      v = f(dx * Math.sin(a) + dy * Math.cos(a)),
      e = f(9 * Math.sqrt(1 - ((48 - v) / 45) ** 2));
    return [`M-110,-48H110V${f(v-45)}H${f(u+76)}A9,45 0 0 1 ${f(u+76)},${f(v+45)}H${f(u-76)}A9,45 0 0 1 ${f(u-76-e)},48H-110Z`, `M${f(u-76-e)},48H110`, [f(u - 76 - e), 110]]
  })();
  let mn = 0;
  const P = v => ({
      d: SHAPE[v[0]],
      transform: TF(v)
    }),
    mark = (g, a) => {
      el(g, 'path', {
        ...a,
        fill: SHAPED,
        'fill-opacity': .3
      });
      line(g, 'path', a, SHAPED)
    };
  // the tea lies under the milk and the pasta, so its shape stops at their edges
  const teaShape = g => {
    const id = ++mn,
      top = [ITEMS[1], ITEMS[2]],
      m = el(g, 'mask', {
        id: 'm' + id,
        maskUnits: 'userSpaceOnUse',
        x: 0,
        y: 0,
        width: 1200,
        height: 760
      });
    el(m, 'rect', {
      width: 1200,
      height: 760,
      fill: '#fff'
    });
    for (const v of top) el(m, 'path', {
      ...P(v),
      fill: '#000'
    });
    el(el(g, 'clipPath', {
      id: 'c' + id
    }), 'path', P(ITEMS[0]));
    const tea = el(g, 'g', {
      mask: `url(#m${id})`
    });
    el(tea, 'path', {
      ...P(ITEMS[0]),
      fill: SHAPED,
      'fill-opacity': .3
    });
    line(tea, 'path', P(ITEMS[0]), SHAPED);
    const edge = el(g, 'g', {
      'clip-path': `url(#c${id})`
    });
    for (const v of top) line(edge, 'path', P(v), SHAPED)
  };
  const joint = g => mark(g, {
    d: UNION,
    transform: TF(ITEMS[4])
  });
  // the tea and the pasta overlap, so they are one shape too: one fill, and each outline hidden inside the other item
  const joinTP = g => {
    const A = P(ITEMS[0]),
      B = P(ITEMS[2]),
      f = el(g, 'g', {
        opacity: .3
      });
    for (const a of [A, B]) el(f, 'path', {
      ...a,
      fill: SHAPED
    });
    for (const [a, b] of [
        [A, B],
        [B, A]
      ]) {
      const id = 'j' + ++mn,
        m = el(g, 'mask', {
          id,
          maskUnits: 'userSpaceOnUse',
          x: -100,
          y: -100,
          width: 1400,
          height: 960
        });
      el(m, 'rect', {
        x: -100,
        y: -100,
        width: 1400,
        height: 960,
        fill: '#fff'
      });
      el(m, 'path', {
        ...b,
        fill: '#000'
      });
      line(el(g, 'g', {
        mask: `url(#${id})`
      }), 'path', a, SHAPED)
    }
  };
  // what the segmentation marks: 3 shapes for 5 items (V.K. 12-18)
  const shapes = g => {
    mark(g, P(ITEMS[1]));
    joint(g);
    joinTP(g)
  };
  // a point of item v in camera units, and whether a point lies inside a polygon
  const world = (v, [x, y]) => {
      const a = v[3] * Math.PI / 180;
      return [v[1] + v[4] * (x * Math.cos(a) - y * Math.sin(a)), v[2] + v[4] * (x * Math.sin(a) + y * Math.cos(a))]
    },
    inside = (q, poly) => {
      let c = false;
      for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const [xi, yi] = poly[i], [xj, yj] = poly[j];
        if ((yi > q[1]) !== (yj > q[1]) && q[0] < (xj - xi) * (q[1] - yi) / (yj - yi) + xi) c = !c
      }
      return c
    };
  // the border between the tea and the pasta: the edge of the pasta where it lies on the tea, in camera units
  const TPCUT = (() => {
    const tea = [[-95, -62], [95, -62], [95, 62], [-95, 62]].map(q => world(ITEMS[0], q)),
      R = [[-135, -50], [135, -50], [135, 50], [-135, 50]],
      n = 1600,
      ring = [];
    for (let k = 0; k < n; k++) {
      const t = k / n * 4,
        e = Math.floor(t),
        f = t - e,
        a = R[e],
        b = R[(e + 1) % 4];
      ring.push(world(ITEMS[2], [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]))
    }
    const s = ring.findIndex(q => !inside(q, tea)),
      pts = [];
    for (let k = 1; k <= n; k++) {
      const q = ring[(s + k) % n];
      if (inside(q, tea)) pts.push(q.map(v => +v.toFixed(1)));
      else if (pts.length) break
    }
    return pts
  })();
  // the first part p (0 to 1) of a line through points, as a path
  const part = (pts, p) => {
    const seg = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1])),
      T = seg.reduce((a, b) => a + b, 0);
    let left = p * T,
      d = `M${pts[0]}`;
    for (let i = 0; i < seg.length && left > 0; i++) {
      const f = Math.min(1, left / seg[i]),
        a = pts[i],
        b = pts[i + 1];
      d += `L${a[0] + (b[0] - a[0]) * f},${a[1] + (b[1] - a[1]) * f}`;
      left -= seg[i]
    }
    return d
  };
  // boxes that stop at the tea, so its shape stays clean
  const boxesOff = (g, list) => {
    const id = 'b' + ++mn,
      m = el(g, 'mask', {
        id,
        maskUnits: 'userSpaceOnUse',
        x: 0,
        y: 0,
        width: 1200,
        height: 760
      });
    el(m, 'rect', {
      width: 1200,
      height: 760,
      fill: '#fff'
    });
    for (const n of [0, 1, 2]) el(m, 'path', {
      d: SHAPE[ITEMS[n][0]],
      transform: TF(ITEMS[n]),
      fill: n ? '#fff' : '#000'
    });
    boxes(el(g, 'g', {
      mask: `url(#${id})`
    }), list)
  };
  // both together: the four boxes, and the tea from the second model
  const both = g => {
    boxesOff(g, ITEMS.slice(1));
    teaShape(g)
  };
  const pill = (g, x, y, t, f, c) => {
    const w = t.length * f * .56 + f * 1.1,
      q = el(g, 'g');
    el(q, 'rect', {
      x: x - w / 2,
      y: y - f * .75,
      width: w,
      height: f * 1.5,
      rx: f * .75,
      fill: c,
      stroke: '#fff',
      'stroke-width': 3,
      'vector-effect': 'non-scaling-stroke'
    });
    word(q, x, y + f * .34, t, f)
  };
  // the station
  const st = $('stage'),
    wrap = el(st, 'g'),
    sc = el(wrap, 'g'),
    p = pen(st, sc);
  const shelf = el(sc, 'g', {
      opacity: .45
    }),
    sp = pen(st, shelf);
  for (const y of [190, 350, 510]) {
    sp('line', [20, y, 1180, y], {
      strokeWidth: 3
    });
    for (let x = 30; x < 1150;) {
      const w = 26 + rnd() * 44,
        h = 50 + rnd() * 62;
      sp('rectangle', [x, y - h, w, h], {
        fill: ['#ffb3cf', '#ffe08a', '#b9e6ff', '#c7f0cf', '#e0ccff'][Math.floor(rnd() * 5)],
        strokeWidth: 1.5
      });
      x += w + 6 + rnd() * 16
    }
  }
  el(sc, 'rect', {
    x: 395,
    y: 60,
    width: 350,
    height: 480,
    fill: '#fff',
    'fill-opacity': .75
  });
  const cone = el(sc, 'path', {
    d: 'M556,196L402,536L718,536Z',
    fill: '#ffd53d',
    'fill-opacity': .3
  });
  p('path', ['M716,534L716,150Q716,140 706,140L556,140'], {
    strokeWidth: 9,
    roughness: .6
  });
  p('rectangle', [522, 130, 70, 44], {
    fill: '#3b3b46'
  });
  p('circle', [557, 180, 28], {
    fill: '#8fd3f5'
  });
  const led = p('circle', [579, 143, 9], {
    fill: '#e8453c',
    roughness: .3
  });
  p('rectangle', [330, 580, 850, 200], {
    fill: '#8fd0ea'
  });
  p('line', [330, 612, 1180, 612]);
  p('rectangle', [440, 552, 240, 28], {
    fill: '#cfd3da'
  });
  p('rectangle', [392, 536, 336, 17], {
    fill: '#f3f5f8'
  });
  p('rectangle', [478, 626, 164, 58], {
    fill: 'var(--ink)'
  });
  const kg = word(sc, 560, 668, '2.080 kg', 32, '#8dffb0');
  for (const [k, x, w, r] of [
      ['pasta', 574, .7, -90],
      ['tea', 560, .6, -90],
      ['milk', 622, .62, -90],
      ['soda', 684, .52, -90]
    ]) prod(st, sc, k, `translate(${x},${536-SZ[k][0]*w/2}) rotate(${r}) scale(${w})`);
  p('rectangle', [906, 394, 44, 186], {
    fill: '#cfd3da'
  });
  p('path', ['M726,150Q726,136 740,136L1120,136Q1134,136 1134,150L1134,392Q1134,405 1120,405L740,405Q726,405 726,392Z'], {
    fill: '#3b3b46'
  });
  const X0 = 740,
    Y0 = 150,
    K = 380 / 1200,
    scr = el(sc, 'g', {
      transform: `translate(${X0},${Y0}) scale(${K})`
    }),
    cam = el(scr, 'g');
  plate(st, cam);
  ITEMS.forEach(v => prod(st, cam, v[0], TF(v)));
  // shopper
  p('path', ['M40,780C40,560 70,452 180,446C292,450 322,560 322,780Z'], {
    fill: '#ff8a66'
  });
  {
    const g = el(sc, 'g', {
        transform: 'translate(180,318) scale(1.06)'
      }),
      d = pen(st, g),
      l = (q, o) => d('path', [q], o),
      HC = {
        fill: '#7b4a2c'
      };
    l('M-20,-92C-90,-95 -108,-30 -98,20C-92,60 -120,90 -104,130C-80,150 -50,140 -40,112L40,112C50,140 84,150 106,128C118,92 92,60 98,18C108,-34 84,-98 14,-94C2,-100 -10,-98 -20,-92Z', HC);
    l('M-18,58L-20,128L20,128L18,58Z', {
      fill: '#f3c3a2'
    });
    l('M-51,-10C-53,40 -30,76 0,79C30,76 53,40 51,-10C48,-60 -48,-60 -51,-10Z', {
      fill: '#f9d2b4'
    });
    for (const x of [-21, 21]) d('circle', [x, 14, 33], {
      roughness: .9
    }), d('circle', [x + 5, 17, 7], {
      fill: INK,
      roughness: .6
    }), l(`M${x-13},-12Q${x},-20 ${x+13},-12`);
    l('M-5,12Q0,7 5,12');
    l('M3,24Q10,36 0,37');
    l('M-17,51Q0,65 18,50');
    l('M-58,18C-68,-40 -42,-84 6,-86C54,-84 68,-40 59,18C54,-12 42,-32 18,-46C-4,-26 -44,-20 -58,18Z', HC)
  }
  const drop = el(sc, 'g');
  prod(st, drop, 'choco', 'translate(466,506) scale(.55)');
  const arm = el(sc, 'g');
  {
    const a = pen(st, arm);
    a('path', ['M248,500C300,470 350,452 396,446L404,482C360,490 316,520 282,566Z'], {
      fill: '#ff7a59'
    });
    a('path', ['M396,446C414,440 440,446 446,458C440,470 420,486 402,484Z'], {
      fill: '#f9d2b4'
    })
  }
  // list on the screen
  const list = el(scr, 'g');
  {
    el(list, 'rect', {
      width: 1200,
      height: 760,
      fill: '#fff'
    });
    word(list, 600, 96, 'Your products', 62, 'var(--ink)')
  }
  const rows = ['Tea', 'Milk', 'Pasta', 'Soda', 'Choco milk'].map((t, i) => {
    const g = el(list, 'g'),
      y = 160 + i * 86,
      v = ITEMS[i];
    prod(st, g, v[0], `translate(210,${y}) scale(.62)`);
    const n = word(g, 380, y + 18, t, 52, 'var(--ink)');
    n.setAttribute('text-anchor', 'start');
    pen(st, g)('path', [`M1010,${y}L1036,${y+26}L1084,${y-30}`], {
      stroke: '#0a8a56',
      strokeWidth: 6
    });
    return g
  });
  const plan = el(scr, 'g');
  {
    el(plan, 'rect', {
      x: 0,
      y: 636,
      width: 1200,
      height: 124,
      fill: '#fff'
    });
    word(plan, 560, 606, 'All products: 2.180 kg = scale', 42, 'var(--ink)');
    pen(st, plan)('path', ['M1010,594L1036,620L1084,564'], {
      stroke: '#0a8a56',
      strokeWidth: 6
    });
    [
      ['Fix the list', 40],
      ['Ask for help', 425],
      ['Pay', 810]
    ].forEach(([t, x]) => {
      el(plan, 'rect', {
        x,
        y: 650,
        width: 350,
        height: 88,
        rx: 18,
        fill: '#fff',
        stroke: MARK,
        'stroke-width': 3,
        'stroke-dasharray': '9 7',
        'vector-effect': 'non-scaling-stroke'
      });
      word(plan, x + 175, 711, t, 46, MARK)
    })
  }
  // steps 2 and 3: Segmentation (raw shapes, high recall), then Detection (boxes split the shapes) (V.K. 12-18).
  // mk = all marks, one layer each. While items are in focus, mk fades out and a fog takes over: the picture is sharp only in a soft hole,
  // the other marks are blurred, and the marks of the items in focus are sharp on top. Pills are always on top.
  cam.setAttribute('id', 'camv');
  const find = el(scr, 'g'),
    mkO = el(find, 'g'),
    mk = el(mkO, 'g', {
      id: 'mk'
    }),
    [sM, sCS, sCSc, sTP, sTPc, sT, bM, bP, pB, fB] = ['sM', 'sCS', 'sCSc', 'sTP', 'sTPc', 'sT', 'bM', 'bP', 'pB', 'fB'].map(id => el(mk, 'g', {
      id,
      opacity: 0
    }));
  mark(sM, P(ITEMS[1]));
  joint(sCS);
  const cg = el(sCSc, 'g', {
    transform: TF(ITEMS[4])
  });
  line(cg, 'path', {
    d: CUT
  }, SHAPED);
  const cutCS = [...cg.children],
    CSCUT = [[CX[0], 48], [CX[1], 48]]; // the cut lines grow from one end to the other
  joinTP(sTP);
  line(sTPc, 'path', {
    d: 'M0,0'
  }, SHAPED);
  const cutTP = [...sTPc.children];
  teaShape(sT);
  boxes(bM, [ITEMS[1]]);
  boxes(bP, [ITEMS[2]]);
  boxes(pB, [ITEMS[3], ITEMS[4]]);
  boxesOff(fB, [ITEMS[1], ITEMS[2]]);
  el(el(find, 'filter', {
    id: 'fogF',
    x: -.05,
    y: -.05,
    width: 1.1,
    height: 1.1
  }), 'feGaussianBlur', {
    stdDeviation: 10
  });
  el(el(find, 'filter', {
    id: 'holeF',
    filterUnits: 'userSpaceOnUse', // the whole picture: a short line's own box would cut its soft edge
    x: -100,
    y: -100,
    width: 1400,
    height: 960
  }), 'feGaussianBlur', {
    stdDeviation: 6
  });
  const FOG = [],
    fog = (hole, blur, sharp) => {
      const id = 'h' + ++mn,
        m = el(find, 'mask', {
          id,
          maskUnits: 'userSpaceOnUse',
          x: -100,
          y: -100,
          width: 1400,
          height: 960
        });
      el(m, 'rect', {
        x: -100,
        y: -100,
        width: 1400,
        height: 960,
        fill: '#fff'
      });
      hole(el(m, 'g', {
        filter: 'url(#holeF)'
      }));
      const g = el(find, 'g', {
          opacity: 0,
          style: 'display:none'
        }),
        b = el(g, 'g', {
          filter: 'url(#fogF)'
        });
      el(el(b, 'g', {
        mask: `url(#${id})`
      }), 'use', {
        href: '#camv'
      });
      for (const n of blur) el(b, 'use', {
        href: '#' + n.id
      });
      el(g, 'rect', {
        width: 1200,
        height: 760,
        fill: '#fff',
        'fill-opacity': .3,
        mask: `url(#${id})`
      });
      for (const n of sharp) el(g, 'use', {
        href: '#' + n.id
      });
      FOG.push(g);
      return g
    },
    holePath = (h, a) => el(h, 'path', {
      ...a,
      fill: '#000',
      stroke: '#000',
      'stroke-width': 20
    }),
    gP = fog(h => holePath(h, {
      d: UNION,
      transform: TF(ITEMS[4])
    }), [sM, sTP, sTPc, sT, bM, bP, fB], [sCS, sCSc, pB]),
    gX = fog(h => {
      holePath(h, P(ITEMS[0]));
      holePath(h, P(ITEMS[2]))
    }, [sM, sCS, sCSc, sT, bM, pB, fB], [sTP, sTPc, bP]),
    // border-line focus (V.K. 12-18): only a band around the line the detection draws stays sharp
    gL1 = fog(h => el(h, 'path', {
      d: CUT,
      transform: TF(ITEMS[4]),
      fill: 'none',
      stroke: '#000',
      'stroke-width': 40,
      'stroke-linecap': 'round'
    }), [sM, sCS, sTP, sTPc, sT, bM, bP, pB, fB], [sCSc]),
    gL2 = fog(h => el(h, 'path', {
      d: part(TPCUT, 1),
      fill: 'none',
      stroke: '#000',
      'stroke-width': 60,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round'
    }), [sM, sCS, sCSc, sTP, sT, bM, bP, pB, fB], [sTPc]);
  const [pS, p1, p2, q1, q2, pD, pF] = [...Array(7)].map(() => el(find, 'g', {
    opacity: 0
  }));
  pill(pS, 600, 46, 'Segmentation: 3 shapes', 50, SHAPED);
  pill(p1, 185, 680, 'one shape', 38, SHAPED);
  pill(p2, 185, 680, 'two items', 38, MARK);
  pill(q1, 930, 420, 'one shape', 38, SHAPED);
  pill(q2, 930, 420, 'two items', 38, MARK);
  pill(pD, 600, 46, 'Detector: 4 boxes', 50, MARK);
  // the final picture: four boxes and the tea from the segmentation
  pill(pF, 345, 46, 'Detector: 4', 50, MARK);
  el(pF, 'circle', {
    cx: 562,
    cy: 46,
    r: 27,
    fill: '#fff'
  });
  word(pF, 562, 64, '+', 54, INK);
  pill(pF, 840, 46, 'Segmentation: 1', 50, SHAPED);
  // step 4: cut out and turn
  const C = ITEMS[4],
    RX = X0 + C[1] * K,
    RY = Y0 + C[2] * K,
    cut = el(scr, 'g');
  el(cut, 'rect', {
    x: -400,
    y: -300,
    width: 2000,
    height: 1500,
    fill: '#fff',
    'fill-opacity': .93
  });
  prod(st, cut, 'choco', TF(C));
  {
    const g = el(cut, 'g', {
      transform: TF(C)
    });
    el(g, 'rect', {
      x: -115,
      y: -53,
      width: 230,
      height: 106,
      rx: 12,
      fill: 'none',
      stroke: SHAPED,
      'stroke-width': 4,
      'stroke-dasharray': '11 8',
      'vector-effect': 'non-scaling-stroke'
    });
    el(g, 'line', {
      x1: -150,
      x2: 150,
      y1: 0,
      y2: 0,
      stroke: MARK,
      'stroke-width': 4,
      'vector-effect': 'non-scaling-stroke'
    });
    for (const x of [-150, 150]) el(g, 'circle', {
      cx: x,
      cy: 0,
      r: 6,
      fill: MARK
    })
  }
  const level = el(st, 'line', {
    x1: RX - 110,
    x2: RX + 110,
    y1: RY,
    y2: RY,
    stroke: INK,
    'stroke-width': 3,
    'stroke-dasharray': '9 8',
    'vector-effect': 'non-scaling-stroke'
  });
  // step 4: the map of products
  const map = el(st, 'g', {
      class: 'in2'
    }),
    mp = pen(st, map);
  el(map, 'rect', {
    width: 1200,
    height: 760,
    fill: '#fff'
  });
  word(map, 200, 60, 'New item', 34, 'var(--ink)');
  prod(st, map, 'choco', 'translate(200,150) scale(1.15)');
  label(map, 112, 282, 'scale: +100 g', 27, 'var(--ink)');
  mp('path', ['M420,40Q800,14 1160,40Q1182,240 1162,478Q800,496 424,478Q404,240 420,40Z'], {
    fill: '#f3f0ff',
    strokeWidth: 2
  });
  const near = [];
  for (const [k, x, y, c] of [
      ['milk', 520, 160, '#4a90e8'],
      ['tea', 525, 395, '#4fae6a'],
      ['choco', 758, 300, '#7b4a2c'],
      ['dark', 880, 165, '#7b4a2c'],
      ['nuts', 915, 410, '#7b4a2c'],
      ['pasta', 1070, 150, '#e09a12'],
      ['soda', 1086, 370, '#e8453c']
    ]) {
    for (let i = 0; i < 9; i++) {
      const a = rnd() * 6.28,
        r = 22 + rnd() * 48,
        q = [x + Math.cos(a) * r, y + Math.sin(a) * r * .8];
      el(map, 'circle', {
        cx: q[0],
        cy: q[1],
        r: 9,
        fill: c,
        'fill-opacity': .75
      });
      if (k === 'choco') near.push(q)
    }
    el(map, 'circle', {
      cx: x,
      cy: y,
      r: 11,
      fill: '#fff',
      stroke: c,
      'stroke-width': 5
    });
    prod(st, map, k, `translate(${x},${y-84}) scale(.46)`)
  }
  const rays = el(map, 'g');
  near.forEach(q => el(rays, 'line', {
    x1: 738,
    y1: 318,
    x2: q[0],
    y2: q[1],
    stroke: MARK,
    'stroke-width': 3,
    'vector-effect': 'non-scaling-stroke'
  }));
  const dot = el(map, 'circle', {
      r: 15,
      fill: MARK,
      stroke: '#fff',
      'stroke-width': 4
    }),
    cards = el(map, 'g');
  [
    ['choco', 60, .94, '100 g', 1],
    ['dark', 435, .8, '85 g', 0],
    ['nuts', 810, .74, '120 g', 0]
  ].forEach(([k, x, v, w, ok]) => {
    const g = el(cards, 'g'),
      d = pen(st, g);
    d('rectangle', [x, 516, 335, 222], {
      fill: ok ? '#fff0b8' : '#fff',
      strokeWidth: ok ? 4 : 2
    });
    prod(st, g, k, `translate(${x+108},576) scale(.72)`);
    el(g, 'rect', {
      x: x + 22,
      y: 640,
      width: 290,
      height: 22,
      rx: 8,
      fill: '#e4e4ea'
    });
    el(g, 'rect', {
      x: x + 22,
      y: 640,
      width: 290 * v,
      height: 22,
      rx: 8,
      fill: MARK
    });
    const a = word(g, x + 22, 711, 'weight ' + w, 30, 'var(--ink)');
    a.setAttribute('text-anchor', 'start');
    d('path', [ok ? `M${x+248},698L${x+264},716L${x+298},676` : `M${x+256},680L${x+290},714M${x+290},680L${x+256},714`], {
      stroke: ok ? '#0a8a56' : '#c22',
      strokeWidth: 6
    })
  });
  // steps
  const full = [0, 0, 1200, 760, 0],
    cv = [X0, Y0, 380, 240.7, 0],
    w3 = [RX - 84, RY - 53.2, 168, 106.4, 0],
    mid = [690, 118, 480, 304, 0];
  const S = [
    ['Scale', 'Put a product on the scale', 'The weight jumps and then stands still. That is the signal: the camera above takes a few pictures.', full],
    ['Segmen\u00adtation', 'A segmentation model marks shapes', 'It finds almost everything, also the tea. But items that touch become one shape: here 3 shapes for 5 items.', cv, find],
    ['Detec\u00adtion', 'A detector splits the shapes', 'The detector draws a box around each item it finds. The boxes split each joint shape into items. The tea has no box, but its part of the shape is left, so all five are found.', cv, find],
    ['Align', 'Cut it out and turn it', 'Each item is cut out and turned until its long side is horizontal. Now the same product always lies the same way.', [...w3.slice(0, 4), -C[3]], cut],
    ['Recog\u00adnition', 'Compare it with known products', 'On this map, similar products are close to each other. The nearest ones are the candidates, and the weight helps to choose between them.', full, map],
    ['Repeat', 'Next product, same steps', 'Each new picture is matched with the one before, so no product is counted twice. The list grows with every product.', [385, 104, 790, 500.3, 0], list],
    ['Pay', 'Check the list and pay', 'When nothing new comes for a few seconds, the shopper gets the list. The scale checks it: the weights of all products must add up to the total. The dashed buttons were planned, but not built.', mid, list]
  ];
  S.more = [500, 11950, 17280, 500, 1860, 1650, 500]; // Recognition and Repeat: their animations 1.5x longer (V.K. 12-18)
  // V.K.: every step +0.5 s; Find became Segmentation (raw shapes, a focus on each joint shape) + Detection (a focus on each pair and its border line); both 1.5x slower (12-18)
  let i = 0,
    cur = [...full],
    raf, raf2;
  const still = matchMedia('(prefers-reduced-motion:reduce)'),
    put = () => {
      st.setAttribute('viewBox', cur.slice(0, 4).join(' '));
      wrap.setAttribute('transform', `rotate(${cur[4]} ${RX} ${RY})`)
    };
  // camera between two views: the zoom changes at an even speed
  const ease = k => k < .5 ? 4 * k ** 3 : 1 - ((2 - 2 * k) ** 3) / 2,
    mix = (a, to, e) => {
      const w = a[2] * (to[2] / a[2]) ** e,
        q = a[2] === to[2] ? e : (w - a[2]) / (to[2] - a[2]);
      return [a[0] + (to[0] - a[0]) * q, a[1] + (to[1] - a[1]) * q, w, a[3] + (to[3] - a[3]) * q, a[4] + (to[4] - a[4]) * e]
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
  const play = (ms, fn, wait = 950) => {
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
  const vis = (n, on) => {
    n.style.display = on ? '' : 'none'
  };
  // Detection: small zooms inside the camera picture (x0, y0, x1, y1 in its units)
  const look = (x0, y0, x1, y1) => [X0 + x0 * K, Y0 + y0 * K, (x1 - x0) * K, (y1 - y0) * K, 0],
    fit = (x0, y0, x1, y1) => {
      const w = Math.max(x1 - x0, (y1 - y0) * 1200 / 760),
        h = w * 760 / 1200,
        x = Math.min(1200 - w / 2, Math.max(w / 2, (x0 + x1) / 2)),
        y = Math.min(760 - h / 2, Math.max(h / 2, (y0 + y1) / 2));
      return look(x - w / 2, y - h / 2, x + w / 2, y + h / 2)
    }, // the smallest view with the picture's shape around a box, inside the picture
    around = list => {
      const R = list.map(rectOf);
      return fit(Math.min(...R.map(r => r[0])) - 30, Math.min(...R.map(r => r[1])) - 30, Math.max(...R.map(r => r[0] + r[2])) + 30, Math.max(...R.map(r => r[1] + r[3])) + 30)
    }, // the items with their boxes, 30 units around them
    line2 = (pts, [x, y], m) => {
      const w = 9 * 38 * .56 + 38 * 1.1,
        X = [...pts.map(q => q[0]), x - w / 2, x + w / 2],
        Y = [...pts.map(q => q[1]), y - 29, y + 29];
      return fit(Math.min(...X) - m, Math.min(...Y) - m, Math.max(...X) + m, Math.max(...Y) + m)
    }, // a border line and its 'two items' pill
    PAIR = around([ITEMS[3], ITEMS[4]]),
    TP = around([ITEMS[0], ITEMS[2]]),
    L1 = line2([world(ITEMS[4], [CX[0], 48]), world(ITEMS[4], [CX[1], 48])], [185, 680], 30),
    L2 = fit(595, 178, 855, 342), // the short tea + pasta line, with its pill moved next to it (qAt)
    qAt = z => [q1, q2].forEach(g => g.setAttribute('transform', z ? `translate(${930 - 154 * z},${420 - 108 * z}) scale(${1 - 16 / 38 * z}) translate(-930,-420)` : ''));
  const up = (k, a, b) => Math.min(1, Math.max(0, (k - a) / (b - a))),
    op = (g, v) => {
      g.setAttribute('opacity', v);
      if (FOG.includes(g)) g.style.display = v ? '' : 'none'
    },
    camAt = (t, segs) => {
      let z = null;
      for (const [a, b, A, B] of segs)
        if (t >= a) z = t < b ? mix(A, B, ease(up(t, a, b))) : [...B];
      if (z) {
        cur = z;
        put()
      }
    }, // camera moves [from, to, view A, view B]; before the first one it is left alone
    cuts = (c1, c2) => {
      cutCS.forEach(q => q.setAttribute('d', part(CSCUT, c1)));
      cutTP.forEach(q => q.setAttribute('d', part(TPCUT, c2)))
    };
  let mt;
  // Segmentation in ms of its 13.8 s (V.K. 12-18: each joint shape in focus, the rest blurred; animations 1.5x longer):
  // shapes, zoom to the chocolate + soda, 'one shape', zoom out, zoom to the tea + pasta, 'one shape', zoom out
  const segAt = k => {
    const t = k * 13800,
      u = (a, b) => up(t, a, b),
      a = u(0, 900),
      fP = u(2400, 3300) * (1 - u(5550, 6450)),
      fX = u(8850, 9750) * (1 - u(12000, 12900));
    for (const g of [sCSc, sTPc, sT, bM, bP, pB, fB, gL1, gL2, p2, q2, pD, pF]) op(g, 0);
    qAt(0);
    op(gP, fP);
    op(gX, fX);
    op(mkO, 1 - Math.max(fP, fX));
    for (const g of [sM, sCS, sTP]) op(g, a);
    op(pS, a * (1 - u(1500, 2100) * (1 - u(6750, 7350)) - u(7950, 8550) * (1 - u(13200, 13800)))); // the top pill would peek into the zoomed views
    op(p1, u(3300, 4050));
    op(q1, u(9750, 10500));
    cuts(0, 0);
    camAt(t, [
      [1500, 3300, cv, PAIR],
      [5550, 7350, PAIR, cv],
      [7950, 9750, cv, TP],
      [12000, 13800, TP, cv]
    ])
  };
  // Detection in ms of its 20.6 s (V.K. 12-18: animations 1.5x longer). For each pair: zoom to it (blur), zoom a bit closer to its border line
  // (only the line stays sharp), the line is drawn, 'one shape' turns into 'two items', zoom out. The final picture fades in during the last zoom out.
  const detAt = (k, from) => {
    const t = k * 20600,
      u = (a, b) => up(t, a, b),
      a = from ? 1 : u(0, 600), // coming from Segmentation, the shapes are already there
      box = u(0, 900),
      c1 = u(6100, 7000),
      c2 = u(15950, 16850),
      fin = u(19700, 20600),
      fP = u(2400, 3300) * (1 - u(4800, 5700)),
      f1 = u(3900, 4800) * (1 - u(8950, 9850)),
      fX = u(12250, 13150) * (1 - u(14650, 15550)),
      f2 = u(13750, 14650) * (1 - u(18800, 19700));
    op(gP, fP);
    op(gL1, f1);
    op(gX, fX);
    op(gL2, f2);
    op(mkO, 1 - Math.max(fP, f1, fX, f2));
    for (const g of [sM, sCS, sTP]) op(g, a * (1 - fin));
    op(sCSc, 1 - fin);
    op(sTPc, 1 - fin);
    cuts(c1, c2);
    op(sT, fin);
    op(bM, box * (1 - fin));
    op(bP, box * (1 - fin));
    op(pB, box);
    op(fB, fin);
    op(pS, a * (1 - box));
    op(pD, box * (1 - u(1500, 2100))); // its pill would peek into the zoomed views
    op(pF, fin);
    op(p1, a * (1 - u(7000, 7750)));
    op(p2, u(7000, 7750) * (1 - fin));
    op(q1, a * (1 - u(16850, 17600)));
    op(q2, u(16850, 17600) * (1 - fin));
    qAt(ease(u(13750, 15550)) * (1 - ease(u(18800, 20600)))); // the pill goes with the camera
    camAt(t, [
      [1500, 3300, cv, PAIR],
      [3900, 5700, PAIR, L1],
      [8950, 10750, L1, cv],
      [11350, 13150, cv, TP],
      [13750, 15550, TP, L2],
      [18800, 20600, L2, cv]
    ])
  };
  const weigh = k => {
    const d = Math.min(1, k / .18),
      u = Math.max(0, (k - .18) / .5);
    drop.setAttribute('transform', `translate(${-8*(1-d)},${-62*(1-d)})`);
    arm.setAttribute('transform', u > 0 ? `translate(${-70*Math.min(1,u*2)},0)` : '');
    const w = k < .18 ? 2.08 : 2.18 + .35 * Math.exp(-6 * u) * Math.cos(26 * u) * (u < 1 ? 1 : 0);
    kg.textContent = (k >= .68 ? 2.18 : w).toFixed(3) + ' kg';
    kg.setAttribute('fill', k >= .68 ? '#8dffb0' : '#ffd53d');
    const fl = k > .7 && k < 1 && Math.floor((k - .7) / .05) % 2 === 0;
    cone.setAttribute('fill-opacity', fl ? .85 : .3);
    led.style.opacity = k >= .68 ? 1 : .25
  };
  const search = k => {
    const a = Math.min(1, k / .5),
      e = a * a * (3 - 2 * a);
    dot.setAttribute('cx', 200 + (738 - 200) * e);
    dot.setAttribute('cy', 150 + (318 - 150) * e - 60 * Math.sin(Math.PI * e));
    vis(rays, k > .55);
    [...cards.children].forEach((c, n) => vis(c, k > .66 + n * .12))
  };
  $('steps').innerHTML = S.map((s, n) => `<button id="s${n}">${s[0]}</button>`).join('');
  const text = n => {
    const s = S[n];
    $('say').innerHTML = `<h3>${s[1]}</h3><p>${s[2]}</p>`;
    S.forEach((_, k) => $('s' + k).setAttribute('aria-pressed', k === n));
    $('count').textContent = `Step ${n+1} of ${S.length}`
  };
  // steps: 0 Scale, 1 Segmentation, 2 Detection, 3 Align, 4 Recognition, 5 Repeat, 6 Pay (long labels may break at the soft hyphen on narrow screens), 4 Match, 5 Repeat, 6 Pay
  const show = (n, move = true) => {
    const was = i,
      keep = n === 4 && was === 3;
    i = n;
    cancelAnimationFrame(raf2);
    clearTimeout(mt);
    map.removeAttribute('transform');
    const s = S[n];
    text(n);
    for (const g of [find, cut, map, list]) vis(g, g === s[4] || keep && g === cut);
    vis(plan, n === 6);
    vis(level, n === 3 || keep);
    weigh(1);
    const a = gap(S, n),
      w0 = move ? 700 : 500;
    if (n === 0) play(a - w0, weigh, w0);
    if (n === 1) play(a - 250, segAt, 250);
    if (n === 2) play(a - 250, k => detAt(k, was === 1), 250);
    if (n === 4) play(a - 250, search, 250);
    if (n === 5) play(a - 300, k => {
      weigh(Math.min(1, Math.max(0, (k - .4) / .5)));
      rows.forEach((r, q) => vis(r, q < 4 ? k * 10 >= q + .4 : k > .92))
    }, 300);
    if (n === 6) rows.forEach(r => vis(r, 1));
    if (n === 4 && move) {
      map.setAttribute('transform', `translate(${cur[0]},${cur[1]}) scale(${cur[2]/1200})`);
      mt = setTimeout(() => {
        if (i !== 4) return;
        map.removeAttribute('transform');
        vis(cut, false);
        vis(level, false);
        cur = [...full, 0];
        put()
      }, still.matches ? 0 : 520)
    } // Align -> Match: the map fades in over the last picture, then the camera resets behind it
    else if (n === 4 || S[i] === s && cur[4] && n !== 3) {
      cur = [...s[3]]
    }
    if (move) n === 4 ? 0 : n === 3 ? (cur = cur[2] > 700 ? [...cv] : cur, fly([...w3], 0, (a - 400) / 2), setTimeout(() => i === 3 && fly(s[3], 0, (a - 400) / 2), still.matches ? 30 : (a - 400) / 2 + 400)) : fly(s[3], 0, n === 6 ? a : 900);
    else put()
  };
  S.forEach((_, k) => $('s' + k).onclick = () => show(k));
  show(0, false);
  walk({
    S,
    text,
    show,
    step: () => i
  });
  // two models
  for (const [id, f] of [
      ['det', g => boxes(g)],
      ['seg', g => shapes(g)],
      ['both', both]
    ]) {
    const g = $(id);
    g.setAttribute('viewBox', '60 0 1080 760');
    const q = el(g, 'g');
    plate(g, q);
    ITEMS.forEach(v => prod(g, q, v[0], TF(v)));
    f(q)
  }
  // align
  const six = [
    ['milk', -38, 10, -8, .8],
    ['soda', 64, -14, 10, .95],
    ['choco', 33, 8, 14, .8],
    ['pasta', -71, -6, 0, .72],
    ['tea', 118, 12, -6, .85],
    ['nuts', -147, 0, 8, .85]
  ].map(([k, ...v]) => {
    const g = el($('poses'), 'svg', {
        class: 'paper',
        viewBox: '-150 -130 300 260',
        role: 'img',
        'aria-label': k
      }),
      q = el(g, 'g');
    prod(g, q, k);
    el(g, 'line', {
      x1: -150,
      x2: 150,
      y1: 72,
      y2: 72,
      stroke: MARK,
      'stroke-width': 3,
      'stroke-dasharray': '8 7',
      'vector-effect': 'non-scaling-stroke'
    });
    return [q, v]
  });
  let neat = false;
  const tidy = on => {
    neat = on;
    six.forEach(([q, [a, x, y, z]]) => q.style.transform = on ? 'translate(0px,0px) rotate(0deg) scale(1)' : `translate(${x}px,${y}px) rotate(${a}deg) scale(${z})`);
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
  seen.observe($('poses'));
  // five scans
  [
    [0, 1],
    [58, .9],
    [-35, .95],
    [180, 1],
    [-82, .9]
  ].forEach(([a, z], n) => {
    const g = el($('scans'), 'svg', {
      class: 'paper',
      viewBox: '-150 -130 300 260',
      role: 'img',
      'aria-label': 'Scan ' + (n + 1)
    });
    prod(g, g, 'tea', `rotate(${a}) scale(${z})`);
    for (const [x, y, u, v] of [
        [-136, -116, 1, 1],
        [136, -116, -1, 1],
        [-136, 116, 1, -1],
        [136, 116, -1, -1]
      ]) el(g, 'path', {
      d: `M${x+30*u},${y}H${x}V${y+30*v}`,
      fill: 'none',
      stroke: MARK,
      'stroke-width': 5,
      'vector-effect': 'non-scaling-stroke'
    });
    word(g, -112, -84, n + 1, 36, MARK)
  });
  {
    const g = el($('scans'), 'svg', {
      class: 'paper',
      viewBox: '-150 -130 300 260',
      role: 'img',
      'aria-label': 'Five new dots in the database'
    });
    el(g, 'rect', {
      x: -150,
      y: -130,
      width: 300,
      height: 260,
      fill: '#f3f0ff'
    });
    for (const [x, y, c] of [
        [-92, -70, '#4a90e8'],
        [92, -74, '#e09a12'],
        [98, 10, '#e8453c']
      ])
      for (let n = 0; n < 6; n++) el(g, 'circle', {
        cx: x + (rnd() - .5) * 62,
        cy: y + (rnd() - .5) * 56,
        r: 7,
        fill: c,
        'fill-opacity': .5
      });
    for (const [x, y] of [
        [-60, 22],
        [-34, 0],
        [-22, 36],
        [-52, 54],
        [-4, 14]
      ]) el(g, 'circle', {
      cx: x,
      cy: y,
      r: 10,
      fill: '#4fae6a',
      stroke: 'var(--ink)',
      'stroke-width': 2.5
    });
    word(g, 4, 112, 'in the database', 27, 'var(--ink)')
  }
  // before and after
  const eye = (d, x) => {
    d('line', [x, 0, x, 28], {
      strokeWidth: 6
    });
    d('rectangle', [x - 32, 28, 64, 38], {
      fill: '#3b3b46'
    });
    d('circle', [x, 74, 24], {
      fill: '#8fd3f5'
    })
  };
  {
    const g = $('was'),
      d = pen(g, g);
    el(g, 'path', {
      d: 'M300,84L90,330H510Z',
      fill: '#ffd53d',
      'fill-opacity': .4
    });
    eye(d, 300);
    d('line', [20, 326, 580, 326], {
      strokeWidth: 4
    });
    const b = ['M120,322C104,240 130,170 176,160C226,168 250,240 240,322Z', 'M352,322C340,230 366,164 420,158C470,166 496,240 480,322Z'];
    for (const [k, x, y, a, z] of [
        ['pasta', 300, 188, -64, .62],
        ['milk', 262, 214, -100, .6],
        ['soda', 348, 206, -80, .6],
        ['tea', 300, 262, 12, .8]
      ]) prod(g, g, k, `translate(${x},${y}) rotate(${a}) scale(${z})`);
    const e = pen(g, g);
    e('path', [b[0]], {
      fill: '#e9edf2'
    });
    e('path', [b[1]], {
      fill: '#ffc9dd'
    });
    e('path', ['M150,162C150,120 204,120 204,162M392,160C392,118 448,118 448,160'], {
      strokeWidth: 4
    });
    e('path', ['M236,322C230,262 262,232 300,230C342,232 366,266 358,322Z'], {
      fill: '#d7f0c8'
    })
  } {
    const g = $('now'),
      d = pen(g, g);
    el(g, 'path', {
      d: 'M300,84L120,296H480Z',
      fill: '#ffd53d',
      'fill-opacity': .4
    });
    eye(d, 300);
    d('rectangle', [170, 312, 260, 26], {
      fill: '#cfd3da'
    });
    d('rectangle', [110, 294, 380, 18], {
      fill: '#f3f5f8'
    });
    prod(g, g, 'milk', 'translate(200,219) rotate(-90) scale(.62)');
    prod(g, g, 'soda', 'translate(290,243) rotate(-90) scale(.6)');
    prod(g, g, 'choco', 'translate(404,265) scale(.6)')
  }
}
