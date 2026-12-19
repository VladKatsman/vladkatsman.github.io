// AI SOC page (soc.html): the walkthrough and the pictures. Needs rough.js, site.js and walk.js.
{
  let seed = 57;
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
  const MARK = 'var(--mark)',
    MARK2 = 'var(--mark2)',
    PALE = '#fbdcd3',
    GREEN = '#0a8a56',
    GREY = '#a7a3ad',
    BAR = '#e6e3ea',
    SOFT = '#4a4650';
  // sub-agent colors: logs, host, paths; the orchestrator's body
  const COL = ['#bdf0df', '#ffd53d', '#d9c9ff'],
    OCOL = '#cfe0f5';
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
  // a robot with its feet at (x, y); s = size (1 = about 145 units tall), c = body color
  const robot = (P, g, x, y, s, c, sw = 2.4, one = false) => {
    const X = v => x + v * s,
      Y = v => y - v * s,
      P0 = P;
    P = (m, a, o = {}) => P0(m, a, {
      strokeWidth: sw,
      disableMultiStroke: one,
      ...o
    });
    P('line', [X(-13), Y(30), X(-13), Y(0)]);
    P('line', [X(13), Y(30), X(13), Y(0)]);
    P('line', [X(-23), Y(0), X(-7), Y(0)]);
    P('line', [X(7), Y(0), X(23), Y(0)]);
    P('line', [X(-30), Y(68), X(-46), Y(42)]);
    P('line', [X(30), Y(68), X(46), Y(42)]);
    P('rectangle', [X(-30), Y(80), 60 * s, 50 * s], {
      fill: c
    });
    P('line', [X(0), Y(80), X(0), Y(86)]);
    P('rectangle', [X(-28), Y(124), 56 * s, 38 * s], {
      fill: '#fff'
    });
    P('line', [X(0), Y(124), X(0), Y(136)]);
    P('circle', [X(0), Y(141), 11 * s], {
      fill: MARK,
      strokeWidth: 2
    });
    for (const e of [-11, 11]) el(g, 'circle', {
      cx: X(e),
      cy: Y(107),
      r: 4.2 * s,
      fill: INK
    });
    el(g, 'path', {
      d: `M${X(-9)},${Y(97)}Q${X(0)},${Y(90)} ${X(9)},${Y(97)}`,
      fill: 'none',
      stroke: INK,
      'stroke-width': 2.4,
      'stroke-linecap': 'round',
      'vector-effect': 'non-scaling-stroke'
    })
  };
  // the small sign on a sub-agent's chest: 0 logs (lines), 1 host (a screen), 2 paths (dots)
  const chest = (g, x, y, s, j) => {
    const X = v => x + v * s,
      Y = v => y - v * s;
    if (j === 0)[0, 1, 2].forEach(r => line(g, [X(-15), Y(67 - r * 11)], [X(r === 2 ? 6 : 15), Y(67 - r * 11)], INK, 2));
    if (j === 1) {
      el(g, 'rect', {
        x: X(-15),
        y: Y(72),
        width: 30 * s,
        height: 19 * s,
        rx: 2,
        fill: '#fff',
        stroke: INK,
        'stroke-width': 2,
        'vector-effect': 'non-scaling-stroke'
      });
      line(g, [X(0), Y(53)], [X(0), Y(46)], INK, 2)
    }
    if (j === 2) {
      const D = [
        [-15, 46],
        [0, 68],
        [15, 50]
      ];
      line(g, [X(D[0][0]), Y(D[0][1])], [X(D[1][0]), Y(D[1][1])], INK, 2);
      line(g, [X(D[1][0]), Y(D[1][1])], [X(D[2][0]), Y(D[2][1])], INK, 2);
      D.forEach(d => el(g, 'circle', {
        cx: X(d[0]),
        cy: Y(d[1]),
        r: 4 * s,
        fill: INK
      }))
    }
  };
  // the orchestrator's bow tie and baton
  const bowtie = (g, x, y, s) => el(g, 'path', {
    d: `M${x},${y}L${x-17*s},${y-9*s}V${y+9*s}ZM${x},${y}L${x+17*s},${y-9*s}V${y+9*s}Z`,
    fill: MARK2,
    stroke: INK,
    'stroke-width': 2,
    'stroke-linejoin': 'round',
    'vector-effect': 'non-scaling-stroke'
  });
  const baton = (g, h, s) => {
    line(g, h, [h[0] + 34 * s, h[1] - 44 * s], INK, 3);
    el(g, 'circle', {
      cx: h[0] + 34 * s,
      cy: h[1] - 44 * s,
      r: 4 * s,
      fill: '#fff',
      stroke: INK,
      'stroke-width': 2,
      'vector-effect': 'non-scaling-stroke'
    })
  };
  // small icons for the three sources, centered on (x, y)
  const icon = (P, g, x, y, j, s = 1) => {
    if (j === 0) {
      P('rectangle', [x - 16 * s, y - 20 * s, 32 * s, 40 * s], {
        fill: COL[0]
      });
      [-9, 0, 9].forEach(d => line(g, [x - 9 * s, y + d * s], [x + 9 * s, y + d * s], INK, 2))
    }
    if (j === 1) {
      P('rectangle', [x - 22 * s, y - 18 * s, 44 * s, 29 * s], {
        fill: COL[1]
      });
      line(g, [x, y + 11 * s], [x, y + 18 * s], INK, 2);
      line(g, [x - 11 * s, y + 19 * s], [x + 11 * s, y + 19 * s], INK, 2)
    }
    if (j === 2) {
      const D = [
        [-18, 12],
        [-4, -14],
        [16, 8]
      ];
      line(g, [x + D[0][0] * s, y + D[0][1] * s], [x + D[1][0] * s, y + D[1][1] * s], INK, 2);
      line(g, [x + D[1][0] * s, y + D[1][1] * s], [x + D[2][0] * s, y + D[2][1] * s], INK, 2);
      D.forEach(d => P('circle', [x + d[0] * s, y + d[1] * s, 13 * s], {
        fill: COL[2],
        strokeWidth: 2
      }))
    }
  };

  // ---------- The walkthrough: one alert's journey ----------
  const st = $('stage'),
    back = el(st, 'g'),
    fogA = el(st, 'rect', {
      x: -60,
      y: -60,
      width: 1320,
      height: 880,
      fill: '#fff'
    }),
    // the white layer of the Act step has a hole over the tickets and the audit log
    fogB = el(st, 'path', {
      d: 'M-60,-60H1260V820H-60ZM18,540H640V752H18Z',
      'fill-rule': 'evenodd',
      fill: '#fff'
    }),
    front = el(st, 'g'),
    FOG = .86;

  // the alert card, top left
  const alertG = el(back, 'g'),
    pa = pen(st, alertG),
    AC = [180, 148];
  pa('rectangle', [30, 40, 300, 215], {
    fill: '#fff',
    stroke: MARK,
    strokeWidth: 3.2
  });
  const bell = el(alertG, 'g');
  pen(st, bell)('path', ['M52,98Q50,64 70,62Q90,64 88,98L94,104H46Z'], {
    fill: '#ffd53d',
    strokeWidth: 2.2
  });
  el(bell, 'circle', {
    cx: 70,
    cy: 109,
    r: 5,
    fill: INK
  });
  word(alertG, 104, 98, 'Alert', 30, MARK, 'start');
  word(alertG, 312, 96, '09:05', 19, SOFT, 'end', 600);
  const arows = [
    word(alertG, 50, 146, 'PowerShell ran a', 24, INK, 'start'),
    word(alertG, 50, 175, 'hidden command', 24, INK, 'start'),
    word(alertG, 50, 213, 'Computer: PC-17', 19, INK, 'start', 600),
    word(alertG, 50, 240, 'User: Mia, finance', 19, INK, 'start', 600)
  ];

  // the three sources of facts, on the right
  const SX = 720,
    SW = 450,
    SH = 220,
    SY = [25, 270, 515],
    TT = ['Logs: what happened?', 'Host: what is on it?', 'Paths: how far?'];
  const ph = [],
    rows = [],
    marks = [];
  SY.forEach((y0, j) => {
    const g = el(back, 'g'),
      P = pen(st, g);
    P('rectangle', [SX, y0, SW, SH], {
      fill: '#fff'
    });
    icon(P, g, SX + 30, y0 + 30, j, .72);
    word(g, SX + 56, y0 + 39, TT[j], 23, INK, 'start');
    ph[j] = el(g, 'g');
    marks[j] = el(g, 'g');
    rows[j] = el(g, 'g')
  });
  // Logs: four lines around the alert; the last three are marked
  const LOG = [
    ['09:02', 'Mia signs in', 0],
    ['09:04', 'Opens invoice.docm from an email', 1],
    ['09:05', 'Word starts PowerShell', 1],
    ['09:05', 'PowerShell calls an unknown site', 1]
  ];
  // Host: what the computer itself reports; the new startup item is marked
  const HOST = [
    ['User', 'Mia, finance', 0],
    ['Programs', 'Office, browser, chat', 0],
    ['Startup', 'updater.exe, new at 09:06', 1],
    ['Admins', 'the IT team', 0]
  ];
  const lines = (j, R, vx) => {
    const y0 = SY[j];
    R.forEach((r, i) => {
      const y = y0 + 88 + 36 * i,
        g = el(rows[j], 'g');
      el(ph[j], 'rect', {
        x: SX + 24,
        y: y - 14,
        width: vx - SX - 40,
        height: 12,
        rx: 6,
        fill: BAR
      });
      el(ph[j], 'rect', {
        x: vx,
        y: y - 14,
        width: 150 + 70 * ((i * 7) % 3),
        height: 12,
        rx: 6,
        fill: BAR
      });
      word(g, SX + 24, y, r[0], 18, INK, 'start');
      word(g, vx, y, r[1], 18, INK, 'start', 600);
      if (r[2]) {
        const m = el(marks[j], 'g');
        el(m, 'rect', {
          x: SX + 12,
          y: y - 24,
          width: SW - 24,
          height: 33,
          rx: 7,
          fill: PALE
        });
        el(m, 'rect', {
          x: SX + 12,
          y: y - 24,
          width: 6,
          height: 33,
          rx: 3,
          fill: MARK
        })
      }
    })
  };
  lines(0, LOG, SX + 90);
  lines(1, HOST, SX + 130);
  // the host's screen, top right of its card
  {
    const g = el(back, 'g'),
      P = pen(st, g),
      y0 = SY[1];
    P('rectangle', [1080, y0 + 12, 72, 44], {
      fill: COL[1]
    });
    line(g, [1116, y0 + 56], [1116, y0 + 64]);
    line(g, [1102, y0 + 65], [1130, y0 + 65]);
    word(g, 1116, y0 + 41, 'PC-17', 16, INK)
  }
  // Paths: a graph of users, groups and computers; the path from Mia to the admins is drawn in coral
  const NODE = [
      [765, 665, 'Mia', 'user', 1],
      [855, 610, 'Finance', 'group', -1],
      [950, 675, 'FS-01', 'server', 1],
      [1040, 610, 'Tom, IT', 'user', -1],
      [1120, 665, 'Admins', 'crown', 1]
    ],
    OTHER = [
      [895, 718],
      [948, 588],
      [1112, 596]
    ],
    OEDGE = [
      [0, 'a'],
      [2, 'a'],
      [1, 'b'],
      [3, 'b'],
      [3, 'c'],
      [4, 'c']
    ];
  const pathSegs = [];
  {
    const g = ph[2],
      P = pen(st, g),
      O = {
        a: OTHER[0],
        b: OTHER[1],
        c: OTHER[2]
      };
    OEDGE.forEach(e => line(g, NODE[e[0]], O[e[1]], GREY, 2));
    for (let k = 0; k < 4; k++) line(g, NODE[k], NODE[k + 1], GREY, 2);
    for (let k = 0; k < 4; k++) {
      const s = pen(st, marks[2])('line', [...NODE[k].slice(0, 2), ...NODE[k + 1].slice(0, 2)], {
        stroke: MARK,
        strokeWidth: 5,
        roughness: .8
      });
      const ps = [...s.querySelectorAll('path')];
      ps.forEach(p => {
        p.setAttribute('pathLength', 1);
        p.setAttribute('stroke-dasharray', '1 2');
        p.setAttribute('stroke-linecap', 'round')
      });
      pathSegs.push(ps)
    }
    // nodes sit above both the grey lines and the coral path
    const nodes = el(st, 'g');
    OTHER.forEach(o => P('circle', [o[0], o[1], 20], {
      fill: BAR,
      stroke: GREY,
      strokeWidth: 2
    }));
    NODE.forEach(n => {
      const [x, y, , t] = n,
        q = el(nodes, 'g'),
        Q = pen(st, q);
      Q('circle', [x, y, 40], {
        fill: t === 'crown' ? '#ffd53d' : '#fff'
      });
      // a person: head and shoulders; a group: two people; a server: a screen
      const bust = (cx, cy, r, c) => {
        el(q, 'circle', {
          cx,
          cy: cy - 1.2 * r,
          r,
          fill: c
        });
        el(q, 'path', {
          d: `M${cx-1.9*r},${cy+2.6*r}C${cx-1.9*r},${cy+.7*r} ${cx+1.9*r},${cy+.7*r} ${cx+1.9*r},${cy+2.6*r}Z`,
          fill: c
        })
      };
      if (t === 'user') bust(x, y - 1, 5.2, INK);
      if (t === 'group') {
        bust(x + 6, y - 4, 4.4, GREY);
        bust(x - 4, y, 4.8, INK)
      }
      if (t === 'server') {
        el(q, 'rect', {
          x: x - 11,
          y: y - 10,
          width: 22,
          height: 15,
          rx: 2,
          fill: 'none',
          stroke: INK,
          'stroke-width': 2,
          'vector-effect': 'non-scaling-stroke'
        });
        line(q, [x, y + 5], [x, y + 9], INK, 2);
        line(q, [x - 6, y + 10], [x + 6, y + 10], INK, 2)
      }
      if (t === 'crown') el(q, 'path', {
        d: `M${x-11},${y+7}L${x-12},${y-7}L${x-5},${y}L${x},${y-10}L${x+5},${y}L${x+12},${y-7}L${x+11},${y+7}Z`,
        fill: INK
      })
    });
    marks[2].after(nodes);
    // the names come with the zoom; the 4 steps label comes last
    NODE.forEach(n => word(rows[2], n[0], n[1] + (n[4] > 0 ? 44 : -28), n[2], 17, INK, 'middle', 700));
  }
  const stepsPill = el(rows[2], 'g');
  pill(stepsPill, 1100, 556, '4 steps', 20, MARK);

  // the way out, bottom left: closed alerts, tickets and the audit log
  const out = el(back, 'g'),
    po = pen(st, out);
  word(out, 115, 566, 'Closed', 22);
  po('polygon', [
    [
      [38, 600],
      [192, 600],
      [180, 736],
      [50, 736]
    ]
  ], {
    fill: '#f1eff4'
  });
  [0, 1, 2].forEach(r => {
    const y = 618 + 34 * r;
    po('rectangle', [60, y, 110, 24], {
      fill: '#fff',
      stroke: GREY,
      strokeWidth: 2
    });
    el(out, 'path', {
      d: `M68,${y+12}l5,6l10,-12`,
      fill: 'none',
      stroke: GREEN,
      'stroke-width': 3,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'vector-effect': 'non-scaling-stroke'
    });
    el(out, 'rect', {
      x: 92,
      y: y + 8,
      width: 64 - 14 * r,
      height: 8,
      rx: 4,
      fill: BAR
    })
  });
  word(out, 310, 566, 'Tickets', 22);
  po('rectangle', [215, 580, 190, 158], {
    fill: '#fff'
  });
  word(out, 310, 731, 'for an analyst', 15, SOFT, 'middle', 600);
  word(out, 525, 566, 'Audit log', 22);
  po('rectangle', [420, 580, 210, 158], {
    fill: '#fffbe8'
  });
  for (let y = 596; y < 730; y += 22) el(out, 'circle', {
    cx: 420,
    cy: y,
    r: 5,
    fill: '#fff',
    stroke: INK,
    'stroke-width': 2,
    'vector-effect': 'non-scaling-stroke'
  });
  [
    [604, 150],
    [628, 118]
  ].forEach(b => el(out, 'rect', {
    x: 438,
    y: b[0],
    width: b[1],
    height: 9,
    rx: 4,
    fill: BAR
  }));
  const AUD = ['09:07  PC-17', 'true positive, high', 'reason and evidence'],
    audit = AUD.map((t, i) => {
      const c = el(st, 'clipPath', {
          id: 'socaud' + i
        }),
        r = el(c, 'rect', {
          x: 432,
          y: 640 + 27 * i,
          width: 0,
          height: 30
        }),
        g = el(out, 'g', {
          'clip-path': `url(#socaud${i})`
        });
      word(g, 438, 662 + 27 * i, t, 17, i === 1 ? MARK : INK, 'start', i ? 600 : 800);
      return r
    });

  // the arrow from the alert to the orchestrator
  const arrow = el(back, 'g'),
    arr = el(arrow, 'path', {
      d: 'M336,150Q400,140 448,168',
      fill: 'none',
      stroke: INK,
      'stroke-width': 2.6,
      'stroke-linecap': 'round',
      pathLength: 1,
      'stroke-dasharray': '1 2',
      'vector-effect': 'non-scaling-stroke'
    }),
    head = el(arrow, 'path', {
      d: 'M441.6,156.8L448,168L435,168',
      fill: 'none',
      stroke: INK,
      'stroke-width': 2.6,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'vector-effect': 'non-scaling-stroke'
    });

  // the orchestrator (front layer, so it stays sharp over the white layer)
  const OS = 1.5,
    OF = [500, 330],
    orch = el(front, 'g'),
    hand = [OF[0] + 46 * OS, OF[1] - 42 * OS];
  robot(pen(st, orch), orch, OF[0], OF[1], OS, OCOL);
  bowtie(orch, OF[0], OF[1] - 83 * OS, OS);
  const bat = el(orch, 'g');
  baton(bat, hand, OS);
  pill(orch, OF[0], 372, 'Orchestrator', 19, MARK2);
  // the three sub-agents, drawn around (0, 0) and moved with a transform
  const SS = .62,
    NAMES = ['Logs', 'Host', 'Paths'],
    HOME = [
      [390, 478],
      [500, 478],
      [610, 478]
    ],
    AT = [
      [670, 200],
      [670, 445],
      [670, 690]
    ];
  const subs = NAMES.map((n, j) => {
    const g = el(front, 'g');
    robot(pen(st, g), g, 0, 0, SS, COL[j], 2.2, true);
    chest(g, 0, 0, SS, j);
    pill(g, 0, 27, n, 16, MARK2);
    return g
  });

  // the verdict card (front layer); in the Act step it shrinks into a ticket
  const card = el(front, 'g'),
    cardIn = el(card, 'g'),
    pc = pen(st, cardIn),
    CC = [835, 200];
  pc('rectangle', [640, 60, 390, 280], {
    fill: '#fff'
  });
  word(cardIn, 662, 103, 'Verdict', 25, INK, 'start');
  const stampO = el(cardIn, 'g'),
    stamp = el(stampO, 'g', {
      transform: 'rotate(-3 793 148)'
    });
  pen(st, stamp)('rectangle', [662, 122, 262, 50], {
    stroke: MARK,
    strokeWidth: 3.4
  });
  word(stamp, 793, 157, 'TRUE POSITIVE', 26, MARK);
  const sev = el(cardIn, 'g');
  pill(sev, 976, 157, 'high', 20, MARK);
  word(cardIn, 662, 212, 'Why:', 21, INK, 'start');
  const WHY = ['email file started PowerShell', 'new startup item after it', '4 steps to the admin group'],
    whys = WHY.map((t, j) => {
      const g = el(cardIn, 'g'),
        y = 248 + 32 * j;
      el(g, 'circle', {
        cx: 673,
        cy: y - 6,
        r: 8,
        fill: COL[j],
        stroke: INK,
        'stroke-width': 2,
        'vector-effect': 'non-scaling-stroke'
      });
      word(g, 690, y, t, 18, INK, 'start', 600);
      g.end = [673, y - 6];
      return g
    });
  const newPill = el(front, 'g');
  pill(newPill, 386, 598, 'new', 16, MARK);
  // where the card lands: the ticket board
  const SC = 170 / 390,
    SLOT = [225, 590];

  // camera views [x, y, width, height]; every view has the stage's shape
  const full = [0, 0, 1200, 760],
    AV = [24, 0, 606, 383.8],
    SV = [
      [600, 0, 585, 370.5],
      [600, 195, 585, 370.5],
      [600, 389.5, 585, 370.5]
    ],
    DV = [320, 50, 740, 468.7],
    XV = [10, 381, 630, 399];
  const S = [
    ['Alert', 'An alert comes in', 'A detection rule fires: on the laptop PC-17, PowerShell ran a hidden command. Many alerts like this are harmless, but someone has to check each one.', AV],
    ['Plan', 'The orchestrator sends its team', 'The orchestrator is an AI agent. It reads the alert and sends three sub-agents, one for each source of facts, each with its own question.', full],
    ['Logs', 'What happened around it?', 'The logs sub-agent searches the logs of PC-17 around the alert. Mia opened a file from an email, Word started PowerShell, and PowerShell called an unknown site.', SV[0]],
    ['Host', 'What is on this computer?', 'The host sub-agent asks the computer itself: who uses it, which programs it has, and what starts with it. A new startup item appeared one minute after the alert.', SV[1]],
    ['Paths', 'How far could an attacker get?', 'The paths sub-agent looks at a graph of users, groups and computers. From Mia\u2019s account, 4 steps lead to the admin group, which controls every computer.', SV[2]],
    ['Decide', 'Collect and decide', 'The orchestrator collects the three findings and gives a verdict: true positive, high severity, and the reason in plain words.', DV],
    ['Act', 'Open a ticket, or close it', 'A true positive becomes a ticket for an analyst. A false positive is closed. Every decision goes into the audit log with its reason, so a person can check the AI later.', XV]
  ];
  S.more = [0, 1200, 600, 600, 1000, 1500, 1000];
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
    pop = (g, c, k) => {
      const s = .6 + .4 * k + .12 * Math.sin(Math.PI * k);
      g.style.opacity = Math.min(1, k * 2);
      g.setAttribute('transform', `translate(${c[0]},${c[1]}) scale(${s}) translate(${-c[0]},${-c[1]})`)
    },
    at = (k, a, d) => Math.min(1, Math.max(0, (k - a) / d));
  // a sub-agent walks from a to b with a little bounce
  const place = (j, a, b = a, k = 1) => {
    const e = ease(k),
      hop = k > 0 && k < 1 ? 8 * Math.abs(Math.sin(k * Math.PI * 5)) : 0;
    subs[j].setAttribute('transform', `translate(${a[0]+(b[0]-a[0])*e},${a[1]+(b[1]-a[1])*e-hop})`)
  };
  const alertAt = k => {
    pop(alertG, AC, seg(k, 0, .2));
    const b = at(k, .18, .4);
    bell.setAttribute('transform', `rotate(${16*Math.sin(b*Math.PI*6)*(1-b)} 70 62)`);
    arows.forEach((r, j) => r.style.opacity = seg(k, .4 + .15 * j, .55 + .15 * j))
  };
  const planAt = k => {
    arr.style.strokeDashoffset = 1 - seg(k, 0, .16);
    head.style.opacity = seg(k, .15, .19);
    const b = at(k, .14, .7);
    bat.setAttribute('transform', `rotate(${-22*Math.sin(b*Math.PI*4)} ${hand[0]} ${hand[1]})`);
    subs.forEach((_, j) => place(j, HOME[j], AT[j], at(k, .2 + .15 * j, .5)))
  };
  // a sub-agent reads its source: grey bars turn into lines, then the marks appear
  const readAt = (j, k) => {
    ph[j].style.opacity = 1 - seg(k, .26, .36);
    [...rows[j].children].forEach((r, n) => r.style.opacity = seg(k, .3 + .09 * n, .38 + .09 * n));
    // the marks share the time from 0.72 to the end of the step
    const M = [...marks[j].children];
    M.forEach((m, n) => m.style.opacity = seg(k, .72 + .28 * n / M.length, .72 + .28 * (n + 1) / M.length))
  };
  const pathAt = k => {
    [...rows[2].children].forEach(r => r.style.opacity = seg(k, .26, .38));
    pathSegs.forEach((s, n) => s.forEach(p => p.style.strokeDashoffset = 1 - seg(k, .4 + .1 * n, .5 + .1 * n)));
    pop(stepsPill, [1100, 548], seg(k, .9, 1))
  };
  // the findings fly from the sub-agents into the card, the sub-agents walk back, then the verdict
  const decideAt = k => {
    fogA.style.opacity = FOG * seg(k, 0, .15);
    pop(cardIn, CC, seg(k, .1, .22));
    whys.forEach((g, j) => {
      const e = seg(k, .26 + .1 * j, .44 + .1 * j),
        s = [AT[j][0], AT[j][1] - 100],
        q = .35 + .65 * e,
        x = g.end[0] + (s[0] - g.end[0]) * (1 - e),
        y = g.end[1] + (s[1] - g.end[1]) * (1 - e);
      g.style.opacity = Math.min(1, e * 4);
      g.setAttribute('transform', `translate(${x},${y}) scale(${q}) translate(${-g.end[0]},${-g.end[1]})`)
    });
    subs.forEach((_, j) => place(j, AT[j], HOME[j], at(k, .5 + .04 * j, .26)));
    pop(stampO, [793, 147], seg(k, .82, .92));
    pop(sev, [976, 150], seg(k, .92, 1))
  };
  const slot = e => {
    const s = 1 + (SC - 1) * e,
      x = 640 + (SLOT[0] - 640) * e,
      y = 60 + (SLOT[1] - 60) * e;
    card.setAttribute('transform', `translate(${x-640*s},${y-60*s}) scale(${s})`)
  };
  const actAt = (k, fromDecide) => {
    fogA.style.opacity = fromDecide ? FOG * (1 - seg(k, 0, .3)) : 0;
    slot(seg(k, .04, .38));
    pop(newPill, [386, 592], seg(k, .4, .48));
    audit.forEach((r, j) => r.setAttribute('width', 200 * seg(k, .52 + .16 * j, .68 + .16 * j)))
  };
  $('steps').innerHTML = S.map((s, n) => `<button id="s${n}">${s[0]}</button>`).join('');
  const text = n => {
    const s = S[n];
    $('say').innerHTML = `<h3>${s[1]}</h3><p>${s[2]}</p>`;
    S.forEach((_, k) => $('s' + k).setAttribute('aria-pressed', k === n));
    $('count').textContent = `Step ${n+1} of ${S.length}`
  };
  // steps: 0 Alert, 1 Plan, 2 Logs, 3 Host, 4 Paths, 5 Decide, 6 Act
  const show = (n, move = true) => {
    const was = i;
    i = n;
    text(n);
    cancelAnimationFrame(raf2);
    const a = gap(S, n),
      run = fn => move ? play(a, fn) : fn(1);
    // the resting state of step n; the animation of step n runs on top of it
    alertAt(1);
    arr.style.strokeDashoffset = n >= 1 ? 0 : 1;
    head.style.opacity = n >= 1 ? 1 : 0;
    bat.removeAttribute('transform');
    subs.forEach((_, j) => place(j, n >= 1 && n <= 4 ? AT[j] : HOME[j]));
    [0, 1, 2].forEach(j => {
      const r = n >= 2 + j;
      if (j < 2) ph[j].style.opacity = r ? 0 : 1;
      [...rows[j].children].forEach(c => c.style.opacity = r ? 1 : 0);
      [...marks[j].children].forEach(c => c.style.opacity = n > 2 + j ? 1 : 0)
    });
    pathSegs.forEach(s => s.forEach(p => p.style.strokeDashoffset = n > 4 ? 0 : 1));
    pop(stepsPill, [1100, 548], n > 4 ? 1 : 0);
    fogA.style.opacity = n === 5 ? FOG : 0;
    fogB.style.opacity = n === 6 ? FOG : 0;
    vis(card, n >= 5);
    pop(cardIn, CC, 1);
    pop(stampO, [793, 147], 1);
    pop(sev, [976, 150], 1);
    whys.forEach(g => {
      g.style.opacity = 1;
      g.removeAttribute('transform')
    });
    slot(n === 6 ? 1 : 0);
    vis(newPill, n === 6);
    audit.forEach(r => r.setAttribute('width', n === 6 ? 200 : 0));
    if (n === 0) run(alertAt);
    if (n === 1) run(planAt);
    if (n === 2 || n === 3) {
      [...marks[n - 2].children].forEach(c => c.style.opacity = 0);
      run(k => readAt(n - 2, k))
    }
    if (n === 4) {
      [...marks[2].children].forEach(c => c.style.opacity = 1);
      run(pathAt)
    }
    if (n === 5) run(decideAt);
    if (n === 6) run(k => actAt(k, was === 5 && move));
    const to = S[n][3];
    if (!move) {
      cancelAnimationFrame(raf);
      cur = [...to];
      return put()
    }
    fly(to, 0, n >= 2 ? Math.min(1200, .3 * a) : 900)
  };
  S.forEach((_, k) => $('s' + k).onclick = () => show(k));
  show(0, false);
  walk({
    S,
    text,
    show,
    step: () => i
  });

  // ---------- Same alert, two answers ----------
  const answer = (id, d) => {
    const svg = $(id),
      g = el(svg, 'g'),
      P = pen(svg, g, {
        n: d.seed
      });
    pill(g, 300, 62, 'PowerShell ran a hidden command', 22, MARK);
    word(g, 300, 106, d.where, 21, SOFT, 'middle', 600);
    d.rows.forEach((t, j) => {
      const y = 166 + 58 * j;
      icon(P, g, 58, y - 8, j, .8);
      word(g, 98, y, t, 21, INK, 'start', 600);
      if (d.ok) el(g, 'path', {
        d: `M548,${y-8}l7,8l14,-17`,
        fill: 'none',
        stroke: GREEN,
        'stroke-width': 4,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'vector-effect': 'non-scaling-stroke'
      });
      else {
        el(g, 'circle', {
          cx: 558,
          cy: y - 8,
          r: 13,
          fill: MARK
        });
        word(g, 558, y, '!', 21, '#fff')
      }
    });
    const c = d.ok ? GREEN : MARK,
      s = el(g, 'g', {
        transform: 'rotate(-4 300 360)'
      });
    pen(svg, s, {
      n: d.seed + 40
    })('rectangle', [125, 322, 350, 80], {
      stroke: c,
      strokeWidth: 3.4
    });
    word(s, 300, 356, d.stamp, 28, c);
    word(s, 300, 386, d.then, 20, c, 'middle', 700)
  };
  answer('fp', {
    seed: 300,
    ok: 1,
    where: 'on BK-02, a backup server',
    rows: ['A nightly backup task started it', 'A known IT script, nothing new', 'No new path to the admins'],
    stamp: 'FALSE POSITIVE',
    then: 'closed, with the reason'
  });
  answer('tp', {
    seed: 400,
    ok: 0,
    where: 'on PC-17, a finance laptop',
    rows: ['A file from an email started it', 'A new startup item after it', '4 steps to the admin group'],
    stamp: 'TRUE POSITIVE',
    then: 'ticket for an analyst, high'
  });

  // ---------- My part: the data side and the triage harness ----------
  {
    const svg = $('data'),
      g = el(svg, 'g'),
      P = pen(svg, g, {
        n: 500
      });
    // a laptop, a server and a firewall send their facts to three places
    P('rectangle', [52, 44, 96, 58], {
      fill: '#fff'
    });
    P('polygon', [
      [
        [38, 104],
        [162, 104],
        [172, 118],
        [28, 118]
      ]
    ], {
      fill: '#e6e3ea'
    });
    P('rectangle', [70, 138, 60, 92], {
      fill: '#e6e3ea'
    });
    [156, 176, 196].forEach(y => line(g, [80, y], [120, y], INK, 2));
    [86, 100].forEach(x => el(g, 'circle', {
      cx: x,
      cy: 216,
      r: 3.5,
      fill: x < 90 ? GREEN : INK
    }));
    P('rectangle', [36, 252, 128, 60], {
      fill: '#f4c7b8'
    });
    [272, 292].forEach(y => line(g, [36, y], [164, y], INK, 2));
    [
      [68, 252, 272],
      [116, 252, 272],
      [92, 272, 292],
      [140, 272, 292],
      [68, 292, 312],
      [116, 292, 312]
    ].forEach(b => line(g, [b[0], b[1]], [b[0], b[2]], INK, 2));
    const BOX = [
      ['Logs', 70],
      ['Computer facts', 170],
      ['Graph of users', 270]
    ];
    BOX.forEach((b, j) => {
      P('rectangle', [300, b[1] - 38, 272, 76], {
        fill: '#fff'
      });
      icon(P, g, 336, b[1], j, .8);
      word(g, 370, b[1] + 8, b[0], 23, INK, 'start')
    });
    [
      [80, 70],
      [190, 170],
      [290, 270]
    ].forEach(r => {
      line(g, [190, r[0]], [284, r[1]], INK, 2.4);
      el(g, 'path', {
        d: `M274,${r[1]-8}L286,${r[1]}L274,${r[1]+8}`,
        fill: 'none',
        stroke: INK,
        'stroke-width': 2.4,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'vector-effect': 'non-scaling-stroke'
      })
    });
    [
      [80, 170],
      [190, 70],
      [190, 270]
    ].forEach(r => line(g, [190, r[0]], [284, r[1]], GREY, 2))
  } {
    const svg = $('mine'),
      g = el(svg, 'g'),
      P = pen(svg, g, {
        n: 600
      });
    robot(P, g, 120, 292, 1.12, OCOL);
    bowtie(g, 120, 292 - 83 * 1.12, 1.12);
    baton(g, [120 + 46 * 1.12, 292 - 42 * 1.12], 1.12);
    pill(g, 120, 326, 'Orchestrator', 17, MARK2);
    [260, 340, 420].forEach((x, j) => {
      const q = el(g, 'g');
      robot(P, q, x, 290, .56, COL[j], 2.2, true);
      chest(q, x, 290, .56, j);
      pill(q, x, 316, NAMES[j], 15, MARK2)
    });
    P('rectangle', [262, 26, 310, 148], {
      fill: '#fff'
    });
    word(g, 282, 62, 'Verdict', 21, INK, 'start');
    const s = el(g, 'g', {
      transform: 'rotate(-3 420 86)'
    });
    pen(svg, s, {
      n: 650
    })('rectangle', [282, 74, 220, 40], {
      stroke: MARK,
      strokeWidth: 3
    });
    word(s, 392, 102, 'TRUE POSITIVE', 21, MARK);
    [0, 1, 2].forEach(j => {
      const y = 134 + 15 * j;
      el(g, 'circle', {
        cx: 290,
        cy: y,
        r: 5,
        fill: COL[j],
        stroke: INK,
        'stroke-width': 1.6,
        'vector-effect': 'non-scaling-stroke'
      });
      el(g, 'rect', {
        x: 302,
        y: y - 4,
        width: 190 - 40 * j,
        height: 8,
        rx: 4,
        fill: BAR
      })
    });
    // a ticket and the audit log
    P('rectangle', [480, 196, 92, 54], {
      fill: '#fbdcd3'
    });
    word(g, 526, 230, 'ticket', 18, MARK);
    P('rectangle', [480, 262, 92, 64], {
      fill: '#fffbe8'
    });
    [280, 296, 312].forEach((y, j) => el(g, 'rect', {
      x: 492,
      y: y - 4,
      width: 66 - 14 * j,
      height: 7,
      rx: 3,
      fill: BAR
    }))
  }
}
