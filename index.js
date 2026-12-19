// Home page: the five drawn project cards. Needs rough.js and site.js and portrait.js.
{
  let seed = 11;
  const pen = (svg, g = svg) => {
    const r = rough.svg(svg);
    return (m, a, o = {}) => g.append(r[m](...a, {
      stroke: 'var(--ink)',
      strokeWidth: 2.4,
      roughness: 1.2,
      fillStyle: 'solid',
      seed: seed++,
      preserveVertices: true,
      ...o
    }))
  };
  // the portrait from the hair page: outlines for the colors, ink lines in hair_ink.png

  const head = (x, y, k, t, hair) => {
    const g = document.createElementNS(NS, 'g');
    g.setAttribute('transform', `translate(${x},${y}) scale(${k}) rotate(${t} 0 60)`);
    $('hair').append(g);
    const add = (t, a) => {
      const n = document.createElementNS(NS, t);
      for (const q in a) n.setAttribute(q, a[q]);
      g.append(n)
    };
    for (const [q, f] of [
        ['back', `color-mix(in srgb,${hair} 60%,#fff)`],
        ['neck', '#f1cdb4'],
        ['face', '#f8dcc6'],
        ['bang', `color-mix(in srgb,${hair} 60%,#fff)`]
      ]) add('path', {
      d: H[q],
      fill: f
    });
    add('image', {
      href: 'hair_ink.png',
      x: -150,
      y: -125,
      width: 300,
      height: 300
    })
  };
  head(-205, 62, .98, -7, '#7b4a2c');
  head(205, 62, .98, 7, '#35c2a0');
  head(0, 38, 1.3, 0, '#a67bf0');
  // the Ricult card (V.K. 12-18): a 3 by 3 block of fields; the center field is found: its border, the coordinates of its corners and its sensor data
  {
    const L = $('land'),
      q = pen(L),
      e = (t, a, g = L) => {
        const n = document.createElementNS(NS, t);
        for (const k in a) n.setAttribute(k, a[k]);
        g.append(n);
        return n
      },
      W = (x, y) => [x + .05 * (y - 200) + 5 * Math.sin(y / 70), y - .04 * (x - 330) + 5 * Math.sin(x / 90)],
      Q = (a, b, c, d) => [
        [a, b],
        [c, b],
        [c, d],
        [a, d]
      ].map(p => W(...p)),
      D = P => 'M' + P.map(p => p.map(v => v.toFixed(1)).join()).join('L') + 'Z';
    q('rectangle', [-20, -20, 700, 440], {
      fill: '#dcc7a3',
      stroke: 'none'
    });
    const X = [
        [-50, 196],
        [214, 446],
        [464, 710]
      ],
      Y = [
        [-40, 118],
        [136, 268],
        [286, 440]
      ],
      C = [
        ['#93d474', '#4f9e46'],
        ['#f0d26c', '#b98f1d'],
        ['#62bb70', '#2f7f45'],
        ['#c99f72', '#8d623b'],
        ['#bfe06e', '#7da32c']
      ];
    X.forEach(([a, c], i) => Y.forEach(([b, d], j) => {
      const k = C[(i * 2 + j * 3) % 5],
        p = D(Q(a, b, c, d));
      q('path', [p], {
        fill: k[0],
        strokeWidth: 1.6
      });
      q('path', [p], {
        stroke: 'none',
        fill: k[1],
        fillStyle: 'hachure',
        hachureGap: 12,
        fillWeight: 1.3,
        hachureAngle: (i + j) % 2 ? 4 : -84
      })
    }));
    e('rect', {
      x: -20,
      y: -20,
      width: 700,
      height: 440,
      fill: '#fff',
      'fill-opacity': .4
    }); // the other fields step back
    const P = Q(214, 136, 446, 268),
      d = D(P),
      id = 'landClip';
    e('path', {
      d,
      fill: '#fff',
      'fill-opacity': .5
    });
    e('path', {
      d,
      fill: '#52727e',
      'fill-opacity': .8
    });
    e('path', {
      d
    }, e('clipPath', {
      id
    }));
    const heat = (x, y) => {
      const v = Math.sin(x / 38 + 1) + .9 * Math.sin(y / 30 - x / 70) + .5 * Math.sin((x + y) / 21);
      return v > .55 ? '#2e9e5b' : v > -.45 ? '#f2b92e' : '#e0533a'
    };
    const at = (u, v) => [0, 1].map(k => (P[0][k] * (1 - u) + P[1][k] * u) * (1 - v) + (P[3][k] * (1 - u) + P[2][k] * u) * v),
      n = 14,
      m = 7,
      a = .095,
      b = .16;
    for (let c = 0; c < n; c++)
      for (let r = 0; r < m; r++) {
        const [x, y] = at(a + (1 - 2 * a) * c / (n - 1), b + (1 - 2 * b) * r / (m - 1));
        e('circle', {
          cx: x,
          cy: y,
          r: 4.6,
          fill: heat(x, y),
          stroke: '#fff',
          'stroke-width': 1.2
        })
      } // the dots follow the field, inside the border line
    for (const [c, w] of [
        ['#fff', 10.5],
        ['#aa6047', 8]
      ]) e('path', {
      d,
      fill: 'none',
      stroke: c,
      'stroke-width': 2 * w,
      'stroke-linejoin': 'round',
      'clip-path': `url(#${id})`
    }); // border line as on the Ricult page
    const ll = (x, y) => [(12.39 - (y - 100) * .00007).toFixed(4), (65.4 + (x - 150) * .00007).toFixed(4)],
      fs = 21,
      lw = fs * 5.44,
      lh = fs * 2.55;
    P.forEach(([x, y], j) => {
      const lx = j === 0 || j === 3 ? x - fs - lw : x + fs,
        ly = y - lh / 2;
      e('rect', {
        x: lx,
        y: ly,
        width: lw,
        height: lh,
        rx: fs * .25,
        fill: '#1b1b1f'
      });
      ll(x, y).forEach((t, i) => {
        e('text', {
          x: lx + fs * .4,
          y: ly + [1.15, 2.2][i] * fs,
          style: `font:800 ${fs}px "Shantell Sans"`,
          fill: '#fff'
        }).textContent = t
      });
      q('circle', [x, y, 19], {
        fill: '#1b1b1f',
        stroke: '#fff',
        strokeWidth: 3.5,
        roughness: .4
      })
    })
  }
  seed = 89; // the self-checkout card keeps the hand-drawn lines it had
  {
    const s = $('shop'),
      d = pen(s),
      word = (x, y, t, f, c, a = 0) => {
        const n = document.createElementNS(NS, 'text');
        n.setAttribute('transform', `translate(${x},${y}) rotate(${a})`);
        n.setAttribute('text-anchor', 'middle');
        n.setAttribute('style', `font:800 ${f}px "Shantell Sans"`);
        n.setAttribute('fill', c);
        n.textContent = t;
        s.append(n)
      };
    d('path', ['M330,98L120,326L540,326Z'], {
      fill: '#ffe68a',
      stroke: 'none'
    });
    d('line', [330, -4, 330, 30], {
      strokeWidth: 8
    });
    d('rectangle', [284, 30, 92, 50], {
      fill: '#3b3b46'
    });
    d('circle', [330, 88, 32], {
      fill: '#8fd3f5'
    });
    d('rectangle', [-10, 362, 680, 60], {
      fill: '#8fd0ea'
    });
    d('rectangle', [190, 342, 280, 20], {
      fill: '#cfd3da'
    });
    d('rectangle', [110, 324, 440, 18], {
      fill: '#f3f5f8'
    });
    d('path', ['M152,324L152,180L174,148L222,148L244,180L244,324Z'], {
      fill: '#fff'
    });
    d('path', ['M152,180L174,148L222,148L244,180Z'], {
      fill: '#bfe0ff'
    });
    d('path', ['M152,270Q176,250 198,268T244,262L244,324L152,324Z'], {
      fill: '#4a90e8'
    });
    word(198, 236, 'Milk', 34, 'var(--ink)');
    d('rectangle', [272, 204, 78, 120], {
      fill: '#e8453c'
    });
    d('ellipse', [311, 204, 78, 18], {
      fill: '#cfd3da'
    });
    word(322, 266, 'Soda', 32, '#fff', -90);
    d('rectangle', [376, 248, 156, 76], {
      fill: '#7b4a2c'
    });
    d('rectangle', [376, 302, 156, 22], {
      fill: '#ffd53d'
    });
    word(454, 290, 'Choco', 34, '#fff');
    for (const [x, y, w, g] of [
        [142, 138, 112, 194],
        [262, 186, 98, 146],
        [366, 238, 176, 94]
      ]) d('rectangle', [x, y, w, g], {
      stroke: 'var(--mark)',
      strokeWidth: 4.5,
      roughness: .5
    })
  }
  seed = 140; // the Syte card has its own hand-drawn lines
  {
    const s = $('style'),
      d = pen(s),
      add = (p, t, a) => {
        const n = document.createElementNS(NS, t);
        for (const k in a) n.setAttribute(k, a[k]);
        p.append(n);
        return n
      },
      word = (x, y, t, f, c) => {
        const n = add(s, 'text', {
          x,
          y,
          'text-anchor': 'middle',
          style: `font:800 ${f}px "Shantell Sans"`,
          fill: c
        });
        n.textContent = t
      };
    let uid = 0;
    // a shirt in the Syte page's units: x = 0 is its middle, y 280 is its middle; checks clipped to the shirt
    const shirt = (x, y, k, col, o = {}) => {
      const g = add(s, 'g', {
          transform: `translate(${x},${y}) scale(${k}) translate(0,-280)`
        }),
        p = pen(s, g),
        w = 2.4 / k,
        R = o.long ? 'L54,210Q70,260 76,310Q82,356 88,396L64,402Q60,358 58,312Q54,280 46,258' : 'L54,210L82,262L62,274L46,258',
        L = o.long ? 'Q-54,280 -58,312Q-60,358 -64,402L-88,396Q-82,356 -76,310Q-70,260 -54,210' : 'L-62,274L-82,262L-54,210',
        D = `M-16,200L16,200${R}L46,352Q0,364 -46,352L-46,258${L}Z`;
      p('path', [D], {
        fill: col,
        stroke: 'none'
      });
      if (o.checks) {
        const id = 'sty' + uid++,
          c = add(g, 'clipPath', {
            id
          });
        add(c, 'path', {
          d: D
        });
        const q = add(g, 'g', {
          'clip-path': `url(#${id})`
        });
        for (let v = 186; v < 420; v += 22) add(q, 'rect', {
          x: -140,
          y: v,
          width: 280,
          height: 7,
          fill: '#fff',
          opacity: .45
        });
        for (let v = -140; v < 140; v += 22) add(q, 'rect', {
          x: v,
          y: 180,
          width: 7,
          height: 240,
          fill: '#fff',
          opacity: .45
        })
      }
      p('path', [D], {
        strokeWidth: w
      });
      p('path', ['M-11,200L0,218L11,200Z'], {
        fill: '#1f3f99',
        stroke: 'none'
      });
      p('path', ['M0,218L0,356'], {
        strokeWidth: w * .7,
        roughness: .4
      });
      for (const v of [0, -1, 1]) {
        if (!v) continue;
        p('path', [`M0,218L${v*16},196L${v*32},204L${v*21},236Z`], {
          fill: col,
          strokeWidth: w
        })
      }
      if (o.pocket) p('path', ['M-40,248L-14,248L-14,276Q-27,282 -40,276Z'], {
        strokeWidth: w * .75
      });
      return g
    };
    // the hanger, then the big shirt
    d('path', ['M170,98L170,80Q170,66 182,62Q194,56 190,44Q184,34 172,40'], {
      strokeWidth: 3.2,
      roughness: .6
    });
    shirt(170, 214, 1.4, '#3d6fe0', {
      checks: 1,
      pocket: 1
    });
    // the tags: violet labels with a line to their part of the shirt
    for (const [t, y, x2, y2] of [
        ['collar', 108, 198, 119],
        ['short sleeves', 174, 262, 152],
        ['checks', 240, 204, 256],
        ['blue', 306, 142, 292]
      ]) {
      const f = 25,
        w = t.length * f * .56 + f * 1.1,
        x = 380;
      add(s, 'line', {
        x1: x - w / 2,
        y1: y - f * .35,
        x2,
        y2,
        stroke: 'var(--mark2)',
        'stroke-width': 2.4
      });
      add(s, 'circle', {
        cx: x2,
        cy: y2,
        r: 4.5,
        fill: 'var(--mark2)',
        stroke: '#fff',
        'stroke-width': 2
      });
      add(s, 'rect', {
        x: x - w / 2,
        y: y - f * 1.1,
        width: w,
        height: f * 1.5,
        rx: f * .3,
        fill: 'var(--mark2)',
        stroke: '#fff',
        'stroke-width': 3
      });
      word(x, y, t, f, '#fff')
    }
    // the map of shirts: the three nearest ones are circled
    d('rectangle', [494, 36, 152, 328], {
      fill: '#f1ecff',
      strokeWidth: 2.2
    });
    const Q = [568, 214];
    for (const [x, y, c, o] of [
        [614, 84, '#f4f4f0', {}],
        [530, 80, '#d8423a', {
          long: 1
        }],
        [614, 330, '#e8ba6a', {}],
        [528, 334, '#f08fc0', {}],
        [530, 156, '#3d6fe0', {
          checks: 1,
          long: 1
        }],
        [614, 210, '#3d6fe0', {
          checks: 1
        }],
        [532, 268, '#6f9cf0', {
          checks: 1,
          pocket: 1
        }]
      ]) {
      const near = o.checks;
      if (near) {
        add(s, 'line', {
          x1: Q[0],
          y1: Q[1],
          x2: x,
          y2: y,
          stroke: 'var(--mark2)',
          'stroke-width': 3
        });
        add(s, 'circle', {
          cx: x,
          cy: y,
          r: 31,
          fill: '#fff',
          stroke: 'var(--mark2)',
          'stroke-width': 3.5
        })
      }
      shirt(x, y, .3, c, o)
    }
    add(s, 'circle', {
      cx: Q[0],
      cy: Q[1],
      r: 7,
      fill: 'var(--mark2)',
      stroke: '#fff',
      'stroke-width': 2.5
    })
  }
  seed = 200; // the AI SOC card has its own hand-drawn lines
  {
    const s = $('soc'),
      d = pen(s),
      INKC = 'var(--ink)',
      MARK = 'var(--mark)',
      COL = ['#bdf0df', '#ffd53d', '#d9c9ff'],
      add = (p, t, a) => {
        const n = document.createElementNS(NS, t);
        for (const k in a) n.setAttribute(k, a[k]);
        p.append(n);
        return n
      },
      word = (x, y, t, f, c, a = 'middle') => {
        add(s, 'text', {
          x,
          y,
          'text-anchor': a,
          style: `font:800 ${f}px "Shantell Sans"`,
          fill: c
        }).textContent = t
      },
      line = (x1, y1, x2, y2, c = INKC, w = 2) => add(s, 'line', {
        x1,
        y1,
        x2,
        y2,
        stroke: c,
        'stroke-width': w,
        'stroke-linecap': 'round'
      });
    // a robot as on the AI SOC page: feet at (x, y), s = size (1 = about 150 units tall); one = single strokes
    const robot = (x, y, k, c, one) => {
      const X = v => x + v * k,
        Y = v => y - v * k,
        o = {
          strokeWidth: one ? 2.2 : 2.4,
          disableMultiStroke: !!one
        };
      for (const [a, b, e, f] of [
          [-13, 30, -13, 0],
          [13, 30, 13, 0],
          [-23, 0, -7, 0],
          [7, 0, 23, 0],
          [-30, 68, -46, 42],
          [30, 68, 46, 42]
        ]) d('line', [X(a), Y(b), X(e), Y(f)], o);
      d('rectangle', [X(-30), Y(80), 60 * k, 50 * k], {
        ...o,
        fill: c
      });
      d('line', [X(0), Y(80), X(0), Y(86)], o);
      d('rectangle', [X(-28), Y(124), 56 * k, 38 * k], {
        ...o,
        fill: '#fff'
      });
      d('line', [X(0), Y(124), X(0), Y(136)], o);
      d('circle', [X(0), Y(141), 11 * k], {
        ...o,
        fill: MARK,
        strokeWidth: 2
      });
      for (const e of [-11, 11]) add(s, 'circle', {
        cx: X(e),
        cy: Y(107),
        r: 4.2 * k,
        fill: INKC
      });
      add(s, 'path', {
        d: `M${X(-9)},${Y(97)}Q${X(0)},${Y(90)} ${X(9)},${Y(97)}`,
        fill: 'none',
        stroke: INKC,
        'stroke-width': 2.4,
        'stroke-linecap': 'round'
      })
    };
    // the sign on a helper's chest: 0 logs (lines), 1 computer (a screen), 2 paths (dots)
    const chest = (x, y, k, j) => {
      const X = v => x + v * k,
        Y = v => y - v * k;
      if (j === 0)[0, 1, 2].forEach(r => line(X(-15), Y(67 - r * 11), X(r === 2 ? 6 : 15), Y(67 - r * 11)));
      if (j === 1) {
        add(s, 'rect', {
          x: X(-15),
          y: Y(72),
          width: 30 * k,
          height: 19 * k,
          rx: 2,
          fill: '#fff',
          stroke: INKC,
          'stroke-width': 2
        });
        line(X(0), Y(53), X(0), Y(46))
      }
      if (j === 2) {
        const D = [
          [-15, 46],
          [0, 68],
          [15, 50]
        ];
        line(X(D[0][0]), Y(D[0][1]), X(D[1][0]), Y(D[1][1]));
        line(X(D[1][0]), Y(D[1][1]), X(D[2][0]), Y(D[2][1]));
        D.forEach(q => add(s, 'circle', {
          cx: X(q[0]),
          cy: Y(q[1]),
          r: 4 * k,
          fill: INKC
        }))
      }
    };
    // the source each helper reads, centered on (x, y): the logs, the computer, the graph of users
    const icon = (x, y, j, k) => {
      if (j === 0) {
        d('rectangle', [x - 16 * k, y - 20 * k, 32 * k, 40 * k], {
          fill: COL[0],
          strokeWidth: 2.2
        });
        [-9, 0, 9].forEach(v => line(x - 9 * k, y + v * k, x + 9 * k, y + v * k))
      }
      if (j === 1) {
        d('rectangle', [x - 22 * k, y - 18 * k, 44 * k, 29 * k], {
          fill: COL[1],
          strokeWidth: 2.2
        });
        line(x, y + 11 * k, x, y + 18 * k);
        line(x - 11 * k, y + 19 * k, x + 11 * k, y + 19 * k)
      }
      if (j === 2) {
        const D = [
          [-18, 12],
          [-4, -14],
          [16, 8]
        ];
        line(x + D[0][0] * k, y + D[0][1] * k, x + D[1][0] * k, y + D[1][1] * k);
        line(x + D[1][0] * k, y + D[1][1] * k, x + D[2][0] * k, y + D[2][1] * k);
        D.forEach(q => d('circle', [x + q[0] * k, y + q[1] * k, 13 * k], {
          fill: COL[2],
          strokeWidth: 2
        }))
      }
    };
    // the alert, top left: a bell and two lines of text
    d('rectangle', [24, 26, 196, 102], {
      fill: '#fff',
      stroke: MARK,
      strokeWidth: 3.2
    });
    const bell = add(s, 'g', {
      transform: 'translate(5.8,0.6) scale(.7)'
    });
    pen(s, bell)('path', ['M52,98Q50,64 70,62Q90,64 88,98L94,104H46Z'], {
      fill: '#ffd53d',
      strokeWidth: 3
    });
    add(bell, 'circle', {
      cx: 70,
      cy: 109,
      r: 5,
      fill: INKC
    });
    word(84, 74, 'Alert', 28, MARK, 'start');
    [
      [94, 160],
      [110, 112]
    ].forEach(([y, w]) => add(s, 'rect', {
      x: 40,
      y,
      width: w,
      height: 9,
      rx: 4.5,
      fill: '#e6e3ea'
    }));
    // the orchestrator: bow tie, baton, and the alert's signal at its antenna
    const O = [122, 364],
      K = 1.3,
      hand = [O[0] + 46 * K, O[1] - 42 * K];
    robot(O[0], O[1], K, '#cfe0f5');
    add(s, 'path', {
      d: `M${O[0]},${O[1]-83*K}l${-17*K},${-9*K}v${18*K}zm0,0l${17*K},${-9*K}v${18*K}z`,
      fill: 'var(--mark2)',
      stroke: INKC,
      'stroke-width': 2,
      'stroke-linejoin': 'round'
    });
    line(hand[0], hand[1], hand[0] + 34 * K, hand[1] - 44 * K, INKC, 3);
    add(s, 'circle', {
      cx: hand[0] + 34 * K,
      cy: hand[1] - 44 * K,
      r: 4 * K,
      fill: '#fff',
      stroke: INKC,
      'stroke-width': 2
    });
    const A = [O[0], O[1] - 141 * K];
    for (const r of [20, 32]) {
      const c = Math.cos(.6) * r,
        q = Math.sin(.6) * r;
      add(s, 'path', {
        d: `M${A[0]-c},${A[1]-q}A${r},${r} 0 0 1 ${A[0]+c},${A[1]-q}`,
        fill: 'none',
        stroke: MARK,
        'stroke-width': 3,
        'stroke-linecap': 'round'
      })
    }
    // three helpers, each with its source above it
    [290, 366, 442].forEach((x, j) => {
      robot(x, 364, .62, COL[j], 1);
      chest(x, 364, .62, j);
      icon(x, 240, j, .85)
    });
    // the verdict: true positive, high, three findings
    d('rectangle', [252, 24, 384, 166], {
      fill: '#fff'
    });
    word(274, 62, 'Verdict', 25, INKC, 'start');
    const st = add(s, 'g', {
      transform: 'rotate(-3 392 99)'
    });
    pen(s, st)('rectangle', [274, 76, 236, 46], {
      stroke: MARK,
      strokeWidth: 3.2
    });
    add(st, 'text', {
      x: 392,
      y: 108,
      'text-anchor': 'middle',
      style: 'font:800 23px "Shantell Sans"',
      fill: MARK
    }).textContent = 'TRUE POSITIVE';
    const hw = 4 * 19 * .6 + 19 * 1.1;
    add(s, 'rect', {
      x: 574 - hw / 2,
      y: 108 - 19 * 1.1,
      width: hw,
      height: 19 * 1.5,
      rx: 19 * .3,
      fill: MARK,
      stroke: '#fff',
      'stroke-width': 3
    });
    word(574, 108, 'high', 19, '#fff');
    [0, 1, 2].forEach(j => {
      const y = 144 + 16 * j;
      add(s, 'rect', {
        x: 298,
        y: y - 4.5,
        width: 250 - 50 * j,
        height: 9,
        rx: 4.5,
        fill: '#e6e3ea'
      });
      add(s, 'circle', {
        cx: 284,
        cy: y,
        r: 6,
        fill: COL[j],
        stroke: INKC,
        'stroke-width': 1.6
      })
    });
    // the ticket for an analyst and the audit log; an arrow from the verdict to the ticket
    line(571, 194, 571, 208, MARK, 3);
    add(s, 'path', {
      d: 'M564,201L571,210L578,201',
      fill: 'none',
      stroke: MARK,
      'stroke-width': 3,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round'
    });
    d('rectangle', [506, 214, 130, 66], {
      fill: '#fbdcd3'
    });
    word(571, 256, 'ticket', 24, MARK);
    d('rectangle', [506, 294, 130, 74], {
      fill: '#fffbe8'
    });
    [
      [312, 98],
      [328, 84],
      [344, 70]
    ].forEach(([y, w]) => add(s, 'rect', {
      x: 520,
      y: y - 4,
      width: w,
      height: 8,
      rx: 4,
      fill: '#e6e3ea'
    }))
  }
}
