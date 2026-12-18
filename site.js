// Shared by all pages: small helpers for the SVG drawings.
// Each page keeps its own pen and random seed (in its own .js file), so its hand-drawn lines stay the same.
const NS = 'http://www.w3.org/2000/svg';
const INK = 'var(--ink)';
const $ = i => document.getElementById(i);
const el = (p, t, a = {}) => {
  const e = document.createElementNS(NS, t);
  for (const k in a) e.setAttribute(k, a[k]);
  p.append(e);
  return e
};
