// Home page: the three drawn project cards. Needs rough.js and site.js and portrait.js.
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
}
