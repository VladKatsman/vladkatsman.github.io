// Home page: the six drawn project cards. Needs rough.js and site.js and portrait.js.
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
      GREEN = '#0a8a56',
      BELL = '#ffd53d',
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
      }),
      stroke = (p, q, c = INKC, w = 2.6) => add(p, 'path', {
        d: q,
        fill: 'none',
        stroke: c,
        'stroke-width': w,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round'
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
    // an alert: a card with a bell and a line of text at (x, y), size k, turned by t degrees; ok = closed, with a green check
    const alert = (x, y, t, ok, k = .8) => {
      const g = add(s, 'g', {
        transform: `translate(${x},${y}) rotate(${t} ${50*k} ${14*k}) scale(${k})`
      });
      pen(s, g)('rectangle', [0, 0, 100, 28], {
        fill: '#fff',
        strokeWidth: 2
      });
      add(g, 'path', {
        d: 'M11,21q0,-13 7,-13q7,0 7,13l2,2h-18z',
        fill: BELL,
        stroke: INKC,
        'stroke-width': 1.6,
        'stroke-linejoin': 'round'
      });
      add(g, 'rect', {
        x: 34,
        y: 10,
        width: ok ? 38 : 54,
        height: 8,
        rx: 4,
        fill: '#e6e3ea'
      });
      if (ok) {
        add(g, 'circle', {
          cx: 86,
          cy: 14,
          r: 10,
          fill: GREEN
        });
        stroke(g, 'M81,14l4,4l7,-8', '#fff', 2.6)
      }
    };
    // a person from the waist up: x, y = the bottom middle, k = size; look = tired, or calm with a magnifier
    const person = (x, y, k, c, look) => {
      d('path', [`M${x-54*k},${y}C${x-54*k},${y-62*k} ${x+54*k},${y-62*k} ${x+54*k},${y}Z`], {
        fill: c
      });
      const o = [x, y - 92 * k];
      d('circle', [o[0], o[1], 96 * k], {
        fill: '#fff'
      });
      if (look === 'tired') {
        // half-closed eyes, a wavy mouth and two drops of sweat
        for (const e of [-14, 14]) {
          stroke(s, `M${o[0]+(e-8)*k},${o[1]-6*k}H${o[0]+(e+8)*k}`);
          stroke(s, `M${o[0]+(e-6)*k},${o[1]+1*k}Q${o[0]+e*k},${o[1]+5*k} ${o[0]+(e+6)*k},${o[1]+1*k}`, '#a7a3ad', 1.8)
        }
        stroke(s, `M${o[0]-14*k},${o[1]+20*k}q${7*k},${-6*k} ${14*k},0t${14*k},0`);
        [[58, -34], [70, -8]].forEach(([u, v]) => d('path', [`M${o[0]+u*k},${o[1]+v*k-10}q7,10 0,15q-7,-5 0,-15Z`], {
          fill: '#9ad0ff',
          strokeWidth: 1.8
        }))
      } else {
        for (const e of [-14, 14]) add(s, 'circle', {
          cx: o[0] + e * k,
          cy: o[1] - 6 * k,
          r: 4.4 * k,
          fill: INKC
        });
        stroke(s, `M${o[0]-12*k},${o[1]+16*k}Q${o[0]},${o[1]+24*k} ${o[0]+12*k},${o[1]+16*k}`);
        // the magnifier of a deep investigation
        d('circle', [x + 58 * k, y - 34 * k, 36 * k], {
          fill: '#fff',
          strokeWidth: 2.4
        });
        line(x + 71 * k, y - 21 * k, x + 86 * k, y - 6 * k, INKC, 4)
      }
    };
    // only Tier 1 changes: a band behind its column
    d('rectangle', [140, 12, 232, 382], {
      fill: '#fff3c4',
      stroke: 'none',
      roughness: .6
    });
    word(256, 42, 'Tier 1', 28, INKC);
    word(560, 36, 'Tier 2 + 3', 28, INKC);
    word(560, 60, 'investigators', 18, '#4a4650');
    // one row for each SOC: the pile of alerts, Tier 1, one alert passed on, Tier 2 + 3
    const DX = [0, 6, -4, 8, -2],
      DT = [-2, 3, -1, 4, -3];
    [[214, 'Human', 0], [392, 'AI', 1]].forEach(([y, name, ai]) => {
      // our solution, the AI SOC row, in a violet frame with a tag; today's Human SOC row is muted
      if (ai) d('rectangle', [10, 230, 640, 164], {
        stroke: 'var(--mark2)',
        strokeWidth: 4.4,
        roughness: .9
      });
      const n0 = s.childNodes.length;
      word(70, y - 96, name, 28, ai ? 'var(--mark2)' : INKC);
      word(70, y - 64, 'SOC', 28, ai ? 'var(--mark2)' : INKC);
      DX.forEach((v, n) => alert(150 + v, y - 30 - 26 * n, DT[n], ai));
      if (ai) {
        const K = .78;
        robot(318, y, K, '#cfe0f5');
        add(s, 'path', {
          d: `M318,${y-83*K}l${-17*K},${-9*K}v${18*K}zm0,0l${17*K},${-9*K}v${18*K}z`,
          fill: 'var(--mark2)',
          stroke: INKC,
          'stroke-width': 2,
          'stroke-linejoin': 'round'
        })
      } else person(318, y, .72, '#cfe0f5', 'tired');
      alert(380, y - 112, -6, 0, .66);
      stroke(s, `M378,${y-62}H462`, INKC, 3);
      stroke(s, `M450,${y-71}L463,${y-62}L450,${y-53}`, INKC, 3);
      person(506, y, .58, '#d9c9ff', 'calm');
      person(594, y, .58, '#d9c9ff', 'calm');
      const g = add(s, 'g', ai ? {} : {
        opacity: .42
      });
      [...s.childNodes].slice(n0, -1).forEach(n => g.append(n));
      if (ai) {
        const w = 12 * 20 * .6 + 20 * 1.1;
        add(s, 'rect', {
          x: 24,
          y: 216,
          width: w,
          height: 30,
          rx: 8,
          fill: 'var(--mark2)',
          stroke: '#fff',
          'stroke-width': 3
        });
        word(24 + w / 2, 238, 'Our solution', 20, '#fff')
      }
    })
  }
  seed = 260; // the SignalPET card has its own hand-drawn lines
  {
    const s = $('xray'),
      d = pen(s),
      INKC = 'var(--ink)',
      MARK = 'var(--mark)',
      MARK2 = 'var(--mark2)',
      GREEN = '#0a8a56',
      SOFT = '#4a4650',
      TAN = '#e8b273',
      TAN2 = '#b9783f',
      TAN3 = '#f6dcb4',
      // X-ray colors, as on the X-ray page
      FILM = '#1d222c',
      BODY = '#4a5263',
      AIR = '#2b313c',
      ORG = '#7b8597',
      BONE = '#eef1f6',
      SPOT = '#d9dee6',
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
      stroke = (p, q, c = INKC, w = 2.6) => add(p, 'path', {
        d: q,
        fill: 'none',
        stroke: c,
        'stroke-width': w,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round'
      });
    // a dog standing, head to the left; its chest shows as an X-ray inside a scan frame
    d('path', ['M388,262C394,284 398,304 398,326A8,8 0 0 0 414,326C414,302 408,280 400,256Z'], {
      fill: TAN
    });
    [160, 198, 318, 354].forEach(x => d('path', [`M${x-13},262V350A13,13 0 0 0 ${x+13},350V262Z`], {
      fill: TAN
    }));
    d('ellipse', [258, 236, 300, 140], {
      fill: TAN,
      stroke: 'none'
    });
    d('ellipse', [372, 206, 52, 30], {
      fill: TAN2,
      stroke: 'none'
    });
    const clip = add(add(s, 'defs', {}), 'clipPath', {
      id: 'xcard'
    });
    add(clip, 'ellipse', {
      cx: 258,
      cy: 236,
      rx: 150,
      ry: 70
    });
    const x = add(s, 'g', {
      'clip-path': 'url(#xcard)'
    });
    add(x, 'rect', {
      x: 168,
      y: 150,
      width: 170,
      height: 170,
      fill: BODY
    });
    add(x, 'ellipse', {
      cx: 262,
      cy: 232,
      rx: 72,
      ry: 44,
      fill: AIR
    });
    add(x, 'ellipse', {
      cx: 218,
      cy: 252,
      rx: 32,
      ry: 38,
      fill: ORG,
      transform: 'rotate(-20 218 252)'
    });
    for (let i = 0; i < 7; i++) {
      const x0 = 186 + i * 24;
      add(x, 'path', {
        d: `M${x0},186C${x0+10},228 ${x0-4},262 ${x0-22},300`,
        fill: 'none',
        stroke: BONE,
        'stroke-width': 3,
        'stroke-opacity': .6,
        'stroke-linecap': 'round'
      })
    }
    for (let v = 170; v < 340; v += 22) add(x, 'rect', {
      x: v,
      y: 176,
      width: 17,
      height: 11,
      rx: 3,
      fill: BONE,
      opacity: .92
    });
    add(x, 'circle', {
      cx: 292,
      cy: 222,
      r: 12,
      fill: SPOT,
      opacity: .3
    });
    add(x, 'circle', {
      cx: 292,
      cy: 222,
      r: 7,
      fill: SPOT
    });
    d('ellipse', [258, 236, 300, 140]);
    // the head, over the front of the body
    d('circle', [118, 158, 104], {
      fill: TAN
    });
    d('path', ['M120,106C160,104 172,146 166,190C162,206 142,204 140,188C136,160 124,130 120,106Z'], {
      fill: TAN2
    });
    d('ellipse', [72, 176, 76, 50], {
      fill: TAN3
    });
    add(s, 'ellipse', {
      cx: 38,
      cy: 166,
      rx: 10,
      ry: 8,
      fill: INKC
    });
    add(s, 'circle', {
      cx: 98,
      cy: 148,
      r: 5,
      fill: INKC
    });
    stroke(s, 'M44,186Q58,192 70,184');
    // the scan frame, the circled spot and its name
    [[160, 142, 1, 1], [346, 142, -1, 1], [160, 330, 1, -1], [346, 330, -1, -1]].forEach(([u, v, a, b]) => stroke(s, `M${u},${v+24*b}V${v}H${u+24*a}`, MARK2, 4.4));
    d('circle', [292, 222, 46], {
      stroke: MARK,
      strokeWidth: 3.6,
      roughness: .8
    });
    add(s, 'line', {
      x1: 300,
      y1: 104,
      x2: 294,
      y2: 198,
      stroke: MARK,
      'stroke-width': 3
    });
    const pw = 9 * 21 * .6 + 21 * 1.1;
    add(s, 'rect', {
      x: 318 - pw / 2,
      y: 96 - 21 * 1.1,
      width: pw,
      height: 21 * 1.5,
      rx: 21 * .3,
      fill: MARK,
      stroke: '#fff',
      'stroke-width': 3
    });
    word(318, 96, 'Lung mass', 21, '#fff');
    // the decision: if sure, the AI finishes the study; if not, a human specialist reads it
    stroke(s, 'M416,230C436,226 436,152 452,150', INKC, 3);
    stroke(s, 'M440,142L453,150L441,159', INKC, 3);
    stroke(s, 'M416,246C436,250 436,272 452,274', INKC, 3);
    stroke(s, 'M440,266L453,274L441,283', INKC, 3);
    d('rectangle', [458, 108, 186, 84], {
      fill: '#d8f5e6',
      stroke: GREEN,
      strokeWidth: 3
    });
    add(s, 'circle', {
      cx: 486,
      cy: 150,
      r: 17,
      fill: GREEN
    });
    stroke(s, 'M478,150l6,7l11,-13', '#fff', 4);
    word(512, 140, 'if sure', 19, SOFT, 'start');
    word(512, 170, 'Done by AI', 21, GREEN, 'start');
    d('rectangle', [458, 222, 186, 104], {
      fill: '#efe6ff',
      stroke: MARK2,
      strokeWidth: 3
    });
    d('path', ['M470,308C470,290 502,290 502,308Z'], {
      fill: '#d9c9ff',
      strokeWidth: 2
    });
    d('circle', [486, 274, 24], {
      fill: '#fff',
      strokeWidth: 2
    });
    word(512, 250, 'if not sure', 19, SOFT, 'start');
    word(512, 278, 'Human', 21, INKC, 'start');
    word(512, 304, 'specialist', 21, INKC, 'start')
  }
}
