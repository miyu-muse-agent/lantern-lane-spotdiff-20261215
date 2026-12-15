// Lantern Lane — tiny Canvas 2D drawing helpers shared by every scene.
// All artwork is original vector shapes drawn in code; no images are loaded.
'use strict';
window.LL = { scenes: [] };

const H = {};
LL.h = H;

// deterministic pseudo-random in [0,1) from an integer seed (stable screenshots)
H.rnd = function (n) {
  let x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
H.rr = function (c, x, y, w, h, r) { // rounded rect path
  r = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
};
H.box = function (c, x, y, w, h, fill, r) {
  H.rr(c, x, y, w, h, r || 0); c.fillStyle = fill; c.fill();
};
H.circ = function (c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fillStyle = fill; c.fill();
};
H.ell = function (c, x, y, rx, ry, fill) {
  c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fillStyle = fill; c.fill();
};
H.tri = function (c, x1, y1, x2, y2, x3, y3, fill) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath();
  c.fillStyle = fill; c.fill();
};
H.line = function (c, x1, y1, x2, y2, stroke, w) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = stroke; c.lineWidth = w || 2; c.lineCap = 'round'; c.stroke();
};
H.text = function (c, str, x, y, size, fill, align, weight) {
  c.fillStyle = fill;
  c.font = (weight || 700) + ' ' + size + 'px "Trebuchet MS","Segoe UI",Verdana,sans-serif';
  c.textAlign = align || 'center'; c.textBaseline = 'middle';
  c.fillText(str, x, y);
};
H.sky = function (c, top, mid, bottom, h) {
  const g = c.createLinearGradient(0, 0, 0, h || 420);
  g.addColorStop(0, top); g.addColorStop(0.6, mid); g.addColorStop(1, bottom);
  c.fillStyle = g; c.fillRect(0, 0, 560, h || 420);
};
H.cloud = function (c, x, y, s, fill) {
  c.fillStyle = fill || 'rgba(255,255,255,.92)';
  H.ell(c, x, y, 34 * s, 15 * s, c.fillStyle);
  H.ell(c, x - 24 * s, y + 5 * s, 24 * s, 11 * s, c.fillStyle);
  H.ell(c, x + 26 * s, y + 5 * s, 26 * s, 12 * s, c.fillStyle);
  H.ell(c, x + 2 * s, y - 9 * s, 22 * s, 13 * s, c.fillStyle);
};
H.sun = function (c, x, y, r) {
  const g = c.createRadialGradient(x, y, r * 0.3, x, y, r * 2.6);
  g.addColorStop(0, 'rgba(255,236,170,.95)'); g.addColorStop(0.35, 'rgba(255,214,110,.55)');
  g.addColorStop(1, 'rgba(255,214,110,0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 2.6, 0, Math.PI * 2); c.fill();
  H.circ(c, x, y, r, '#ffd94d'); H.circ(c, x, y, r * 0.82, '#ffe98a');
};
H.bird = function (c, x, y, s, stroke) { // simple gull: two arcs
  c.strokeStyle = stroke || '#33506e'; c.lineWidth = 2.4 * s; c.lineCap = 'round';
  c.beginPath(); c.arc(x - 8 * s, y, 8 * s, Math.PI * 1.15, Math.PI * 1.95); c.stroke();
  c.beginPath(); c.arc(x + 8 * s, y, 8 * s, Math.PI * 1.05, Math.PI * 1.85); c.stroke();
};
H.tree = function (c, x, y, s, leaf, trunk) { // round leafy tree, base at y
  H.box(c, x - 5 * s, y - 52 * s, 10 * s, 52 * s, trunk || '#7a4b28', 4 * s);
  H.line(c, x, y - 44 * s, x - 20 * s, y - 66 * s, trunk || '#7a4b28', 6 * s);
  H.line(c, x, y - 48 * s, x + 21 * s, y - 70 * s, trunk || '#7a4b28', 6 * s);
  const L = leaf || '#3f9e57';
  H.circ(c, x, y - 88 * s, 34 * s, L);
  H.circ(c, x - 27 * s, y - 70 * s, 24 * s, L);
  H.circ(c, x + 27 * s, y - 70 * s, 24 * s, L);
  H.circ(c, x - 10 * s, y - 98 * s, 20 * s, 'rgba(255,255,255,.14)');
};
H.pine = function (c, x, y, s, leaf) {
  H.box(c, x - 4 * s, y - 20 * s, 8 * s, 20 * s, '#6b4226', 3 * s);
  const L = leaf || '#2c6e49';
  H.tri(c, x - 30 * s, y - 14 * s, x + 30 * s, y - 14 * s, x, y - 62 * s, L);
  H.tri(c, x - 24 * s, y - 44 * s, x + 24 * s, y - 44 * s, x, y - 88 * s, L);
  H.tri(c, x - 17 * s, y - 72 * s, x + 17 * s, y - 72 * s, x, y - 112 * s, L);
};
H.lamp = function (c, x, y, s, lit) { // street lantern, base at y
  H.box(c, x - 3 * s, y - 92 * s, 6 * s, 92 * s, '#2e3d55', 3 * s);
  H.box(c, x - 11 * s, y - 6 * s, 22 * s, 7 * s, '#2e3d55', 3 * s);
  if (lit) {
    const g = c.createRadialGradient(x, y - 104 * s, 2, x, y - 104 * s, 42 * s);
    g.addColorStop(0, 'rgba(255,224,150,.9)'); g.addColorStop(1, 'rgba(255,224,150,0)');
    c.fillStyle = g; c.beginPath(); c.arc(x, y - 104 * s, 42 * s, 0, Math.PI * 2); c.fill();
  }
  H.box(c, x - 10 * s, y - 118 * s, 20 * s, 26 * s, lit ? '#ffe49a' : '#8fa3ba', 5 * s);
  H.tri(c, x - 14 * s, y - 118 * s, x + 14 * s, y - 118 * s, x, y - 132 * s, '#2e3d55');
  H.line(c, x, y - 118 * s, x, y - 92 * s, 'rgba(46,61,85,.65)', 2 * s);
};
H.person = function (c, x, y, s, shirt, pants, skin, hat) { // feet at y
  H.line(c, x - 3 * s, y - 30 * s, x - 7 * s, y, pants, 8 * s);   // legs
  H.line(c, x + 3 * s, y - 30 * s, x + 8 * s, y, pants, 8 * s);
  H.box(c, x - 12 * s, y - 66 * s, 24 * s, 40 * s, shirt, 9 * s); // torso
  H.line(c, x - 11 * s, y - 60 * s, x - 20 * s, y - 34 * s, shirt, 8 * s); // arms
  H.line(c, x + 11 * s, y - 60 * s, x + 20 * s, y - 34 * s, shirt, 8 * s);
  H.circ(c, x - 20 * s, y - 32 * s, 4.5 * s, skin);
  H.circ(c, x + 20 * s, y - 32 * s, 4.5 * s, skin);
  H.circ(c, x, y - 78 * s, 12 * s, skin);                          // head
  c.beginPath(); c.arc(x, y - 81 * s, 12 * s, Math.PI, Math.PI * 2); // hair cap
  c.fillStyle = hat || '#4a3220'; c.fill();
  H.circ(c, x - 4 * s, y - 77 * s, 1.6 * s, '#26303e');
  H.circ(c, x + 4 * s, y - 77 * s, 1.6 * s, '#26303e');
};
H.cat = function (c, x, y, s, fur, collar) { // sitting cat, base at y
  H.ell(c, x, y - 14 * s, 15 * s, 15 * s, fur);
  H.circ(c, x, y - 36 * s, 11 * s, fur);
  H.tri(c, x - 10 * s, y - 43 * s, x - 3 * s, y - 43 * s, x - 9 * s, y - 54 * s, fur);
  H.tri(c, x + 3 * s, y - 43 * s, x + 10 * s, y - 43 * s, x + 9 * s, y - 54 * s, fur);
  c.beginPath(); c.arc(x + 17 * s, y - 8 * s, 12 * s, -0.4, 1.7);
  c.strokeStyle = fur; c.lineWidth = 5 * s; c.lineCap = 'round'; c.stroke();
  H.circ(c, x - 4 * s, y - 37 * s, 1.7 * s, '#26303e');
  H.circ(c, x + 4 * s, y - 37 * s, 1.7 * s, '#26303e');
  if (collar) { H.box(c, x - 8 * s, y - 27 * s, 16 * s, 4 * s, collar, 2 * s); H.circ(c, x, y - 21 * s, 3.4 * s, '#ffd94d'); }
};
H.flower = function (c, x, y, s, petal) {
  H.line(c, x, y, x, y - 16 * s, '#2f7d46', 3 * s);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    H.circ(c, x + Math.cos(a) * 6 * s, y - 20 * s + Math.sin(a) * 6 * s, 5 * s, petal);
  }
  H.circ(c, x, y - 20 * s, 4 * s, '#ffd94d');
};
H.window_ = function (c, x, y, w, h, lit, frame) {
  H.box(c, x - 3, y - 3, w + 6, h + 6, frame || '#f4ead2', 3);
  H.box(c, x, y, w, h, lit ? '#ffd97a' : '#5d7ea6', 2);
  H.line(c, x + w / 2, y, x + w / 2, y + h, frame || '#f4ead2', 3);
  H.line(c, x, y + h / 2, x + w, y + h / 2, frame || '#f4ead2', 3);
  if (!lit) H.line(c, x + 4, y + h - 5, x + w * 0.55, y + 5, 'rgba(255,255,255,.35)', 4);
};
H.awning = function (c, x, y, w, h, colA, colB, stripes) {
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    c.fillStyle = i % 2 ? colB : colA;
    c.beginPath();
    c.moveTo(x + i * sw, y); c.lineTo(x + (i + 1) * sw, y);
    c.lineTo(x + (i + 1) * sw + 6, y + h); c.lineTo(x + i * sw - 6, y + h);
    c.closePath(); c.fill();
    c.beginPath(); c.arc(x + (i + 0.5) * sw, y + h, sw / 2, 0, Math.PI); c.fill();
  }
};
H.bunting = function (c, x1, y1, x2, y2, sag, cols) {
  c.beginPath(); c.moveTo(x1, y1);
  c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  c.strokeStyle = 'rgba(60,45,30,.7)'; c.lineWidth = 2; c.stroke();
  const n = 9;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * (x1 + x2) / 2 + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    H.tri(c, px - 9, py, px + 9, py, px, py + 20, cols[i % cols.length]);
  }
};
H.sign = function (c, x, y, w, h, board, str, ink, size) {
  H.box(c, x, y, w, h, board, 6);
  c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 2; H.rr(c, x + 3, y + 3, w - 6, h - 6, 4); c.stroke();
  H.text(c, str, x + w / 2, y + h / 2 + 1, size || 17, ink);
};
H.crate = function (c, x, y, w, h, wood) {
  H.box(c, x, y, w, h, wood || '#b07a45', 3);
  H.line(c, x, y + h / 3, x + w, y + h / 3, 'rgba(90,55,25,.55)', 2);
  H.line(c, x, y + 2 * h / 3, x + w, y + 2 * h / 3, 'rgba(90,55,25,.55)', 2);
  H.line(c, x + 3, y, x + 3, y + h, 'rgba(90,55,25,.55)', 2);
  H.line(c, x + w - 3, y, x + w - 3, y + h, 'rgba(90,55,25,.55)', 2);
};
