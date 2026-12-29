// Shared behaviour for Spring Boot "board" pages: theme toggle, arrowhead marker and a small SVG diagram kit.
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const mk = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };

  const root = document.documentElement, themeBtn = document.getElementById('theme');
  function setTheme(t) {
    root.setAttribute('data-theme', t);
    try { localStorage.setItem('theme-pref', t); } catch {}
    const meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.content = t === 'dark' ? '#121212' : '#fbfbf8';
    if (themeBtn) { themeBtn.textContent = 'Theme: ' + (t === 'dark' ? 'Dark' : 'Light'); themeBtn.setAttribute('aria-pressed', String(t === 'dark')); }
  }
  let saved = null; try { saved = localStorage.getItem('theme-pref'); } catch {}
  setTheme(saved || 'dark');
  if (themeBtn) themeBtn.addEventListener('click', () => setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'));

  const defs = mk('svg', { width: 0, height: 0, 'aria-hidden': 'true', style: 'position:absolute;color:var(--ink)' });
  const marker = mk('marker', { id: 'arrowhead', viewBox: '0 0 12 12', refX: 10, refY: 6, markerWidth: 11, markerHeight: 11, orient: 'auto-start-reverse', markerUnits: 'userSpaceOnUse' }, mk('defs', {}, defs));
  mk('path', { d: 'M1 1L11 6L1 11', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, marker);
  document.body.prepend(defs);

  // Nodes are centred at (x, y); arrows clip to node borders. shape: 'rect' | 'ellipse' | 'none'.
  function diagram(id, w, h, build) {
    const svg = document.getElementById(id); svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    const nodes = {};
    const label = (x, y, text, fs = 16, cls = '', anchor = 'middle') => {
      const lines = String(text).split('\n'), lh = fs * 1.25;
      const t = mk('text', { x, 'font-size': fs, 'text-anchor': anchor, class: cls }, svg);
      lines.forEach((ln, i) => { const s = mk('tspan', { x, y: y - (lines.length - 1) * lh / 2 + i * lh + fs * .35 }, t); s.textContent = ln; });
      return t;
    };
    const node = (key, o) => {
      const { x, y, w: nw, h: nh, text, shape = 'rect', cls = '', fs = 16 } = o;
      if (shape === 'ellipse') mk('ellipse', { cx: x, cy: y, rx: nw / 2, ry: nh / 2, class: 'shape ' + cls }, svg);
      else if (shape === 'rect') mk('rect', { x: x - nw / 2, y: y - nh / 2, width: nw, height: nh, rx: o.rx ?? 10, class: 'shape ' + cls }, svg);
      if (text) label(x, y, text, fs, o.textCls || '');
      nodes[key] = { x, y, hw: nw / 2, hh: nh / 2, shape };
      return nodes[key];
    };
    const edge = (n, dx, dy, gap = 5) => {
      const len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len;
      const t = n.shape === 'ellipse' ? 1 / Math.hypot(ux / n.hw, uy / n.hh) : Math.min(ux ? n.hw / Math.abs(ux) : Infinity, uy ? n.hh / Math.abs(uy) : Infinity);
      return { x: n.x + ux * (t + gap), y: n.y + uy * (t + gap) };
    };
    const arrow = (a, b, bend = 0) => {
      const A = typeof a === 'string' ? nodes[a] : { ...a, hw: 0, hh: 0 }, B = typeof b === 'string' ? nodes[b] : { ...b, hw: 0, hh: 0 };
      const p = A.hw ? edge(A, B.x - A.x, B.y - A.y) : A, q = B.hw ? edge(B, A.x - B.x, A.y - B.y, 6) : B;
      const mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2, len = Math.hypot(q.x - p.x, q.y - p.y) || 1;
      const cx = mx - (q.y - p.y) / len * bend, cy = my + (q.x - p.x) / len * bend;
      mk('path', { d: `M${p.x.toFixed(1)} ${p.y.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${q.x.toFixed(1)} ${q.y.toFixed(1)}`, class: 'link' }, svg);
    };
    build({ node, arrow, label, svg });
  }

  window.Board = { diagram, mk, setTheme };
})();
