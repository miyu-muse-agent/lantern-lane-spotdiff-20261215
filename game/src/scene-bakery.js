// Scene 4 — Bakery Street. variant 0 = picture A, variant 1 = picture B.
'use strict';
LL.scenes.push({
  id: 'bakery', name: 'Bakery Street', sub: 'Warm bread and a bicycle with flowers',
  diffs: [
    { x: 74, y: 178, r: 32, label: 'the curtain in the blue house window' },
    { x: 270, y: 264, r: 28, label: 'a croissant in the bakery window' },
    { x: 349, y: 264, r: 30, label: 'the opening hour on the door sign' },
    { x: 514, y: 192, r: 26, label: 'a flower in the window box' },
    { x: 144, y: 326, r: 28, label: 'the flowers in the bicycle basket' },
    { x: 292, y: 330, r: 26, label: "the cat's red collar and bell" },
    { x: 508, y: 252, r: 36, label: 'the direction of the street sign' },
  ],
  paint: function (c, v) {
    const h = LL.h;
    h.sky(c, '#8fd0f2', '#cdeffb', '#fdf3d8', 260);
    h.sun(c, 516, 44, 23);
    h.cloud(c, 96, 40, 0.8); h.cloud(c, 330, 30, 0.65);
    h.bird(c, 212, 62, 0.85, '#4a6a8a'); h.bird(c, 258, 82, 0.7, '#4a6a8a');

    // ---- left blue house ----
    h.box(c, 6, 118, 146, 234, '#7fa8cf', 3);
    h.tri(c, -4, 122, 162, 122, 79, 66, '#4a5d8a');
    h.box(c, 112, 78, 20, 36, '#9c6a5a', 3);
    h.ell(c, 124, 66, 9, 7, 'rgba(255,255,255,.85)'); h.ell(c, 132, 52, 12, 9, 'rgba(255,255,255,.75)');
    // upstairs window with striped curtains (diff 1: right curtain gone in B)
    h.box(c, 46, 146, 56, 66, '#f4ead2', 3);
    h.box(c, 50, 150, 48, 58, '#bfe0f2', 2);
    const curtain = function (x) {
      h.box(c, x, 150, 16, 58, '#ef8fb5', 2);
      for (let i = 0; i < 4; i++) h.line(c, x + 3 + i * 4, 152, x + 3 + i * 4, 206, 'rgba(190,80,120,.65)', 2);
    };
    curtain(50);
    if (v === 0) curtain(82);
    h.line(c, 74, 150, 74, 208, '#f4ead2', 3);
    h.box(c, 42, 212, 64, 9, '#5d7ea6', 3);
    h.flower(c, 56, 214, 0.75, '#e2543e'); h.flower(c, 76, 214, 0.75, '#ffd94d'); h.flower(c, 94, 214, 0.75, '#ef8fb5');
    h.window_(c, 30, 252, 42, 54, false);
    h.box(c, 96, 252, 42, 100, '#37506e', 5);                        // blue door
    h.circ(c, 130, 304, 3.6, '#ffd94d');
    h.box(c, 102, 260, 30, 34, '#bfe0f2', 4);

    // ---- right pink house ----
    h.box(c, 408, 128, 146, 224, '#e8a7b8', 3);
    h.tri(c, 398, 132, 564, 132, 481, 76, '#8a4a5e');
    h.window_(c, 432, 158, 40, 50, false);
    h.window_(c, 496, 158, 40, 50, true);
    h.window_(c, 432, 248, 40, 54, true);
    // window box (diff 4: one flower gone in B)
    h.box(c, 428, 302, 50, 10, '#7c4a3a', 3);
    h.flower(c, 438, 304, 0.8, '#e2543e');
    h.flower(c, 456, 304, 0.8, '#ffd94d');
    h.box(c, 492, 208, 48, 10, '#7c4a3a', 3);
    h.flower(c, 502, 210, 0.8, '#b48ce8'); h.flower(c, 526, 210, 0.8, '#ffd94d');
    if (v === 0) h.flower(c, 514, 212, 0.9, '#ef5f9e');
    h.box(c, 500, 282, 40, 70, '#6e3a4e', 5);
    h.circ(c, 508, 320, 3.4, '#ffd94d');

    // ---- the bakery ----
    h.box(c, 158, 104, 244, 248, '#fdf0d2', 3);
    c.fillStyle = '#b8543e';                                        // mansard roof
    c.beginPath(); c.moveTo(150, 108); c.lineTo(410, 108); c.lineTo(382, 58); c.lineTo(178, 58); c.closePath(); c.fill();
    for (let i = 0; i < 8; i++) h.line(c, 196 + i * 24, 62, 182 + i * 26, 104, 'rgba(120,50,32,.5)', 2.4);
    h.box(c, 252, 66, 56, 34, '#f4ead2', 4);                         // dormer
    h.tri(c, 246, 68, 314, 68, 280, 46, '#8a3d2c');
    h.window_(c, 266, 72, 28, 24, true, '#c9a86a');
    h.sign(c, 174, 118, 212, 38, '#7a4413', 'THE DAILY CRUMB', '#ffe9b0', 21);
    h.text(c, '🥐', 192, 137, 19, '#ffe9b0'); h.text(c, '🥐', 368, 137, 19, '#ffe9b0');
    h.awning(c, 170, 162, 220, 30, '#c0392b', '#fff4e0', 8);
    // display window with bread shelves
    h.box(c, 180, 202, 124, 118, '#7a4b28', 6);
    h.box(c, 186, 208, 112, 106, '#ffe9c4', 4);
    const loaf = function (x, y, s, col) {
      h.ell(c, x, y, 17 * s, 10 * s, col);
      h.line(c, x - 8 * s, y - 6 * s, x - 3 * s, y - 1 * s, 'rgba(255,240,210,.9)', 2.4);
      h.line(c, x, y - 7 * s, x + 5 * s, y - 2 * s, 'rgba(255,240,210,.9)', 2.4);
    };
    const croissant = function (x, y, s) {
      c.beginPath(); c.arc(x, y, 11 * s, Math.PI * 0.15, Math.PI * 1.35);
      c.strokeStyle = '#d98a3d'; c.lineWidth = 8 * s; c.lineCap = 'round'; c.stroke();
      c.beginPath(); c.arc(x, y, 11 * s, Math.PI * 0.3, Math.PI * 1.1);
      c.strokeStyle = '#b96a28'; c.lineWidth = 2.4 * s; c.stroke();
    };
    h.box(c, 190, 248, 104, 6, '#a9713f', 3);
    h.box(c, 190, 288, 104, 6, '#a9713f', 3);
    loaf(212, 238, 1, '#e0a458'); loaf(246, 238, 1, '#c97e3d');
    if (v === 0) croissant(272, 236, 1.05);                          // diff 2: croissant gone in B
    croissant(208, 276, 1); loaf(240, 278, 0.95, '#e8b96a');
    // little cakes on the bottom shelf
    [[206, '#ef8fb5'], [232, '#8a5a3a'], [258, '#f6e3b8'], [282, '#b48ce8']].forEach(function (k) {
      h.box(c, k[0] - 11, 300, 22, 13, k[1], 3);
      h.circ(c, k[0], 298, 4.5, '#e2543e');
    });
    h.line(c, 196, 310, 238, 214, 'rgba(255,255,255,.4)', 7);        // glass shine
    // door with opening-hour sign (diff 3: 8 becomes 9)
    h.box(c, 318, 202, 62, 150, '#2f7d5a', 6);
    h.box(c, 326, 210, 46, 62, '#cdeffb', 5);
    h.sign(c, 325, 248, 48, 26, '#fff8e6', v === 0 ? 'OPEN 8' : 'OPEN 9', '#7a4413', 13.5);
    h.circ(c, 372, 292, 4, '#ffd94d');
    h.box(c, 326, 306, 46, 8, '#27684a', 3);
    h.box(c, 310, 350, 78, 9, '#b9c2cc', 3);                         // step
    // menu board + flour sacks
    h.tri(c, 398, 352, 428, 352, 413, 300, '#37506e');
    h.box(c, 402, 306, 22, 34, '#2c4258', 2);
    h.text(c, 'SOUP', 413, 316, 9, '#ffe9b0'); h.text(c, 'TODAY', 413, 328, 8, '#bcd3f2');
    h.ell(c, 168, 340, 17, 13, '#e8dcc0'); h.ell(c, 192, 344, 15, 11, '#dccbaa');
    h.text(c, 'FLOUR', 168, 340, 8.5, '#9a7a45');

    // ---- street ----
    c.fillStyle = '#cbb99a'; c.fillRect(0, 352, 560, 24);            // sidewalk
    for (let i = 0; i < 9; i++) h.line(c, i * 68, 352, i * 68, 376, 'rgba(140,115,80,.5)', 2);
    c.fillStyle = '#8a8f9c'; c.fillRect(0, 376, 560, 44);            // cobbles
    for (let r = 0; r < 3; r++) for (let i = 0; i < 13; i++) {
      h.ell(c, 24 + i * 44 + (r % 2) * 20, 386 + r * 13, 19, 6, r % 2 ? '#7d828f' : '#969ca8');
    }
    // cat on the bakery step (diff 6: collar bell gone in B)
    h.cat(c, 292, 352, 0.92, '#5a5a6e', v === 0 ? '#e2543e' : null);
    // bicycle with a flower basket (diff 5: basket flowers gone in B)
    const wheel = function (x, y) {
      c.beginPath(); c.arc(x, y, 25, 0, Math.PI * 2);
      c.strokeStyle = '#37506e'; c.lineWidth = 4; c.stroke();
      for (let i = 0; i < 6; i++) {
        const a = i * Math.PI / 3;
        h.line(c, x, y, x + Math.cos(a) * 23, y + Math.sin(a) * 23, 'rgba(120,140,165,.8)', 1.8);
      }
      h.circ(c, x, y, 4, '#c0392b');
    };
    wheel(66, 378); wheel(150, 378);
    h.line(c, 66, 378, 104, 340, '#c0392b', 5);
    h.line(c, 104, 340, 140, 344, '#c0392b', 5);
    h.line(c, 140, 344, 150, 378, '#c0392b', 5);
    h.line(c, 104, 340, 108, 378, '#c0392b', 5);
    h.line(c, 66, 378, 108, 378, '#c0392b', 4);
    h.box(c, 92, 332, 26, 8, '#5d3418', 4);                          // saddle
    h.line(c, 140, 344, 146, 328, '#37506e', 4.4);
    h.line(c, 136, 326, 156, 326, '#37506e', 4.4);                   // handlebar
    h.crate(c, 126, 330, 38, 26, '#c99a63');                         // basket
    if (v === 0) {
      h.flower(c, 136, 334, 0.85, '#ef5f9e');
      h.flower(c, 150, 332, 0.85, '#ffd94d');
      h.circ(c, 144, 320, 7, '#ef8fb5');
    }
    h.line(c, 132, 332, 122, 308, '#e0a458', 7);                     // baguette in basket
    h.line(c, 128, 318, 133, 314, 'rgba(255,240,210,.9)', 2.2);
    // signpost (diff 7: the arrow points the other way in B)
    h.box(c, 505, 238, 7, 126, '#5d4a30', 3);
    h.circ(c, 508, 234, 6, '#7a4413');
    c.fillStyle = '#2f7d5a';
    c.beginPath();
    if (v === 0) { // points right: PARK →
      c.moveTo(466, 242); c.lineTo(536, 242); c.lineTo(552, 254); c.lineTo(536, 266); c.lineTo(466, 266);
    } else {       // points left: ← PARK
      c.moveTo(550, 242); c.lineTo(480, 242); c.lineTo(464, 254); c.lineTo(480, 266); c.lineTo(550, 266);
    }
    c.closePath(); c.fill();
    h.text(c, v === 0 ? 'PARK →' : '← PARK', 508, 255, 15, '#fff8e6');
    h.box(c, 472, 274, 72, 20, '#37506e', 4);
    h.text(c, 'PIER 5', 508, 285, 12.5, '#ffe9b0');
    h.lamp(c, 448, 368, 0.92, false);
    // people + pigeons
    h.person(c, 232, 404, 0.9, '#5b84c4', '#8a4b2a', '#f2c49b', '#2f7d5a');
    h.box(c, 252, 368, 18, 24, '#e8dcc0', 3);                        // paper bag
    h.line(c, 256, 368, 260, 356, '#e0a458', 6);
    h.person(c, 428, 406, 0.72, '#e2543e', '#37506e', '#c98a5e', '#ffd94d');
    const pigeon = function (x, y) {
      h.ell(c, x, y, 11, 7, '#9fb2c4'); h.circ(c, x + 10, y - 6, 5, '#7d94ac');
      h.tri(c, x + 14, y - 6, x + 20, y - 4, x + 14, y - 3, '#f28c28');
      h.tri(c, x - 10, y, x - 20, y + 4, x - 9, y + 5, '#7d94ac');
      h.line(c, x, y + 7, x, y + 12, '#e2543e', 2);
    };
    pigeon(340, 398); pigeon(382, 408);
  },
});
