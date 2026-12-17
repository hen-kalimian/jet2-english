// שרטוטי גופים, פריסות ומצולעים (גיאומטריה בלבד). כל חלק מסומן ב-data-k כדי שאפשר יהיה ללחוץ עליו:
// v קודקוד, apex ראש/קודקוד עליון, pv קודקוד של מצולע, bedge מקצוע של בסיס, vedge מקצוע צדדי במנסרה,
// ledge מקצוע שעולה לראש, base בסיס, side פאה צדדית, mantle מעטפת, tsela צלע, flat מצולע שטוח
const G = (() => {
  const STK = '#8A5A44', PINK = '#FDE1EA', MINT = '#D6F1E5', SKY = '#D9EEFA', BUT = '#FCF1C9', TOP = '#FEEFF3';
  const r1 = (n) => Math.round(n * 10) / 10;
  const P = (a) => a.map(p => r1(p[0]) + ',' + r1(p[1])).join(' ');
  const PI = Math.PI;
  const ADJ = { 3: 'משולשת', 4: 'מרובעת', 5: 'מחומשת', 6: 'משושה', 7: 'משובעת', 8: 'מתומנת', 9: 'מתושעת', 10: 'מעושרת' };
  const SHAPE = { 3: 'משולש', 4: 'מרובע', 5: 'מחומש', 6: 'משושה', 7: 'משובע', 8: 'מתומן', 9: 'מתושע', 10: 'מעושר' };
  const ring = (n, off) => [...Array(n)].map((_, i) => 2 * PI * i / n + off);
  // סיבוב שבו אף צלע של הבסיס לא נראית כקו אנכי, כדי שהמקצועות לא ייפלו זה על זה
  const OFF = {};
  const turn = (n) => {
    if (OFF[n] != null) return OFF[n]; let best = 0, bv = -1;
    for (let e = 0; e < 2 * PI / n; e += .005) {
      const th = [...Array(n)].map((_, i) => PI / 2 + PI / n + e + 2 * PI * i / n), xs = th.map(Math.cos);
      const m1 = Math.min(...th.map(t => Math.abs(Math.sin(t + PI / n))));
      let m2 = 9; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) m2 = Math.min(m2, Math.abs(xs[i] - xs[j]));
      const v = Math.min(m1, m2 * 1.2); if (v > bv) { bv = v; best = e; }
    }
    return OFF[n] = PI / 2 + PI / n + best;
  };

  function prism(n, o) {
    const R = o.R || 95, k = .32, cx = 150, ty = o.ty || 64, by = o.by || 180, off = turn(n);
    const th = ring(n, off), T = th.map(t => [cx + R * Math.cos(t), ty + R * k * Math.sin(t)]), B = th.map(t => [cx + R * Math.cos(t), by + R * k * Math.sin(t)]);
    const fr = th.map(t => Math.sin(t + PI / n) > 1e-6), M = { w: 300, h: 240, faces: [], edges: [], verts: [] };
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; if (fr[i]) M.faces.push({ p: [T[i], T[j], B[j], B[i]], k: 'side', fill: PINK }); }
    M.faces.push({ p: T, k: 'base', fill: o.b ? MINT : TOP });
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, hid = !fr[i] && !fr[(i - 1 + n) % n];
      M.edges.push({ a: B[i], b: B[j], k: 'bedge', h: !fr[i] }, { a: T[i], b: T[j], k: 'bedge' }, { a: T[i], b: B[i], k: 'vedge', h: hid });
      M.verts.push({ p: T[i], k: 'v' }, { p: B[i], k: 'v', h: hid });
    }
    if (n > 10) { M.edges.forEach(e => e.k = ''); M.verts = []; }
    return M;
  }
  function pyramid(n, o) {
    const R = 100, k = .32, cx = 150, by = 192, A = [150, 26], off = turn(n);
    const th = ring(n, off), B = th.map(t => [cx + R * Math.cos(t), by + R * k * Math.sin(t)]);
    // פאה גלויה לפי כיוון המשולש על המסך, בהשוואה לפאה שבטוח נמצאת מקדימה
    const area = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
    const ar = th.map((_, i) => area(B[i], B[(i + 1) % n], A)), mid = th.map(t => Math.sin(t + PI / n)), ref = ar[mid.indexOf(Math.max(...mid))];
    const fr = ar.map(x => x * ref > 0), M = { w: 300, h: 240, faces: [], edges: [], verts: [] };
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; if (!fr[i]) M.faces.push({ p: [B[i], B[j], A], k: '', fill: '#FEF4F7' }); }
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; if (fr[i]) M.faces.push({ p: [B[i], B[j], A], k: 'side', fill: PINK }); }
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, hid = !fr[i] && !fr[(i - 1 + n) % n];
      M.edges.push({ a: B[i], b: B[j], k: 'bedge', h: !fr[i] }, { a: B[i], b: A, k: 'ledge', h: hid });
      M.verts.push({ p: B[i], k: 'v', h: hid });
    }
    M.verts.push({ p: A, k: 'apex' });
    return M;
  }
  function tent() {
    const A = [36, 208], B = [196, 208], C = [116, 118], d = [70, -42], s = (p) => [p[0] + d[0], p[1] + d[1]];
    const A2 = s(A), B2 = s(B), C2 = s(C), M = { w: 300, h: 240, faces: [], edges: [], verts: [] };
    M.faces.push({ p: [B, C, C2, B2], k: 'side', fill: PINK }, { p: [A, B, C], k: 'base', fill: MINT });
    M.edges.push({ a: A, b: A2, k: 'vedge', h: 1 }, { a: A2, b: B2, k: 'bedge', h: 1 }, { a: A2, b: C2, k: 'bedge', h: 1 },
      { a: A, b: B, k: 'bedge' }, { a: B, b: C, k: 'bedge' }, { a: C, b: A, k: 'bedge' }, { a: C, b: C2, k: 'vedge' }, { a: B, b: B2, k: 'vedge' }, { a: B2, b: C2, k: 'bedge' });
    M.verts.push({ p: A, k: 'v' }, { p: B, k: 'v' }, { p: C, k: 'v' }, { p: B2, k: 'v' }, { p: C2, k: 'v' }, { p: A2, k: 'v', h: 1 });
    return M;
  }
  function poly(n) {
    const R = 95, th = ring(n, -PI / 2 + (n % 2 ? 0 : PI / n)), V = th.map(t => [150 + R * Math.cos(t), 122 + R * Math.sin(t)]);
    const M = { w: 300, h: 240, faces: [{ p: V, k: 'flat', fill: PINK }], edges: [], verts: [] };
    V.forEach((p, i) => { M.edges.push({ a: p, b: V[(i + 1) % n], k: 'tsela' }); M.verts.push({ p, k: 'pv' }); });
    return M;
  }
  // גופים עגולים: path במקום מצולע
  function cyl() {
    const cx = 150, R = 92, ry = 26, ty = 52, by = 186, M = { w: 300, h: 240, faces: [], edges: [], verts: [], lines: [] };
    M.faces.push({ d: `M${cx - R},${ty}L${cx - R},${by}A${R},${ry} 0 0 0 ${cx + R},${by}L${cx + R},${ty}Z`, k: 'mantle', fill: PINK });
    M.faces.push({ d: `M${cx - R},${ty}A${R},${ry} 0 1 0 ${cx + R},${ty}A${R},${ry} 0 1 0 ${cx - R},${ty}Z`, k: 'base', fill: MINT });
    M.lines.push({ d: `M${cx - R},${by}A${R},${ry} 0 0 1 ${cx + R},${by}`, h: 1 }, { d: `M${cx - R},${by}A${R},${ry} 0 0 0 ${cx + R},${by}` },
      { d: `M${cx - R},${ty}L${cx - R},${by}M${cx + R},${ty}L${cx + R},${by}` }, { d: `M${cx - R},${ty}A${R},${ry} 0 1 0 ${cx + R},${ty}A${R},${ry} 0 1 0 ${cx - R},${ty}` });
    return M;
  }
  function cone() {
    const cx = 150, R = 95, ry = 26, by = 190, A = [150, 24], M = { w: 300, h: 240, faces: [], edges: [], verts: [], lines: [] };
    M.faces.push({ d: `M${A[0]},${A[1]}L${cx - R},${by}A${R},${ry} 0 0 0 ${cx + R},${by}Z`, k: 'mantle', fill: PINK });
    M.lines.push({ d: `M${cx - R},${by}A${R},${ry} 0 0 1 ${cx + R},${by}`, h: 1 }, { d: `M${cx - R},${by}A${R},${ry} 0 0 0 ${cx + R},${by}` },
      { d: `M${cx - R},${by}L${A[0]},${A[1]}L${cx + R},${by}` });
    M.verts.push({ p: A, k: 'apex' });
    return M;
  }
  // חרוט הפוך, כמו גביע גלידה: רואים את הבסיס מלמעלה
  function conei() {
    const cx = 150, R = 95, ry = 26, ty = 52, A = [150, 218], M = { w: 300, h: 240, faces: [], edges: [], verts: [], lines: [] };
    M.faces.push({ d: `M${cx - R},${ty}L${A[0]},${A[1]}L${cx + R},${ty}Z`, k: 'mantle', fill: PINK });
    M.faces.push({ d: `M${cx - R},${ty}A${R},${ry} 0 1 0 ${cx + R},${ty}A${R},${ry} 0 1 0 ${cx - R},${ty}Z`, k: 'base', fill: MINT });
    M.lines = [{ d: `M${cx - R},${ty}L${A[0]},${A[1]}L${cx + R},${ty}` }, { d: `M${cx - R},${ty}A${R},${ry} 0 1 0 ${cx + R},${ty}A${R},${ry} 0 1 0 ${cx - R},${ty}` }];
    M.verts.push({ p: A, k: 'apex' });
    return M;
  }
  function sphere() {
    const M = { w: 300, h: 240, faces: [{ d: 'M60,120A90,90 0 1 0 240,120A90,90 0 1 0 60,120Z', k: 'sphere', fill: PINK }], edges: [], verts: [], lines: [] };
    M.lines.push({ d: 'M60,120A90,26 0 0 1 240,120', h: 1 }, { d: 'M60,120A90,26 0 0 0 240,120' });
    return M;
  }
  // פריסות
  function cubeNet(cells) {
    const cs = cells.split(',').map(c => ({ x: +c[0], y: +c[1], l: c.slice(2) }));
    const mx = Math.max(...cs.map(c => c.x)) + 1, my = Math.max(...cs.map(c => c.y)) + 1, s = Math.min(270 / mx, 210 / my, 58);
    const ox = (300 - mx * s) / 2, oy = (240 - my * s) / 2, M = { w: 300, h: 240, faces: [], edges: [], verts: [], text: [] };
    cs.forEach(c => { const x = ox + (mx - 1 - c.x) * s, y = oy + c.y * s; M.faces.push({ p: [[x, y], [x + s, y], [x + s, y + s], [x, y + s]], k: 'net', fill: PINK }); if (c.l) M.text.push({ x: x + s / 2, y: y + s / 2, t: c.l }); });
    return M;
  }
  function boxNet() {
    const L = 76, W = 46, H = 30, x0 = (300 - L) / 2, y0 = (240 - 2 * H - 2 * W) / 2, M = { w: 300, h: 240, faces: [], edges: [], verts: [] };
    const R = (x, y, w, h, f) => M.faces.push({ p: [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], k: 'net', fill: f });
    R(x0, y0, L, H, MINT); R(x0, y0 + H, L, W, PINK); R(x0, y0 + H + W, L, H, MINT); R(x0, y0 + 2 * H + W, L, W, PINK);
    R(x0 - H, y0 + H, H, W, BUT); R(x0 + L, y0 + H, H, W, BUT);
    return M;
  }
  function prismNet() {
    const a = 62, h = 84, x0 = (300 - 3 * a) / 2, y0 = 120 - h / 2, th = a * .866, M = { w: 300, h: 240, faces: [], edges: [], verts: [] };
    for (let i = 0; i < 3; i++) { const x = x0 + i * a; M.faces.push({ p: [[x, y0], [x + a, y0], [x + a, y0 + h], [x, y0 + h]], k: 'net', fill: PINK }); }
    const x = x0 + a; M.faces.push({ p: [[x, y0], [x + a, y0], [x + a / 2, y0 - th]], k: 'net', fill: MINT }, { p: [[x, y0 + h], [x + a, y0 + h], [x + a / 2, y0 + h + th]], k: 'net', fill: MINT });
    return M;
  }
  function pyrNet(n) {
    const a = n <= 4 ? 70 : n === 5 ? 58 : 50, Rb = a / (2 * Math.sin(PI / n)), th = ring(n, -PI / 2 + PI / n), cx = 150, cy = 120;
    const V = th.map(t => [cx + Rb * Math.cos(t), cy + Rb * Math.sin(t)]), M = { w: 300, h: 240, faces: [{ p: V, k: 'net', fill: MINT }], edges: [], verts: [] };
    const tri = Math.min(a * .95, (115 - Rb * Math.cos(PI / n)));
    V.forEach((p, i) => { const q = V[(i + 1) % n], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, dx = mx - cx, dy = my - cy, l = Math.hypot(dx, dy); M.faces.push({ p: [p, q, [mx + dx / l * tri, my + dy / l * tri]], k: 'net', fill: PINK }); });
    return M;
  }
  function cylNet() {
    const r = 23, w = 2 * PI * r, h = 92, x0 = (300 - w) / 2, y0 = 120 - h / 2, cx = x0 + w - r - 8, M = { w: 300, h: 240, faces: [], edges: [], verts: [] };
    M.faces.push({ p: [[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]], k: 'net', fill: PINK });
    M.faces.push({ d: `M${cx - r},${y0 - r}a${r},${r} 0 1 0 ${2 * r},0a${r},${r} 0 1 0 ${-2 * r},0Z`, k: 'net', fill: MINT }, { d: `M${cx - r},${y0 + h + r}a${r},${r} 0 1 0 ${2 * r},0a${r},${r} 0 1 0 ${-2 * r},0Z`, k: 'net', fill: MINT });
    return M;
  }
  function coneNet() {
    const Rs = 125, r = 33, ang = 2 * PI * r / Rs, cx = 150, cy = 14, a0 = PI / 2 - ang / 2, a1 = PI / 2 + ang / 2;
    const p0 = [cx + Rs * Math.cos(a0), cy + Rs * Math.sin(a0)], p1 = [cx + Rs * Math.cos(a1), cy + Rs * Math.sin(a1)], cc = cy + Rs + r;
    const M = { w: 300, h: 240, faces: [], edges: [], verts: [] };
    M.faces.push({ d: `M${cx},${cy}L${r1(p0[0])},${r1(p0[1])}A${Rs},${Rs} 0 0 1 ${r1(p1[0])},${r1(p1[1])}Z`, k: 'net', fill: PINK });
    M.faces.push({ d: `M${cx - r},${cc}a${r},${r} 0 1 0 ${2 * r},0a${r},${r} 0 1 0 ${-2 * r},0Z`, k: 'net', fill: MINT });
    M.h = 240; return M;
  }

  function model(spec) {
    const [t, a, b] = spec.split(':'), o = { b: b === 'b' || a === 'b' };
    if (t === 'cube') return prism(4, { R: 80, ty: 70, by: 184 });
    if (t === 'box') return prism(4, { R: 100, ty: 80, by: 168 });
    if (t === 'parts') { const M = prism(4, { R: 80, ty: 70, by: 184 }); M.parts = 1; return M; }
    if (t === 'prism') return prism(+a, o);
    if (t === 'pyr') return pyramid(+a, o);
    if (t === 'tent') return tent();
    if (t === 'poly') return poly(+a);
    if (t === 'cyl') return cyl();
    if (t === 'cone') return cone();
    if (t === 'conei') return conei();
    if (t === 'sphere') return sphere();
    if (t === 'net') {
      if (a === 'c') return cubeNet(spec.split(':')[2]);
      if (a === 'box') return boxNet(); if (a === 'prism3') return prismNet(); if (a === 'pyr') return pyrNet(+b);
      if (a === 'cyl') return cylNet(); if (a === 'cone') return coneNet();
    }
    return null;
  }

  // ציור. inter = חלקים לחיצים (שכבה שקופה ורחבה מעל הקווים והנקודות)
  function svg(spec, opt) {
    opt = opt || {};
    if (spec === 'rules') return rules();
    if (spec.startsWith('both:')) {
      const x = spec.split(':')[1], L = x === 'cone' ? cyl() : prism(+x, { b: 1 }), R = x === 'cone' ? cone() : pyramid(+x, { b: 1 });
      return '<svg class="geo" viewBox="0 0 620 260" role="img"><g transform="translate(320,10)">' + body(L, {}) + '</g><g transform="translate(0,10)">' + body(R, {}) + '</g></svg>';
    }
    const M = model(spec); if (!M) return '';
    return '<svg class="geo' + (opt.inter ? ' inter' : '') + '" viewBox="0 0 ' + M.w + ' ' + M.h + '" role="img">' + body(M, opt) + '</svg>';
  }
  function body(M, opt) {
    let s = '';
    M.faces.forEach((f, i) => { const at = ' data-i="f' + i + '"' + (f.k ? ' data-k="' + f.k + '"' : '') + ' fill="' + f.fill + '"'; s += f.d ? '<path class="fc" d="' + f.d + '"' + at + '/>' : '<polygon class="fc" points="' + P(f.p) + '"' + at + '/>'; });
    // קווי מתאר של הפאות בפריסה
    if (M.faces.some(f => f.k === 'net')) M.faces.forEach(f => { s += f.d ? '<path d="' + f.d + '" fill="none" stroke="' + STK + '" stroke-width="2.4" stroke-linejoin="round"/>' : '<polygon points="' + P(f.p) + '" fill="none" stroke="' + STK + '" stroke-width="2.4" stroke-linejoin="round"/>'; });
    if (M.faces.some(f => f.k === 'flat')) M.faces.forEach(f => { s += '<polygon points="' + P(f.p) + '" fill="none" stroke="' + STK + '" stroke-width="2.6" stroke-linejoin="round"/>'; });
    (M.lines || []).forEach(l => { s += '<path d="' + l.d + '" fill="none" stroke="' + STK + '" stroke-width="2.6"' + (l.h ? ' stroke-dasharray="7 6" opacity=".75"' : '') + '/>'; });
    M.edges.forEach((e, i) => { if (M.faces.some(f => f.k === 'flat')) return; s += '<line class="ln" data-i="e' + i + '" x1="' + r1(e.a[0]) + '" y1="' + r1(e.a[1]) + '" x2="' + r1(e.b[0]) + '" y2="' + r1(e.b[1]) + '" stroke="' + STK + '" stroke-width="2.6" stroke-linecap="round"' + (e.h ? ' stroke-dasharray="7 6" opacity=".75"' : '') + '/>'; });
    M.verts.forEach((v, i) => { s += '<circle class="dt" data-i="v' + i + '" cx="' + r1(v.p[0]) + '" cy="' + r1(v.p[1]) + '" r="4.2" fill="' + (v.h ? '#fff' : STK) + '" stroke="' + STK + '" stroke-width="1.6"/>'; });
    (M.text || []).forEach(t => { s += '<text x="' + r1(t.x) + '" y="' + r1(t.y + 9) + '" text-anchor="middle" font-size="26" font-weight="700" fill="#B8236B" font-family="Rubik,Arial">' + t.t + '</text>'; });
    if (M.parts) s += partsLabels(M);
    if (opt.inter) {
      s += '<g class="hit">';
      M.edges.forEach((e, i) => { if (!e.k) return; s += '<line data-i="e' + i + '" data-k="' + e.k + '"' + (e.h ? ' data-h="1"' : '') + ' x1="' + r1(e.a[0]) + '" y1="' + r1(e.a[1]) + '" x2="' + r1(e.b[0]) + '" y2="' + r1(e.b[1]) + '" stroke="transparent" stroke-width="15" stroke-linecap="round"/>'; });
      M.verts.forEach((v, i) => { s += '<circle data-i="v' + i + '" data-k="' + v.k + '"' + (v.h ? ' data-h="1"' : '') + ' cx="' + r1(v.p[0]) + '" cy="' + r1(v.p[1]) + '" r="15" fill="transparent"/>'; });
      s += '</g>';
    }
    return s;
  }
  function partsLabels(M) {
    const lab = (x, y, t, tx, ty) => '<line x1="' + x + '" y1="' + y + '" x2="' + tx + '" y2="' + ty + '" stroke="#B8236B" stroke-width="2"/><circle cx="' + tx + '" cy="' + ty + '" r="4" fill="#B8236B"/><rect x="' + (x - 38) + '" y="' + (y - 17) + '" width="76" height="30" rx="15" fill="#fff" stroke="#B8236B" stroke-width="2"/><text x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" font-size="17" font-weight="700" fill="#B8236B" font-family="Rubik,Arial">' + t + '</text>';
    const side = M.faces.find(f => f.k === 'side'), c = side.p.reduce((a, p) => [a[0] + p[0] / 4, a[1] + p[1] / 4], [0, 0]);
    const ve = M.edges.find(e => e.k === 'vedge' && !e.h), vm = [(ve.a[0] + ve.b[0]) / 2, (ve.a[1] + ve.b[1]) / 2], tv = M.verts.find(v => !v.h && v.p[1] < 70) || M.verts[0];
    return lab(48, 30, 'קודקוד', r1(tv.p[0]), r1(tv.p[1])) + lab(262, 214, 'פאה', r1(c[0]), r1(c[1])) + lab(40, 222, 'מקצוע', r1(vm[0]), r1(vm[1]));
  }
  function rules() {
    return '<table class="rules"><tr><th></th><th>מנסרה</th><th>פירמידה</th></tr><tr><th>פאות</th><td>צ + 2</td><td>צ + 1</td></tr><tr><th>קודקודים</th><td>צ × 2</td><td>צ + 1</td></tr><tr><th>מקצועות</th><td>צ × 3</td><td>צ × 2</td></tr><tr><td colspan="3" class="cap">צ = מספר הצלעות של הבסיס</td></tr></table>';
  }
  return { svg, model, ADJ, SHAPE };
})();
