// Syte page (syte.html): the walkthrough and the pictures. Needs rough.js, site.js and walk.js.
{
  let seed = 23;
  // sd: an own seed counter, so a drawing that is drawn again keeps its hand-drawn lines
  const pen = (svg, g, sd) => {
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
      n.querySelectorAll('path').forEach(q => q.setAttribute('vector-effect', 'non-scaling-stroke'));
      g.append(n);
      return n
    }
  };
  const word = (g, x, y, t, f, c = INK, a = 'middle') => {
    const e = el(g, 'text', {
      x,
      y,
      'font-size': f,
      'font-weight': 800,
      fill: c,
      'text-anchor': a
    });
    e.textContent = t;
    return e
  };
  const pillW = (t, f) => t.length * f * .56 + f * 1.1;
  // a label: centered on x, text baseline at y
  const pill = (g, x, y, t, f, c) => {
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
    word(g, x, y, t, f, '#fff');
    return w
  };
  let gid = 0;
  // a pen line through the points P, w wide, thin at both ends (t0, t1 = share of the length that tapers)
  const brush = (g, P, w, c = INK, t0 = .3, t1 = .3, o = 1) => {
    const S = [];
    for (let i = 0; i < P.length - 1; i++) {
      const a = P[Math.max(0, i - 1)], b = P[i], d = P[i + 1], e = P[Math.min(P.length - 1, i + 2)];
      for (let k = 0; k < 8; k++) {
        const t = k / 8, t2 = t * t, t3 = t2 * t;
        S.push([0, 1].map(j => .5 * (2 * b[j] + (d[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * t2 + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * t3)))
      }
    }
    S.push(P[P.length - 1]);
    const len = [0];
    for (let i = 1; i < S.length; i++) len.push(len[i - 1] + Math.hypot(S[i][0] - S[i - 1][0], S[i][1] - S[i - 1][1]));
    const T = len[len.length - 1] || 1, L = [], R = [];
    S.forEach((p, i) => {
      const a = S[Math.max(0, i - 1)], b = S[Math.min(S.length - 1, i + 1)];
      let dx = b[0] - a[0], dy = b[1] - a[1];
      const l = Math.hypot(dx, dy) || 1, u = len[i] / T;
      dx /= l; dy /= l;
      const h = w / 2 * Math.max(.15, Math.min(1, t0 ? u / t0 : 1, t1 ? (1 - u) / t1 : 1) ** .7);
      L.push([p[0] - dy * h, p[1] + dx * h]);
      R.push([p[0] + dy * h, p[1] - dx * h])
    });
    return el(g, 'path', {
      d: 'M' + L.concat(R.reverse()).map(q => q[0].toFixed(2) + ',' + q[1].toFixed(2)).join('L') + 'Z',
      fill: c,
      opacity: o
    })
  };
  const shape = (g, d, fill, o = 1) => el(g, 'path', { d, fill, opacity: o });
  const MARK = 'var(--mark)',
    MARK2 = 'var(--mark2)',
    SKIN = '#fbbf9f',
    GREEN = '#2f9e6e',
    RED = '#d8423a',
    BLUE = '#3d6fe0';
  const light = c => {
    const n = parseInt(c.slice(1), 16);
    return c.length === 7 && .299 * (n >> 16) + .587 * (n >> 8 & 255) + .114 * (n & 255) > 190
  };

  // patterns inside a shape: white on dark colors, a dark tint on light ones; vert = a shirt (thin stripes, small dots)
  let uid = 0;
  const pattern = (g, d, kind, col, vert) => {
    if (!kind || kind === 'plain') return;
    const id = 'sy' + (uid++),
      c = el(g, 'clipPath', {
        id
      });
    el(c, 'path', {
      d
    });
    const q = el(g, 'g', {
        'clip-path': `url(#${id})`
      }),
      ink = light(col) ? '#00000033' : '#fff',
      R = (x, y, w, h, o) => el(q, 'rect', {
        x,
        y,
        width: w,
        height: h,
        fill: ink,
        opacity: o
      });
    if (kind === 'checks') {
      for (let y = 186; y < 720; y += 22) R(-140, y, 280, 7, .45);
      for (let x = -140; x < 140; x += 22) R(x, 180, 7, 560, .45)
    } else if (kind === 'stripes') {
      if (vert)
        for (let x = -140; x < 140; x += 16) R(x, 180, 5, 560, .8);
      else
        for (let y = 204; y < 720; y += 24) R(-140, y, 280, 9, .85)
    } else {
      const sp = vert ? 22 : 30;
      for (let r = 0, y = 206; y < 720; y += sp, r++)
        for (let x = -130 + (r % 2) * sp / 2; x < 130; x += sp) {
          if (kind === 'dots') el(q, 'circle', {
            cx: x,
            cy: y,
            r: vert ? 3.5 : 5,
            fill: ink
          });
          else {
            for (let a = 0; a < 5; a++) el(q, 'circle', {
              cx: x + 5 * Math.cos(a * 1.2566),
              cy: y + 5 * Math.sin(a * 1.2566),
              r: 4.2,
              fill: '#fff'
            });
            el(q, 'circle', {
              cx: x,
              cy: y,
              r: 2.8,
              fill: '#f2c14e'
            })
          }
        }
    }
  };

  // ---------- products: x = 0 is the middle, the feet are at y = 714 ----------
  // a dress
  const HEM = {
    mini: 430,
    midi: 560,
    maxi: 680
  };
  const NECK = {
    V: 'M-14,196L0,240L14,196',
    round: 'M-16,196Q0,224 16,196'
  };
  // the right side from the neck to the armhole, and the left side from the armhole back to the neck
  const SR = {
    none: 'L30,199Q26,230 37,249',
    short: 'L44,204L66,250L48,258L37,249',
    long: 'L44,204Q60,250 70,300Q82,348 92,386L80,392Q66,350 56,300Q48,270 37,249'
  };
  const SL = {
    none: 'Q-26,230 -30,199',
    short: 'L-48,258L-66,250L-44,204',
    long: 'Q-48,270 -56,300Q-66,350 -80,392L-92,386Q-82,348 -70,300Q-60,250 -44,204'
  };
  const dressD = o => {
    const H = HEM[o.len],
      w = 28 + (H - 300) * .19,
      m = (300 + H) / 2;
    return `${NECK[o.neck]}${SR[o.sl]}Q32,275 28,300Q${w*.62},${m} ${w},${H}Q${w*.5},${H+12} 0,${H+9}Q${-w*.5},${H+12} ${-w},${H}Q${-w*.62},${m} -28,300Q-32,275 -37,249${SL[o.sl]}Z`
  };
  const dress = (g, p, o) => {
    const d = dressD(o);
    p('path', [d], {
      fill: o.col,
      stroke: 'none'
    });
    pattern(g, d, o.pat, o.col);
    p('path', [d], {
      fill: 'none'
    });
    p('path', ['M-28,300Q0,306 28,300'], {
      strokeWidth: 1.6,
      roughness: .6
    })
  };
  // a tailor's dummy for the dress
  const form = (g, p, o) => {
    p('path', ['M-60,714L0,694L60,714M0,694L0,716'], {
      strokeWidth: 3.4
    });
    p('rectangle', [-5, 360, 10, 336], {
      fill: '#7b4a2c'
    });
    p('path', ['M-11,172L11,172L13,202L-13,202Z'], {
      fill: '#e9d8bf'
    });
    p('ellipse', [0, 166, 28, 16], {
      fill: '#7b4a2c'
    });
    p('path', ['M-44,204Q0,192 44,204Q50,250 32,300Q46,340 42,372L-42,372Q-46,340 -32,300Q-50,250 -44,204Z'], {
      fill: '#e9d8bf'
    });
    dress(g, p, o)
  };
  // a shirt
  const SHR = {
      short: 'L54,210L82,262L62,274L46,258',
      long: 'L54,210Q70,260 76,310Q82,356 88,396L64,402Q60,358 58,312Q54,280 46,258'
    },
    SHL = {
      short: 'L-62,274L-82,262L-54,210',
      long: 'Q-54,280 -58,312Q-60,358 -64,402L-88,396Q-82,356 -76,310Q-70,260 -54,210'
    };
  const shirtD = o => `M-16,200L16,200${SHR[o.sl]}L46,352Q0,364 -46,352L-46,258${SHL[o.sl]}Z`;
  const shirt = (g, p, o) => {
    const d = shirtD(o);
    p('path', [d], {
      fill: o.col,
      stroke: 'none'
    });
    pattern(g, d, o.pat, o.col, 1);
    p('path', [d], {
      fill: 'none'
    });
    if (o.collar === 'collar') {
      p('path', ['M-11,200L0,218L11,200Z'], {
        fill: SKIN,
        stroke: 'none'
      });
      p('path', ['M0,218L0,356'], {
        strokeWidth: 1.6,
        roughness: .4
      });
      for (const y of [244, 276, 308, 340]) el(g, 'circle', {
        cx: 5,
        cy: y,
        r: 3.2,
        fill: '#fff',
        stroke: INK,
        'stroke-width': 1.2,
        'vector-effect': 'non-scaling-stroke'
      });
      for (const s of [-1, 1]) p('path', [`M0,218L${s*16},196L${s*32},204L${s*21},236Z`], {
        fill: o.col
      })
    } else p('path', ['M-17,200Q0,224 17,200Z'], {
      fill: SKIN
    });
    if (o.pocket === 'pocket') p('path', ['M-40,248L-14,248L-14,276Q-27,282 -40,276Z'], {
      fill: 'none',
      strokeWidth: 1.8
    })
  };
  // jeans: [knee inside, knee outside, hem inside, hem outside] of the right leg
  const FIT = {
    skinny: [8, 32, 12, 30],
    straight: [3, 38, 4, 38],
    wide: [2, 44, 1, 50],
    bootcut: [6, 34, 2, 46]
  };
  const JY = o => o.jlen === 'full' ? 694 : 640;
  const jeansD = o => {
    const [ki, ko, hi, ho] = FIT[o.fit], Y = JY(o);
    return `M-42,318L42,318Q46,360 ${ko},520L${ho},${Y}L${hi},${Y}L${ki},520Q5,440 0,392Q-5,440 ${-ki},520L${-hi},${Y}L${-ho},${Y}L${-ko},520Q-46,360 -42,318Z`
  };
  const jeans = (g, p, o) => {
    p('path', [jeansD(o)], {
      fill: o.col
    });
    p('path', ['M0,360Q3,378 0,392'], {
      strokeWidth: 1.6,
      roughness: .5
    });
    if (o.rip === 'ripped')
      for (const s of [-1, 1]) {
        const x = s * 20;
        el(g, 'ellipse', {
          cx: x,
          cy: 515,
          rx: 13,
          ry: 8,
          fill: '#f6efe2',
          stroke: INK,
          'stroke-width': 1.4,
          'vector-effect': 'non-scaling-stroke'
        });
        for (const y of [511, 516, 521]) el(g, 'line', {
          x1: x - 11,
          x2: x + 11,
          y1: y,
          y2: y + 1,
          stroke: o.col,
          'stroke-width': 1.6,
          'vector-effect': 'non-scaling-stroke'
        })
      }
  };
  // a man: messy brown hair, a mustache, a wink
  const MARM = ['M-54,212Q-66,260 -72,310Q-78,356 -82,398L-64,400Q-60,356 -56,312Q-50,276 -44,250Z', 'M54,212Q66,260 72,310Q78,356 82,398L64,400Q60,356 56,312Q50,276 44,250Z'],
    MLEG = ['M-38,330L-4,330L-10,510L-14,688L-26,688L-30,510Z', 'M4,330L38,330L30,510L26,688L14,688L10,510Z'],
    MSHOE = ['M-36,684Q-44,712 -30,714L-6,714Q-2,700 -10,684Z', 'M10,684Q2,700 6,714L30,714Q44,712 36,684Z'];
  // the man's face (V.K. 12-18: option A with the simple smile of option C): open eyes, friendly brows, light blush, a smile
  const HAIR = '#5e3b27', HAIRD = '#2e1a10', BLUSH = '#ff8f86', LINE = '#2a1a14';
  const hairDraw = h => {
    const hair = 'M-29,129C-31,122 -33,114 -33,106C-33,98 -30,91 -26,87C-24,83 -19,80 -14,79.5C-10,77 -4,75.5 2,76C6,74.5 12,74.5 17,76.5C22,77 27,79.5 30,83.5C34,86 37.5,92 38,99C39,106 38,114 35,121C33.5,126 32,130 30.5,135C29.5,128 28.5,122 26.5,117L24,121.5C23,115 21.5,109.5 18.5,106C15.5,103.5 11.5,103 8.5,104.5C5,107 3,111.5 .5,118C1,112 .5,107.5 -2,104.5C-6,101.5 -13,101.5 -19,104C-23.5,106.5 -26,111 -27.5,118C-28.2,122 -28.6,125.5 -29,129Z';
    shape(h, hair, HAIR);
    for (const P of [
        [[-29.5, 127], [-32.6, 112], [-32, 99], [-27, 88.5]],
        [[-26.5, 88], [-20, 81], [-12, 78.4]],
        [[-11, 78.2], [-3, 75.6], [5, 75.6]],
        [[6, 75.2], [16, 76.2], [27, 80.5], [33, 87]],
        [[33.5, 87.5], [37.6, 97], [37.4, 112], [33, 126], [30.5, 135]]
      ]) brush(h, P, 1.8, LINE, .15, .25);
    brush(h, [[.5, 118], [3.5, 110], [8.5, 104.6], [15, 103.4], [19.5, 107.4], [24, 121.5]], 1.5, LINE, .1, .1);
    brush(h, [[.5, 118], [.4, 109], [-3, 103.6], [-12, 101.6], [-21, 105.4], [-26.5, 113]], 1.5, LINE, .1, .3);
    brush(h, [[26.5, 117], [28.4, 124], [30.5, 135]], 1.2, LINE, .2, .1);
    for (const P of [[[-27, 112], [-28, 101], [-22, 91]], [[-21, 104], [-15, 92], [-4, 84]], [[-10, 101], [0, 90], [14, 83]], [[-2, 108], [6, 97], [20, 89], [30, 90]], [[12, 103], [22, 96], [33, 100]], [[24, 108], [31, 114], [33, 124]]]) brush(h, P, 1, HAIRD, .3, .3, .9);
    for (const P of [[[-14, 86], [-4, 81], [8, 80]], [[14, 82], [24, 84.5], [31, 90]]]) brush(h, P, 1.7, '#9a6a48', .3, .3, .8)
  };
  const head = g => {
    const h = el(g, 'g');
    shape(h, 'M-12,170Q0,182 12,170L12,176Q0,188 -12,178Z', '#d98a72', .45);
    for (const s of [-1, 1]) {
      shape(h, `M${s*27},130C${s*35},124 ${s*37},138 ${s*33},147C${s*31},151 ${s*28},150 ${s*27},147Z`, SKIN);
      brush(h, [[s*28, 129], [s*34, 126], [s*36, 137], [s*32, 147], [s*27.5, 149]], 1.7, LINE, .2, .4);
      brush(h, [[s*30.5, 133], [s*32.5, 139], [s*30.5, 144]], 1, LINE, .3, .3, .6)
    }
    // a soft jaw
    shape(h, 'M-28,108C-29,124 -28.5,142 -26,154C-22,168 -12,177 0,178C12,177 22,168 26,154C28.5,142 29,124 28,108C28,104 27.5,100 27,98C18,88 -18,88 -28,98Z', SKIN);
    brush(h, [[-28.5, 120], [-28, 140], [-25.5, 156], [-18, 170], [-8, 176.6], [0, 178], [8, 176.6], [18, 170], [25.5, 156], [28, 140], [28.5, 120]], 2.1, LINE, .1, .1);
    // light blush
    const bid = 'bl' + gid++, rg = el(el(h, 'defs'), 'radialGradient', { id: bid });
    el(rg, 'stop', { offset: 0, 'stop-color': BLUSH, 'stop-opacity': .35 });
    el(rg, 'stop', { offset: 1, 'stop-color': BLUSH, 'stop-opacity': 0 });
    for (const x of [-16, 16]) el(h, 'ellipse', { cx: x, cy: 143, rx: 10, ry: 6.5, fill: `url(#${bid})` });
    // eyes: both open, an iris with a light spot; friendly raised brows
    for (const s of [-1, 1]) {
      shape(h, `M${s*19.5},127.2Q${s*13.5},122.8 ${s*7},126Q${s*13},130 ${s*19.5},127.2Z`, '#fff');
      el(h, 'circle', { cx: s * 13, cy: 126.8, r: 2.8, fill: '#3b2418' });
      el(h, 'circle', { cx: s * 13 + .9, cy: 125.9, r: .9, fill: '#fff' });
      brush(h, [[s*20.5, 127.6], [s*14, 122.6], [s*6.4, 125.8]], 1.9, LINE, .1, .35);
      brush(h, [[s*20, 118.2], [s*13.5, 114.6], [s*6.5, 116.4]], 2.6, LINE, .2, .35)
    }
    brush(h, [[1.5, 133], [3, 140.5], [-.5, 143.4]], 1.3, LINE, .3, .3, .75);
    brush(h, [[-9, 153], [0, 161], [9, 153]], 2.3, LINE, .2, .2);
    return h
  };
  const man = (g, p, o) => {
    if (o.jeans.jlen !== 'full') MLEG.forEach(d => p('path', [d], {
      fill: SKIN
    }));
    MSHOE.forEach(d => p('path', [d], {
      fill: '#fbfbfb'
    }));
    p('path', ['M-40,707L-4,707M6,707L42,707'], {
      strokeWidth: 2
    });
    MARM.forEach(d => p('path', [d], {
      fill: SKIN
    }));
    p('path', ['M-54,210Q0,198 54,210L46,330L-46,330Z'], {
      fill: SKIN
    });
    p('path', ['M-14,166L14,166L15,206L-15,206Z'], {
      fill: SKIN
    });
    head(g);
    hairDraw(el(g, 'g'));
    jeans(g, p, o.jeans);
    shirt(g, p, o.shirt);
    for (const x of [-73, 73]) p('ellipse', [x, 414, 20, 28], {
      fill: SKIN
    })
  };
  // a sofa from the front: x = 0 is the middle, the floor is at y = 0, the top of the back at y = -216
  const sofa = (g, p, o) => {
    const W = o.seats * 110,
      X = W / 2,
      a = o.arms === 'none' ? 0 : 44,
      yb = o.legs === 'wood' ? -36 : -6,
      c = o.col,
      lite = `color-mix(in srgb,${c} 82%,#fff)`,
      dark = `color-mix(in srgb,${c} 86%,#000)`;
    const tex = d => {
      if (o.mat === 'fabric') p('path', [d], {
        fill: '#00000024',
        fillStyle: 'hachure',
        hachureGap: 7,
        hachureAngle: -50,
        fillWeight: 1.1,
        stroke: 'none'
      })
    };
    const shine = d => {
      if (o.mat === 'leather') p('path', [d], {
        stroke: '#fff',
        strokeWidth: 4,
        roughness: .5
      }).style.opacity = .75
    };
    if (o.legs === 'wood')
      for (const x of [-X - a + 14, X + a - 14]) p('path', [`M${x-7},${yb}L${x+7},${yb}L${x+3},0L${x-3},0Z`], {
        fill: '#7b4a2c'
      });
    const back = `M${-X},-100L${-X},-196Q${-X},-216 ${-X+20},-216L${X-20},-216Q${X},-216 ${X},-196L${X},-100Z`;
    p('path', [back], {
      fill: c
    });
    tex(back);
    for (let k = 1; k < o.seats; k++) p('line', [-X + k * 110, -208, -X + k * 110, -118], {
      strokeWidth: 1.8
    });
    for (let k = 0; k < o.seats; k++) shine(`M${-X+k*110+22},-196Q${-X+k*110+55},-206 ${-X+k*110+88},-196`);
    for (const s of [-1, 1]) {
      if (!a) break;
      const x0 = s < 0 ? -X - a : X,
        d = o.arms === 'round' ? `M${x0},${yb}L${x0},-136Q${x0},-164 ${x0+22},-164Q${x0+44},-164 ${x0+44},-136L${x0+44},${yb}Z` : `M${x0},${yb}L${x0},-152L${x0+44},-152L${x0+44},${yb}Z`;
      p('path', [d], {
        fill: c
      });
      tex(d);
      shine(o.arms === 'round' ? `M${x0+10},-140Q${x0+22},-154 ${x0+34},-140` : `M${x0+10},-140L${x0+34},-140`)
    }
    const base = `M${-X},-92L${X},-92L${X},${yb}L${-X},${yb}Z`;
    p('path', [base], {
      fill: dark
    });
    tex(base);
    for (let k = 0; k < o.seats; k++) {
      const d = `M${-X+k*110+3},-124L${-X+k*110+107},-124L${-X+k*110+107},-90L${-X+k*110+3},-90Z`;
      p('path', [d], {
        fill: lite
      });
      tex(d)
    }
  };
  // jewelry: metal lines with a dark edge, a stone in a metal frame
  const metal = (g, d, w, c) => {
    for (const [s, k] of [
        [INK, w + 5],
        [c, w]
      ]) el(g, 'path', {
      d,
      fill: 'none',
      stroke: s,
      'stroke-width': k,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round'
    })
  };
  const heartD = (x, y, s) => `M${x},${y+s*.9}C${x-s*1.4},${y} ${x-s*.9},${y-s*1.05} ${x},${y-s*.4}C${x+s*.9},${y-s*1.05} ${x+s*1.4},${y} ${x},${y+s*.9}Z`;
  const stone = (g, o, x, y, r) => {
    const d = o.stone === 'heart' ? heartD(x, y, r) : `M${x-r},${y}a${r},${r} 0 1,0 ${2*r},0a${r},${r} 0 1,0 ${-2*r},0Z`;
    for (const [s, k] of [
        [INK, r * .45 + 5],
        [o.metal, r * .45]
      ]) el(g, 'path', {
      d,
      fill: o.gem,
      stroke: s,
      'stroke-width': k,
      'stroke-linejoin': 'round'
    });
    el(g, 'path', {
      d: `M${x-r*.5},${y-r*.12}q${r*.12},${-r*.4} ${r*.55},${-r*.45}`,
      stroke: '#fff',
      'stroke-width': r * .16,
      fill: 'none',
      'stroke-linecap': 'round',
      opacity: .9
    })
  };
  const VELVET = '#3a3346';
  const jewel = (g, p, o, bare) => {
    if (o.type === 'ring') {
      if (!bare) p('ellipse', [0, 610, 340, 120], {
        fill: VELVET
      });
      metal(g, 'M0,384a84,96 0 1,0 0.1,0Z', 17, o.metal);
      el(g, 'path', {
        d: 'M-60,420Q-80,470 -64,530',
        stroke: '#fff',
        'stroke-width': 4,
        fill: 'none',
        'stroke-linecap': 'round',
        opacity: .6
      });
      if (o.stone !== 'none') stone(g, o, 0, 366, 30)
    } else if (o.type === 'necklace') {
      if (!bare) p('path', ['M-46,80L46,80L50,250Q120,268 190,330Q232,372 238,760L-238,760Q-232,372 -190,330Q-120,268 -50,250Z'], {
        fill: VELVET
      });
      const d = 'M-50,236Q-44,400 0,426Q44,400 50,236';
      el(g, 'path', {
        d,
        fill: 'none',
        stroke: INK,
        'stroke-width': 9,
        'stroke-linecap': 'round'
      });
      el(g, 'path', {
        d,
        fill: 'none',
        stroke: o.metal,
        'stroke-width': 5,
        'stroke-dasharray': '9 3',
        'stroke-linecap': 'round'
      });
      if (o.stone === 'none') {
        metal(g, 'M0,426L0,440', 5, o.metal);
        el(g, 'circle', {
          cx: 0,
          cy: 462,
          r: 20,
          fill: o.metal,
          stroke: INK,
          'stroke-width': 3
        })
      } else {
        metal(g, 'M0,426L0,436', 5, o.metal);
        stone(g, o, 0, 466, 28)
      }
    } else {
      if (!bare) {
        p('rectangle', [-170, 220, 340, 360], {
          fill: '#fff'
        });
        for (const x of [-80, 80]) el(g, 'circle', {
          cx: x,
          cy: 286,
          r: 5,
          fill: '#bbb'
        })
      }
      for (const x of [-80, 80]) {
        metal(g, `M${x},286C${x-34},286 ${x-34},332 ${x},340`, 6, o.metal);
        if (o.stone === 'none') metal(g, `M${x},340a60,60 0 1,0 0.1,0Z`, 9, o.metal);
        else {
          metal(g, `M${x},340L${x},384`, 6, o.metal);
          stone(g, o, x, 430, 40)
        }
      }
    }
  };
  // a product drawn small, centered on x, y
  const MID = {
    shirt: () => 281,
    dress: o => (196 + HEM[o.len]) / 2
  };
  const icon = (svg, g, kind, o, x, y, s) => {
    const q = el(g, 'g', {
      transform: `translate(${x},${y-s*MID[kind](o)}) scale(${s})`
    });
    (kind === 'shirt' ? shirt : dress)(q, pen(svg, q), o);
    return q
  };

  // ---------- the walkthrough: a store page ----------
  const WS = {
      sl: 'short',
      collar: 'collar',
      pocket: 'pocket',
      pat: 'checks',
      col: BLUE
    },
    WJ = {
      fit: 'straight',
      jlen: 'full',
      rip: 'plain',
      col: '#2a3f73'
    };
  // the model leans: his drawing turns by T degrees around his feet
  const T = 8,
    CS = Math.cos(T * Math.PI / 180),
    SN = Math.sin(T * Math.PI / 180),
    FT = `translate(290,0) rotate(${T} 0 714)`,
    F = ([x, y]) => [290 + x * CS - (y - 714) * SN, 714 + x * SN + (y - 714) * CS],
    bb = (P, m) => {
      const q = P.map(F),
        X = q.map(a => a[0]),
        Y = q.map(a => a[1]),
        x = Math.min(...X) - m,
        y = Math.min(...Y) - m;
      return [x, y, Math.max(...X) + m - x, Math.max(...Y) + m - y]
    },
    C = F([0, 281]);
  const st = $('stage'),
    wrap = el(st, 'g'),
    p = pen(st, wrap);
  el(wrap, 'rect', {
    x: -400,
    y: -300,
    width: 2000,
    height: 1400,
    fill: '#fff'
  });
  el(wrap, 'rect', {
    x: 0,
    y: 0,
    width: 1200,
    height: 58,
    fill: '#f6f1ea'
  });
  word(wrap, 40, 41, 'shop', 32, INK, 'start');
  p('rectangle', [180, 12, 560, 34], {
    fill: '#fff',
    strokeWidth: 2,
    roughness: .6
  });
  p('circle', [203, 28, 16], {
    strokeWidth: 2.4
  });
  p('line', [209, 34, 217, 42], {
    strokeWidth: 2.6
  });
  for (const x of [800, 880, 960]) p('line', [x, 30, x + 50, 30], {
    stroke: '#0004',
    strokeWidth: 6,
    roughness: .8
  });
  p('path', ['M1108,16L1120,16L1128,40L1160,40L1166,22L1124,22'], {
    fill: 'none',
    strokeWidth: 2.6
  });
  for (const x of [1132, 1156]) p('circle', [x, 48, 8], {
    fill: '#1b1b1f'
  });
  p('rectangle', [40, 76, 500, 660], {
    fill: '#efe7df'
  });
  el(wrap, 'ellipse', {
    cx: 290,
    cy: 713,
    rx: 110,
    ry: 12,
    fill: '#0000001a'
  });
  const fig = el(wrap, 'g', {
    transform: FT
  });
  man(fig, pen(st, fig), {
    shirt: WS,
    jeans: WJ
  });
  word(wrap, 600, 150, 'Summer shirt', 50, INK, 'start');
  word(wrap, 600, 212, '$39', 38, INK, 'start');
  word(wrap, 600, 276, 'Size', 28, '#4a4650', 'start');
  ['S', 'M', 'L'].forEach((t, k) => {
    p('rectangle', [680 + k * 74, 240, 58, 50], {
      strokeWidth: 2.4,
      roughness: .7,
      fill: k === 1 ? '#ffe9a8' : '#fff'
    });
    word(wrap, 709 + k * 74, 276, t, 28)
  });
  const buy = el(wrap, 'g');
  pen(st, buy)('rectangle', [600, 324, 340, 74], {
    fill: '#1b1b1f',
    roughness: .7
  });
  word(buy, 770, 372, 'Add to cart', 32, '#fff');
  const det = el(wrap, 'g');
  word(det, 600, 470, 'Details', 28, '#4a4650', 'start');
  for (const [y, w] of [
      [512, 520],
      [550, 470],
      [588, 330]
    ]) pen(st, det)('line', [600, y, 600 + w, y], {
    stroke: '#0003',
    strokeWidth: 9,
    roughness: .8
  });
  // Find: a white layer over everything but the photo
  const dim = el(wrap, 'path', {
    d: 'M-400,-300H1600V1100H-400ZM40,76V736H540V76Z',
    'fill-rule': 'evenodd',
    fill: '#fff'
  });
  // boxes around the turned products (in page units)
  const BS = bb([
      [-16, 196],
      [16, 196],
      [54, 210],
      [82, 262],
      [62, 274],
      [46, 352],
      [0, 364],
      [-46, 352],
      [-62, 274],
      [-82, 262],
      [-54, 210],
      [-32, 204],
      [32, 204]
    ], 8),
    BJ = bb([
      [-42, 318],
      [42, 318],
      [38, 520],
      [-38, 520],
      [38, 694],
      [-38, 694]
    ], 8),
    BF = bb([
      [-44, 684],
      [44, 684],
      [-44, 714],
      [44, 714]
    ], 6);
  // Zoom: only the shirt box stays
  const cover = el(wrap, 'path', {
    d: `M-400,-300H1600V1100H-400ZM${BS[0]},${BS[1]}V${BS[1]+BS[3]}H${BS[0]+BS[2]}V${BS[1]}Z`,
    'fill-rule': 'evenodd',
    fill: '#fff'
  });
  const box = (r, t, side) => {
    const g = el(wrap, 'g');
    g.box = el(g, 'g');
    g.lab = el(g, 'g');
    g.r = r;
    el(g.box, 'rect', {
      x: r[0],
      y: r[1],
      width: r[2],
      height: r[3],
      fill: 'none',
      stroke: '#fff',
      'stroke-width': 9,
      opacity: .7,
      'vector-effect': 'non-scaling-stroke'
    });
    pen(st, g.box)('rectangle', r, {
      stroke: MARK,
      strokeWidth: 4,
      roughness: .5
    });
    const f = 28,
      w = pillW(t, f);
    pill(g.lab, side < 0 ? r[0] - w / 2 - 6 : r[0] + r[2] + w / 2 + 6, r[1] + f * 1.1 + 2, t, f, MARK);
    return g
  };
  const boxes = [box(BS, 'shirt', -1), box(BJ, 'jeans', -1), box(BF, 'shoes', 1)];
  // Align and Tags: drawn in the model's own (turned) frame, so they stand straight when the picture is turned back
  const fr = el(wrap, 'g', {
      transform: FT
    }),
    CB = [-98, 188, 196, 186],
    cover2 = el(fr, 'path', {
      d: `M-900,-900H900V1700H-900ZM${CB[0]},${CB[1]}V${CB[1]+CB[3]}H${CB[0]+CB[2]}V${CB[1]}Z`,
      'fill-rule': 'evenodd',
      fill: '#fff'
    }),
    box2 = el(fr, 'g');
  el(box2, 'rect', {
    x: CB[0],
    y: CB[1],
    width: CB[2],
    height: CB[3],
    fill: 'none',
    stroke: '#fff',
    'stroke-width': 9,
    opacity: .7,
    'vector-effect': 'non-scaling-stroke'
  });
  pen(st, box2)('rectangle', CB, {
    stroke: MARK,
    strokeWidth: 4,
    roughness: .5
  });
  const axis = el(fr, 'line', {
    x1: 0,
    x2: 0,
    y1: 172,
    y2: 390,
    stroke: MARK,
    'stroke-width': 3.5,
    'stroke-dasharray': '10 8',
    'vector-effect': 'non-scaling-stroke'
  });
  const TAGS = [
    ['shirt', -186, 352, -34, 326],
    ['short sleeves', -186, 290, -70, 266],
    ['collar', 186, 228, 24, 214],
    ['chest pocket', -186, 228, -27, 262],
    ['blue', 186, 290, 30, 300],
    ['checks', 186, 352, 26, 336]
  ];
  const tagsG = el(fr, 'g'),
    tags = TAGS.map(([t, x, y, tx, ty]) => {
      const g = el(tagsG, 'g'),
        f = 21,
        w = pillW(t, f),
        ex = x < 0 ? x + w / 2 : x - w / 2,
        ey = y - f * .35;
      for (const [c, sw] of [
          ['#fff', 8],
          [MARK2, 3.5]
        ]) el(g, 'line', {
        x1: ex,
        y1: ey,
        x2: tx,
        y2: ty,
        stroke: c,
        'stroke-width': sw,
        'stroke-linecap': 'round',
        'vector-effect': 'non-scaling-stroke'
      });
      el(g, 'circle', {
        cx: tx,
        cy: ty,
        r: 5,
        fill: MARK2,
        stroke: '#fff',
        'stroke-width': 2.5,
        'vector-effect': 'non-scaling-stroke'
      });
      pill(g, x, y, t, f, MARK2);
      g.c = [x, ey];
      return g
    });
  // Similar: the page after the shirt is sold out
  const near = [
    [{
      sl: 'long',
      collar: 'collar',
      pocket: 'pocket',
      pat: 'checks',
      col: BLUE
    }, 700, 236],
    [{
      sl: 'short',
      collar: 'collar',
      pocket: 'none',
      pat: 'checks',
      col: BLUE
    }, 716, 452],
    [{
      sl: 'short',
      collar: 'collar',
      pocket: 'pocket',
      pat: 'checks',
      col: '#7fa6ee'
    }, 508, 474]
  ];
  const sold = el(wrap, 'g'),
    grey = el(sold, 'g');
  pen(st, grey)('rectangle', [600, 324, 340, 74], {
    fill: '#d9d3cc',
    roughness: .7
  });
  word(grey, 770, 372, 'Sold out', 32, '#5c5650');
  const stamp = el(sold, 'g');
  el(stamp, 'rect', {
    x: 160,
    y: 427,
    width: 280,
    height: 86,
    rx: 10,
    fill: '#fff',
    opacity: .92
  });
  pen(st, stamp)('rectangle', [160, 427, 280, 86], {
    stroke: MARK,
    strokeWidth: 6,
    roughness: .8
  });
  word(stamp, 300, 489, 'SOLD OUT', 52, MARK);
  const simT = word(sold, 600, 470, 'Similar, in stock', 30, INK, 'start'),
    cards = near.map(([o], k) => {
      const g = el(sold, 'g'),
        x = 600 + k * 193;
      pen(st, g)('rectangle', [x, 492, 175, 240], {
        fill: '#fff',
        roughness: .7
      });
      icon(st, g, 'shirt', o, x + 87, 590, .74);
      word(g, x + 87, 712, ['$36', '$44', '$35'][k], 30);
      g.c = [x + 87, 612];
      return g
    });
  // a vertical line that the shirt's middle line turns to (Align)
  const plumb = el(st, 'line', {
    x1: C[0],
    x2: C[0],
    y1: C[1] - 150,
    y2: C[1] + 150,
    stroke: INK,
    'stroke-width': 3,
    'stroke-dasharray': '9 8',
    'vector-effect': 'non-scaling-stroke'
  });
  // Map: shirts on a map, similar ones close together
  const map = el(st, 'g', {
      class: 'in2'
    }),
    mq = pen(st, map);
  el(map, 'rect', {
    x: -400,
    y: -300,
    width: 2000,
    height: 1400,
    fill: '#fff'
  });
  word(map, 200, 120, 'This shirt', 36);
  icon(st, map, 'shirt', WS, 200, 330, 1);
  mq('path', ['M400,40Q780,14 1160,40Q1184,380 1162,720Q780,744 402,720Q380,380 400,40Z'], {
    fill: '#f3f0ff',
    strokeWidth: 2
  });
  word(map, 1130, 92, 'Shirts', 32, '#4a4650', 'end');
  const Q = [606, 352],
    rays = el(map, 'g');
  near.forEach(([, x, y]) => el(rays, 'line', {
    x1: Q[0],
    y1: Q[1],
    x2: x,
    y2: y,
    stroke: MARK2,
    'stroke-width': 3.5,
    'stroke-linecap': 'round',
    pathLength: 1,
    'stroke-dasharray': 1,
    'vector-effect': 'non-scaling-stroke'
  }));
  for (const [o, x, y] of [
      ...near,
      [{
        sl: 'short',
        collar: 'none',
        pocket: 'none',
        pat: 'plain',
        col: '#f4f2ec'
      }, 880, 140],
      [{
        sl: 'long',
        collar: 'collar',
        pocket: 'none',
        pat: 'plain',
        col: RED
      }, 1050, 190],
      [{
        sl: 'short',
        collar: 'collar',
        pocket: 'pocket',
        pat: 'stripes',
        col: GREEN
      }, 900, 330],
      [{
        sl: 'long',
        collar: 'collar',
        pocket: 'pocket',
        pat: 'plain',
        col: '#2c2c36'
      }, 1070, 400],
      [{
        sl: 'short',
        collar: 'none',
        pocket: 'none',
        pat: 'dots',
        col: '#f58fb8'
      }, 880, 590],
      [{
        sl: 'short',
        collar: 'collar',
        pocket: 'none',
        pat: 'stripes',
        col: '#f2c14e'
      }, 1050, 600],
      [{
        sl: 'long',
        collar: 'collar',
        pocket: 'none',
        pat: 'checks',
        col: RED
      }, 640, 620]
    ]) icon(st, map, 'shirt', o, x, y, .52);
  const rings = near.map(([, x, y]) => {
    const g = el(map, 'g');
    pen(st, g)('circle', [x, y, 150], {
      stroke: MARK2,
      strokeWidth: 3.5,
      roughness: .8
    });
    return g
  });
  const trail = el(map, 'path', {
      fill: 'none',
      stroke: MARK2,
      'stroke-width': 3,
      'stroke-dasharray': '8 9',
      'vector-effect': 'non-scaling-stroke'
    }),
    qdot = el(map, 'circle', {
      r: 15,
      fill: MARK2,
      stroke: '#fff',
      'stroke-width': 4
    });

  // ---------- steps ----------
  const fitV = (r, m) => {
      let w = r[2] + 2 * m,
        h = r[3] + 2 * m;
      if (w / h < 1200 / 760) w = h * 1200 / 760;
      else h = w * 760 / 1200;
      return [r[0] + r[2] / 2 - w / 2, r[1] + r[3] / 2 - h / 2, w, h, 0]
    },
    full = [0, 0, 1200, 760, 0],
    ZV = fitV(BS, 44),
    DV = [C[0] - 280, C[1] - 280 * 760 / 1200, 560, 560 * 760 / 1200, -T];
  const S = [
    ['Photo', 'Start with a product photo', 'An online store shows a shirt on a model. He leans a little, so the shirt is tilted. The photo also has jeans and shoes.', full],
    ['Find', 'Find every product', 'A detector draws a box around each product in the photo: the shirt, the jeans and the shoes.', full],
    ['Zoom', 'Zoom in on one product', 'Each box is cut out, so the next models see only one product.', ZV],
    ['Align', 'Turn it upright', 'The cut-out is turned until the shirt stands straight. Then the same product always looks the same way. This is the zoom and align idea from the hair project.', DV],
    ['Tags', 'Name the details', 'The attribute models answer many questions about the aligned shirt: what product it is, its sleeves, collar, pocket, color and pattern.', DV],
    ['Map', 'Put it on a map of shirts', 'An encoder turns each aligned photo into a point on a map. Products are compared only inside their group, here shirts. Similar shirts end up close to each other.', full],
    ['Similar', 'Sold out? Show the nearest', 'This shirt is sold out. So the store shows the nearest shirts on the map that are still in stock.', full]
  ];
  S.more = [0, 1200, 300, 600, 1800, 1000, 1200];
  let i = 0,
    cur = [...full],
    raf, raf2, mt;
  const still = matchMedia('(prefers-reduced-motion:reduce)'),
    put = () => {
      st.setAttribute('viewBox', cur.slice(0, 4).join(' '));
      wrap.setAttribute('transform', `rotate(${cur[4]} ${C[0]} ${C[1]})`)
    };
  const ease = k => k < .5 ? 4 * k ** 3 : 1 - ((2 - 2 * k) ** 3) / 2,
    seg = (k, a, b) => ease(Math.min(1, Math.max(0, (k - a) / (b - a)))),
    // camera between two views: the zoom changes at an even speed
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
    pop = (g, c, k) => {
      const s = .6 + .4 * k + .12 * Math.sin(Math.PI * k);
      g.style.opacity = Math.min(1, k * 2);
      g.setAttribute('transform', `translate(${c[0]},${c[1]}) scale(${s}) translate(${-c[0]},${-c[1]})`)
    };
  // Find: each box starts around the whole photo and closes in on its product
  const F0 = [52, 88, 476, 636],
    closeIn = (g, k) => {
      const e = ease(k),
        R = g.r,
        r = R.map((v, j) => F0[j] + (v - F0[j]) * e);
      g.box.setAttribute('transform', `translate(${r[0]-R[0]*r[2]/R[2]},${r[1]-R[1]*r[3]/R[3]}) scale(${r[2]/R[2]},${r[3]/R[3]})`);
      g.box.style.opacity = Math.min(1, k * 4);
      g.lab.style.display = k < 1 ? 'none' : ''
    };
  const findAt = k => {
    dim.style.opacity = .78 * seg(k, 0, .15);
    boxes.forEach((b, j) => closeIn(b, Math.min(1, Math.max(0, (k - .1 - .26 * j) / .32))))
  };
  const zoomAt = (k, from) => {
    cover.style.opacity = from === 3 || from === 4 ? 1 : seg(k, 0, .3);
    boxes.forEach((b, j) => {
      if (j) b.style.opacity = 1 - seg(k, 0, .25)
    })
  };
  // Align: the picture turns back (camera), then the upright cut-out replaces the box
  const alignAt = k => {
    const f = seg(k, .72, .9);
    boxes[0].style.opacity = 1 - f;
    cover2.style.opacity = box2.style.opacity = f;
    axis.style.opacity = plumb.style.opacity = seg(k, 0, .12)
  };
  const tagAt = k => tags.forEach((g, j) => pop(g, g.c, Math.min(1, Math.max(0, (k - .04 - .15 * j) / .12))));
  const mapAt = k => {
    const e = seg(k, .12, .45),
      x = 200 + (Q[0] - 200) * e,
      y = 330 + (Q[1] - 330) * e - 90 * Math.sin(Math.PI * e);
    qdot.setAttribute('cx', x);
    qdot.setAttribute('cy', y);
    trail.setAttribute('d', e > 0 ? `M200,330Q${(200+Q[0])/2},${(330+Q[1])/2-180} ${Q[0]},${Q[1]}` : '');
    trail.style.opacity = e > .05 ? .6 : 0;
    [...rays.children].forEach(l => l.setAttribute('stroke-dashoffset', 1 - seg(k, .5, .68)));
    rings.forEach((g, j) => g.style.opacity = seg(k, .66 + .07 * j, .74 + .07 * j))
  };
  const soldAt = (k, fromMap) => {
    if (fromMap) {
      map.style.opacity = 1 - seg(k, 0, .12);
      vis(map, k < .12)
    }
    const s = seg(k, .12, .26);
    stamp.style.opacity = s;
    stamp.setAttribute('transform', `rotate(-12 300 470) translate(300,470) scale(${1.6-.6*s}) translate(-300,-470)`);
    vis(grey, k >= .3);
    vis(buy, k < .3);
    det.style.opacity = 1 - seg(k, .3, .38);
    simT.style.opacity = seg(k, .38, .46);
    cards.forEach((g, j) => pop(g, g.c, Math.min(1, Math.max(0, (k - .46 - .12 * j) / .12))))
  };
  $('steps').innerHTML = S.map((s, n) => `<button id="s${n}">${s[0]}</button>`).join('');
  const text = n => {
    const s = S[n];
    $('say').innerHTML = `<h3>${s[1]}</h3><p>${s[2]}</p>`;
    S.forEach((_, k) => $('s' + k).setAttribute('aria-pressed', k === n));
    $('count').textContent = `Step ${n+1} of ${S.length}`
  };
  // steps: 0 Photo, 1 Find, 2 Zoom, 3 Align, 4 Tags, 5 Map, 6 Similar
  const show = (n, move = true) => {
    const was = i;
    i = n;
    text(n);
    cancelAnimationFrame(raf2);
    clearTimeout(mt);
    map.removeAttribute('transform');
    map.style.opacity = 1;
    const a = gap(S, n),
      run = fn => move ? play(a, fn) : fn(1);
    vis(dim, n === 1);
    vis(cover, n >= 2 && n <= 4);
    vis(cover2, n === 3 || n === 4);
    vis(box2, n === 3 || n === 4);
    vis(axis, n === 3);
    vis(plumb, n === 3);
    vis(tagsG, n === 4);
    cover.style.opacity = cover2.style.opacity = box2.style.opacity = 1;
    boxes.forEach((b, j) => {
      vis(b, n === 1 || n === 2 && (!j || was === 1) || n === 3 && !j);
      closeIn(b, 1);
      b.style.opacity = 1;
      if (n >= 2) b.lab.style.display = 'none'
    });
    vis(map, n === 5 || n === 6 && was === 5 && move);
    vis(sold, n === 6);
    vis(buy, n !== 6);
    vis(grey, n === 6);
    det.style.opacity = 1;
    if (n === 1) run(findAt);
    if (n === 2) run(k => zoomAt(k, was));
    if (n === 3) run(alignAt);
    if (n === 4) run(tagAt);
    if (n === 5) run(mapAt);
    if (n === 6) run(k => soldAt(k, was === 5 && move));
    const to = S[n][3];
    if (!move) {
      cancelAnimationFrame(raf);
      cur = [...to];
      return put()
    }
    if (n === 2) fly(ZV, .3 * a, .7 * a);
    else if (n === 3) fly(DV, 0, .65 * a);
    else if (n === 5) {
      // the map fades in over the last picture, then the camera resets behind it
      if (cur.some((v, j) => Math.abs(v - full[j]) > .5)) {
        cancelAnimationFrame(raf);
        map.setAttribute('transform', `translate(${cur[0]},${cur[1]}) scale(${cur[2]/1200})`);
        mt = setTimeout(() => {
          if (i !== 5) return;
          map.removeAttribute('transform');
          cur = [...full];
          put()
        }, still.matches ? 0 : 520)
      }
    } else fly(to, 0, 900)
  };
  S.forEach((_, k) => $('s' + k).onclick = () => show(k));
  show(0, false);
  walk({
    S,
    text,
    show,
    step: () => i
  });

  // ---------- Every tag is a question: build a product ----------
  const SHCOL = [
      ['blue', BLUE],
      ['white', '#f4f2ec'],
      ['pink', '#f58fb8'],
      ['green', GREEN],
      ['red', RED],
      ['black', '#2c2c36']
    ],
    DCOL = [
      ['green', GREEN],
      ['red', RED],
      ['blue', BLUE],
      ['yellow', '#f2c14e'],
      ['pink', '#f58fb8'],
      ['black', '#2c2c36']
    ],
    JCOL = [
      ['light blue', '#9dbde6'],
      ['blue', '#4a78c2'],
      ['dark blue', '#2a3f73'],
      ['black', '#2c2c36']
    ],
    METAL = [
      ['gold', '#e3b34a'],
      ['silver', '#c3c7cf'],
      ['rose gold', '#e8a48f']
    ],
    GEM = [
      ['red', RED],
      ['blue', BLUE],
      ['green', GREEN],
      ['clear', '#e6f3ff']
    ],
    SCOL = [
      ['grey', '#9aa0a8'],
      ['mustard', '#e8ba6a'],
      ['green', '#3f7d5c'],
      ['blue', '#3d5fa8'],
      ['terracotta', '#aa6047']
    ];
  // [row title, key, values (a [name, color] list is a row of color buttons), the tag a value gives]
  const KIND = {
    shirt: [
      ['Sleeves', 'sl', ['short', 'long'], v => v + ' sleeves'],
      ['Collar', 'collar', ['collar', 'none'], v => v === 'none' ? 'no collar' : 'collar'],
      ['Pocket', 'pocket', ['pocket', 'none'], v => v === 'none' ? 'no pocket' : 'chest pocket'],
      ['Pattern', 'pat', ['plain', 'checks', 'stripes', 'dots']],
      ['Color', 'col', SHCOL]
    ],
    jeans: [
      ['Fit', 'fit', ['skinny', 'straight', 'wide', 'bootcut']],
      ['Length', 'jlen', ['full', 'cropped'], v => v === 'full' ? 'full length' : 'cropped'],
      ['Knees', 'rip', ['plain', 'ripped'], v => v === 'plain' ? 'no rips' : 'ripped'],
      ['Color', 'col', JCOL]
    ],
    dress: [
      ['Length', 'len', ['mini', 'midi', 'maxi']],
      ['Sleeves', 'sl', ['none', 'short', 'long'], v => v === 'none' ? 'no sleeves' : v + ' sleeves'],
      ['Neckline', 'neck', ['round', 'V'], v => v === 'V' ? 'V-neck' : 'round neck'],
      ['Pattern', 'pat', ['plain', 'dots', 'stripes', 'flowers']],
      ['Color', 'col', DCOL]
    ],
    jewelry: [
      ['Type', 'type', ['ring', 'necklace', 'earrings']],
      ['Metal', 'metal', METAL],
      ['Stone', 'stone', ['none', 'round', 'heart'], v => v === 'none' ? 'no stone' : v + ' stone'],
      ['Stone color', 'gem', GEM]
    ],
    sofa: [
      ['Seats', 'seats', [2, 3], v => v + ' seats'],
      ['Arms', 'arms', ['round', 'square', 'none'], v => v === 'none' ? 'no arms' : v + ' arms'],
      ['Legs', 'legs', ['wood', 'none'], v => v === 'none' ? 'no legs' : 'wooden legs'],
      ['Material', 'mat', ['fabric', 'leather']],
      ['Color', 'col', SCOL]
    ]
  };
  const now = {
    shirt: {
      sl: 'short',
      collar: 'collar',
      pocket: 'pocket',
      pat: 'checks',
      col: 0
    },
    jeans: {
      fit: 'straight',
      jlen: 'full',
      rip: 'plain',
      col: 2
    },
    dress: {
      len: 'midi',
      sl: 'short',
      neck: 'V',
      pat: 'flowers',
      col: 0
    },
    jewelry: {
      type: 'necklace',
      metal: 0,
      stone: 'heart',
      gem: 0
    },
    sofa: {
      seats: 3,
      arms: 'round',
      legs: 'wood',
      mat: 'fabric',
      col: 0
    }
  };
  let kind = 'shirt';
  const doll = $('doll'),
    isSw = vals => Array.isArray(vals[0]);
  // what to draw: color rows give their color
  const look = k => {
    const o = {};
    for (const [, key, vals] of KIND[k]) o[key] = isSw(vals) ? vals[now[k][key]][1] : now[k][key];
    return o
  };
  $('kinds').innerHTML = Object.keys(KIND).map(k => `<button data-k="${k}">${k[0].toUpperCase()+k.slice(1)}</button>`).join('');
  $('opts').innerHTML = Object.entries(KIND).map(([k, rows]) => `<div data-k="${k}">` + rows.map(([t, key, vals]) => `<div class="row"><b>${t}</b><div class="chips" role="group" aria-label="${t}">` + vals.map((v, n) => isSw(vals) ? `<button class="sw" data-key="${key}" data-v="${n}" aria-label="${v[0]}" title="${v[0]}" style="background:${v[1]}"></button>` : `<button data-key="${key}" data-v="${v}">${v}</button>`).join('') + '</div></div>').join('') + '</div>').join('');
  const draw = () => {
    const v = now[kind],
      o = look(kind);
    doll.innerHTML = '';
    const g = el(doll, 'g'),
      sd = {
        n: 900
      },
      q = pen(doll, g, sd);
    if (kind === 'sofa') {
      el(g, 'rect', {
        x: -300,
        y: 40,
        width: 600,
        height: 700,
        fill: '#f4ece6'
      });
      el(g, 'rect', {
        x: -300,
        y: 640,
        width: 600,
        height: 120,
        fill: '#e3d3c0'
      });
      q('line', [-300, 640, 300, 640], {
        strokeWidth: 2
      });
      q('rectangle', [-95, 160, 190, 130], {
        fill: '#fff'
      });
      q('circle', [-46, 196, 34], {
        fill: '#ffd53d',
        strokeWidth: 2
      });
      q('path', ['M-80,276L-30,214L0,250L34,202L80,276Z'], {
        fill: '#9fd8bc',
        strokeWidth: 2
      });
      const s = el(g, 'g', {
        transform: 'translate(0,640) scale(1.15)'
      });
      sofa(s, pen(doll, s, sd), o)
    } else {
      el(g, 'rect', {
        x: -300,
        y: 40,
        width: 600,
        height: 720,
        fill: '#efe7df'
      });
      if (kind === 'jewelry') jewel(g, q, o);
      else {
        el(g, 'ellipse', {
          cx: 0,
          cy: 713,
          rx: 110,
          ry: 12,
          fill: '#0000001a'
        });
        if (kind === 'dress') form(g, q, o);
        else man(g, q, {
          shirt: look('shirt'),
          jeans: look('jeans')
        })
      }
    }
    const tags = KIND[kind].map(([, key, vals, f]) => {
      if (key === 'gem' && v.stone === 'none') return '';
      const x = isSw(vals) ? vals[v[key]][0] : v[key];
      return f ? f(x) : x
    }).filter(Boolean);
    if (kind !== 'jewelry') tags.unshift(kind);
    $('out').innerHTML = tags.map(t => `<span>${t}</span>`).join('');
    doll.setAttribute('aria-label', 'Doodle of a product: ' + tags.join(', '));
    for (const b of document.querySelectorAll('#kinds button')) b.setAttribute('aria-pressed', b.dataset.k === kind);
    for (const d of $('opts').children) d.hidden = d.dataset.k !== kind;
    for (const b of document.querySelectorAll(`#opts [data-k=${kind}] button`)) b.setAttribute('aria-pressed', String(v[b.dataset.key]) === b.dataset.v)
  };
  $('kinds').onclick = e => {
    const b = e.target.closest('button');
    if (b) {
      kind = b.dataset.k;
      draw()
    }
  };
  $('opts').onclick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    const v = b.dataset.v,
      n = +v;
    now[kind][b.dataset.key] = isNaN(n) ? v : n;
    draw()
  };
  $('dice').onclick = () => {
    for (const [, key, vals] of KIND[kind]) {
      const n = Math.floor(Math.random() * vals.length);
      now[kind][key] = isSw(vals) ? n : vals[n]
    }
    draw()
  };
  draw();

  // ---------- What makes two dresses similar? ----------
  const D0 = {
    len: 'midi',
    sl: 'short',
    neck: 'V',
    pat: 'flowers',
    col: GREEN
  };
  for (const [id, o, m] of [
      ['pair1', {
        ...D0,
        pat: 'dots'
      }, 1],
      ['pair2', {
        ...D0,
        len: 'maxi',
        sl: 'long'
      }, 0],
      ['pair3', {
        len: 'mini',
        sl: 'none',
        neck: 'round',
        pat: 'plain',
        col: '#2c2c36'
      }, -1]
    ]) {
    const v = $(id),
      g = el(v, 'g'),
      q = pen(v, g);
    icon(v, g, 'dress', D0, 150, 182, .64);
    icon(v, g, 'dress', o, 450, 182, .64);
    const c = m > 0 ? '#0a8a56' : m < 0 ? '#c22' : 'var(--mark2)';
    if (m > 0) q('path', ['M270,182L292,208L332,152'], {
      stroke: c,
      strokeWidth: 9
    });
    else if (m < 0) q('path', ['M274,156L326,210M326,156L274,210'], {
      stroke: c,
      strokeWidth: 9
    });
    else word(g, 300, 217, '?', 96, c);
    word(g, 300, 384, m > 0 ? 'similar' : m < 0 ? 'not similar' : 'it depends', 36, c)
  }

  // ---------- 3 months of meetings against 3 weeks ----------
  // before: all 5 teams sit in every meeting, and only 1 or 2 of them have something to deliver
  // after: all the teams meet twice (start of the cycle, pre-deployment); in between, only the teams involved meet, and each team decides about its own part
  // the camera shows one lane at a time (the other one is blurred), then the whole picture
  const M = $('meet'),
    defs = el(M, 'defs'),
    TEAM = [
      ['annotation', '#f3c3a2', '#3a2a22', '#6f8fe8'],
      ['training', '#8d5a3c', '#2b2430', '#5fc27e'],
      ['engineering', '#f1d0b5', '#d9a441', '#f58fb8'],
      ['product', '#c68863', '#9aa0a8', '#e8ba6a'],
      ['deployment', '#d9a27c', '#b5562b', '#a67bf0']
    ],
    // before: meeting 1 starts the cycle, meetings 2 to 9 go through these topics; [teams with something to deliver]
    TOPIC = [
      ['model results', [1]],
      ['new annotation class', [0, 1]],
      ['new grouping idea', [3]]
    ],
    ALL = [0, 1, 2, 3, 4],
    XS = [68, 174, 280, 386, 492];
  // one lane: its group, its pen and its blur
  const lane = id => {
    const g = el(M, 'g'),
      f = el(defs, 'filter', {
        id,
        x: '-5%',
        y: '-5%',
        width: '110%',
        height: '110%'
      });
    return {
      g,
      p: pen(M, g),
      b: el(f, 'feGaussianBlur', {
        stdDeviation: 0
      }),
      fog(k) {
        this.b.setAttribute('stdDeviation', 3.5 * k);
        if (k > .01) g.setAttribute('filter', `url(#${id})`);
        else g.removeAttribute('filter');
        g.style.opacity = 1 - .45 * k
      }
    }
  };
  const LB = lane('mtB'),
    LA = lane('mtA');
  const sitter = ({
    g,
    p
  }, x, y, [team, sk, hr, sh], ly) => {
    const o = {};
    p('path', [`M${x-24},${y+58}L${x-24},${y+38}Q${x-24},${y+20} ${x-8},${y+19}L${x+8},${y+19}Q${x+24},${y+20} ${x+24},${y+38}L${x+24},${y+58}Z`], {
      fill: sh
    });
    o.ring = el(g, 'circle', {
      cx: x,
      cy: y,
      r: 27,
      fill: 'none',
      stroke: MARK2,
      'stroke-width': 4,
      'vector-effect': 'non-scaling-stroke'
    });
    p('circle', [x, y, 38], {
      fill: sk
    });
    p('path', [`M${x-19},${y-2}Q${x-20},${y-22} ${x},${y-22}Q${x+20},${y-22} ${x+19},${y-2}Q${x+12},${y-12} ${x},${y-12}Q${x-12},${y-12} ${x-19},${y-2}Z`], {
      fill: hr
    });
    o.shut = el(g, 'path', {
      d: `M${x-11},${y+3}q3,2.5 6,0M${x+5},${y+3}q3,2.5 6,0`,
      fill: 'none',
      stroke: INK,
      'stroke-width': 1.8,
      'vector-effect': 'non-scaling-stroke'
    });
    o.open = el(g, 'g');
    for (const d of [-7, 7]) el(o.open, 'circle', {
      cx: x + d,
      cy: y + 2,
      r: 2.4,
      fill: INK
    });
    o.card = el(g, 'g');
    el(o.card, 'rect', {
      x: x - 14,
      y: y - 74,
      width: 28,
      height: 34,
      rx: 4,
      fill: MARK2,
      stroke: '#fff',
      'stroke-width': 2.5,
      'vector-effect': 'non-scaling-stroke'
    });
    for (const k of [0, 1, 2]) el(o.card, 'line', {
      x1: x - 8,
      x2: x + (k === 2 ? 2 : 8),
      y1: y - 64 + k * 8,
      y2: y - 64 + k * 8,
      stroke: '#fff',
      'stroke-width': 2.4,
      'vector-effect': 'non-scaling-stroke'
    });
    o.zz = el(g, 'g');
    [
      [12, -30, 14],
      [20, -44, 18],
      [30, -60, 22]
    ].forEach(([dx, dy, f]) => word(o.zz, x + dx, y + dy, 'z', f, '#6a6470'));
    o.c = [x, y - 57];
    word(g, x, ly, team, 17, '#4a4650');
    return o
  };
  const flag = ({
    g,
    p
  }, x, y) => {
    p('line', [x, y + 30, x, y - 64], {
      strokeWidth: 3.4
    });
    p('rectangle', [x + 2, y - 64, 48, 30], {
      fill: '#fff',
      strokeWidth: 2.4
    });
    for (let c = 0; c < 4; c++)
      for (let r = 0; r < 2; r++)
        if ((c + r) % 2) el(g, 'rect', {
          x: x + 2 + c * 12,
          y: y - 64 + r * 15,
          width: 12,
          height: 15,
          fill: '#1b1b1f'
        });
    word(g, x + 4, y - 86, 'in the stores', 22, '#4a4650')
  };
  // the new model: it shows up only when its cycle is over, then rolls to the stores
  const token = ({
    g
  }, y) => {
    const t = el(g, 'g');
    el(t, 'circle', {
      r: 21,
      fill: MARK2,
      stroke: '#fff',
      'stroke-width': 4
    });
    word(t, 0, 7, 'v2', 19, '#fff');
    t.go = (k, e) => {
      const s = .4 + .6 * Math.min(1, k * 1.6) + .15 * Math.sin(Math.PI * Math.min(1, k * 1.6));
      t.style.opacity = Math.min(1, k * 3);
      t.setAttribute('transform', `translate(${562+124*e},${y-8+8*e}) scale(${s})`)
    };
    return t
  };
  // the top line of a lane: title, status (violet), a calendar with the days spent
  const top = ({
    g
  }, y, t) => {
    word(g, 30, y, t, 28, INK, 'start');
    const c = el(g, 'g', {
      transform: `translate(380,${y-24})`
    });
    el(c, 'rect', {
      width: 32,
      height: 30,
      rx: 4,
      fill: '#fff',
      stroke: '#1b1b1f',
      'stroke-width': 2.2
    });
    el(c, 'rect', {
      width: 32,
      height: 9,
      rx: 3,
      fill: MARK,
      stroke: '#1b1b1f',
      'stroke-width': 2.2
    });
    for (const x of [9, 23]) el(c, 'line', {
      x1: x,
      x2: x,
      y1: -4,
      y2: 4,
      stroke: '#1b1b1f',
      'stroke-width': 2.6,
      'stroke-linecap': 'round'
    });
    for (const [x, yy] of [[8, 17], [16, 17], [24, 17], [8, 24], [16, 24]]) el(c, 'circle', {
      cx: x,
      cy: yy,
      r: 1.6,
      fill: '#1b1b1f'
    });
    return [word(g, 147, y, '', 22, MARK2, 'start'), word(g, 419, y + 1, '', 28, INK, 'start')]
  };
  const days = n => n === 1 ? '1 day' : n + ' days';
  const [stB, dyB] = top(LB, 46, 'Before:'),
    [stA, dyA] = top(LA, 306, 'After:');
  // before: one long table, the topic of the meeting is written on it
  const room = TEAM.map((l, k) => sitter(LB, XS[k], 150, l, 266));
  LB.p('rectangle', [20, 204, 520, 38], {
    fill: '#c98e5b'
  });
  const topic = word(LB.g, 280, 230, '', 22, '#fff');
  flag(LB, 660, 210);
  const tokB = token(LB, 222);
  // after: a desk for each team; a table for each meeting: all five teams, or three of them
  const desks = TEAM.map((l, k) => sitter(LA, XS[k], 404, l, 514)),
    deskG = XS.map(x => {
      const g = el(LA.g, 'g');
      pen(M, g)('rectangle', [x - 46, 458, 92, 38], {
        fill: '#c98e5b'
      });
      return g
    }),
    table = (a, b, t) => {
      const g = el(LA.g, 'g'),
        x0 = XS[a] - 48,
        x1 = XS[b] + 48;
      pen(M, g)('rectangle', [x0, 458, x1 - x0, 38], {
        fill: '#c98e5b'
      });
      word(g, (x0 + x1) / 2, 484, t, 22, '#fff');
      return g
    },
    // V.K. 12-18: one small meeting in the middle is enough; day, teams at the table, the table
    AM = [
      [1, ALL, table(0, 4, 'start of the cycle')],
      [11, [1, 2, 3], table(1, 3, 'model results')],
      [21, ALL, table(0, 4, 'pre-deployment: deploy or a new cycle')]
    ];
  flag(LA, 660, 464);
  const tokA = token(LA, 476);
  // the after timeline: a meeting = table in (X), hold (H), table out (X, not after the last one); own work in between
  const X = 500,
    H = 1600,
    DAY = 1000 / 6,
    PH = [];
  let at = 0;
  AM.forEach(([d, who, g], j) => {
    const last = j === AM.length - 1;
    PH.push({
      m: j,
      a: at,
      b: at + X + H + (last ? 0 : X),
      d,
      who,
      g
    });
    at += X + H + (last ? 0 : X);
    if (!last) {
      const n = AM[j + 1][0] - d - 1;
      PH.push({
        a: at,
        b: at + n * DAY,
        d0: d + 1,
        n
      });
      at += n * DAY
    }
  });
  // the timeline in ms: before runs at 6 days a second; every camera move takes 1.5 s
  const VW = [0, 0, 770, 520],
    VB1 = [8, 0, 535, 361],
    VB2 = [200, 0, 535, 361],
    VA1 = [8, 159, 535, 361],
    VA2 = [200, 159, 535, 361],
    MV = 1500,
    T1 = MV,
    TB = T1 + 90 * DAY,
    T2 = TB + MV + 1400 + MV,
    TA = T2 + at,
    TE = TA + MV + 1400 + MV,
    // camera keys: time, view, blur on Before, blur on After
    CAM = [
      [0, VW, 0, 0],
      [T1, VB1, 0, 1],
      [TB, VB1, 0, 1],
      [TB + MV, VB2, 0, 1],
      [TB + MV + 1400, VB2, 0, 1],
      [T2, VA1, 1, 0],
      [TA, VA1, 1, 0],
      [TA + MV, VA2, 1, 0],
      [TA + MV + 1400, VA2, 1, 0],
      [TE, VW, 0, 0]
    ];
  const sceneAt = t => {
    let n = 0;
    while (n < CAM.length - 2 && t >= CAM[n + 1][0]) n++;
    const [a, va, ba, aa] = CAM[n], [b, vb, bb, ab] = CAM[n + 1], e = seg(t, a, b);
    M.setAttribute('viewBox', va.map((v, j) => v + (vb[j] - v) * e).join(' '));
    LB.fog(ba + (bb - ba) * e);
    LA.fog(aa + (ab - aa) * e);
    // before: 9 meetings of 10 days each, all five teams in each; the zzz drift up during a meeting
    const d = Math.min(90, (t - T1) / DAY),
      pre = d < 0,
      done = d >= 90,
      j = Math.max(0, Math.min(8, Math.floor(d / 10))),
      u = pre || done ? 0 : (d % 10) / 10,
      who = j ? TOPIC[(j - 1) % 3][1] : ALL;
    room.forEach((o, k) => {
      const on = !pre && !done && who.includes(k);
      vis(o.ring, on);
      vis(o.card, on);
      vis(o.open, on || pre || done);
      vis(o.shut, !on && !pre && !done);
      vis(o.zz, !on && !pre && !done);
      o.zz.setAttribute('transform', `translate(0,${-8*u})`);
      o.zz.style.opacity = Math.min(1, 4 * u) * (1 - u * .6);
      if (on) pop(o.card, o.c, Math.min(1, u * 4))
    });
    topic.textContent = pre || done ? '' : j ? 'topic: ' + TOPIC[(j - 1) % 3][0] : 'start of the cycle';
    topic.style.opacity = Math.min(1, u * 6);
    stB.textContent = pre ? '8 or 9 meetings' : done ? 'about 3 months \u2713' : `meeting ${j+1} of 9`;
    stB.setAttribute('fill', pre || !done ? 'var(--main)' : MARK2);
    dyB.textContent = days(Math.max(0, Math.floor(d)));
    tokB.go(Math.max(0, (t - TB) / 600), seg(t, TB + 700, TB + 2100));
    // after: find the phase of the moment q
    const q = t - T2,
      adone = t >= TA,
      ph = q < 0 ? null : PH.find(p => q < p.b) || PH[PH.length - 1];
    let day = 0;
    AM.forEach(([, , g]) => g.style.opacity = 0);
    deskG.forEach(g => g.style.opacity = 1);
    if (ph && ph.m !== undefined) {
      const k = seg(q, ph.a, ph.a + X) - (ph.m < AM.length - 1 ? seg(q, ph.b - X, ph.b) : 0);
      ph.g.style.opacity = k;
      for (const w of ph.who) deskG[w].style.opacity = 1 - k;
      day = ph.d
    } else if (ph) day = ph.d0 + Math.min(ph.n - 1, Math.floor((q - ph.a) / DAY));
    desks.forEach((o, k) => {
      let on = false,
        c = 0;
      if (ph && ph.m !== undefined && !adone && ph.who.includes(k)) on = true, c = Math.min(1, (q - ph.a) / 400);
      if (ph && ph.m === undefined) {
        const dk = (q - ph.a) / DAY - k * ph.n / 6;
        if (dk >= 0) on = true, c = Math.min(1, dk / 1.2)
      }
      vis(o.ring, on && ph.m !== undefined);
      vis(o.card, on);
      vis(o.open, true);
      vis(o.shut, false);
      vis(o.zz, false);
      if (on) pop(o.card, o.c, c)
    });
    stA.textContent = !ph ? '3 meetings' : adone ? 'about 3 weeks \u2713' : ph.m !== undefined ? `meeting ${ph.m+1} of 3` : 'each team decides';
    stA.setAttribute('fill', adone ? MARK2 : 'var(--main)');
    dyA.textContent = days(day);
    tokA.go(Math.max(0, (t - TA) / 600), seg(t, TA + 700, TA + 2100))
  };
  let raf4;
  const meet = () => {
    cancelAnimationFrame(raf4);
    const t0 = performance.now(),
      f = t => {
        const k = still.matches ? TE : Math.max(0, Math.min(TE, t - t0));
        sceneAt(k);
        if (k < TE) raf4 = requestAnimationFrame(f)
      };
    raf4 = requestAnimationFrame(f)
  };
  sceneAt(0);
  $('go').onclick = meet;
  const eye = new IntersectionObserver(e => {
    if (e.some(q => q.isIntersecting)) {
      eye.disconnect();
      setTimeout(meet, 400)
    }
  }, {
    threshold: .7
  });
  eye.observe(M)
}
