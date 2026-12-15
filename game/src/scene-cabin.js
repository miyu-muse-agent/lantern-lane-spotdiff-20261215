// Scene 2 — Mountain Cabin Garden. variant 0 = picture A, variant 1 = picture B.
'use strict';
LL.scenes.push({
  id: 'cabin', name: 'Mountain Cabin', sub: 'A garden, a fence and chimney smoke',
  diffs: [
    { x: 362, y: 80, r: 30, label: 'a puff of chimney smoke' },
    { x: 327, y: 262, r: 32, label: 'the light in the right window' },
    { x: 284, y: 358, r: 34, label: 'the number on the gate sign' },
    { x: 110, y: 356, r: 28, label: 'a fence picket' },
    { x: 78, y: 380, r: 27, label: 'a pink flower' },
    { x: 450, y: 208, r: 28, label: 'the bird on the branch' },
    { x: 269, y: 404, r: 38, label: 'a stepping stone on the path' },
  ],
  paint: function (c, v) {
    const h = LL.h;
    h.sky(c, '#8ec9ec', '#cdeffb', '#f2fbff', 300);
    h.sun(c, 66, 52, 24);
    h.cloud(c, 210, 42, 0.85); h.cloud(c, 452, 58, 0.75);
    h.bird(c, 150, 88, 0.85, '#4a6a8a'); h.bird(c, 196, 70, 0.7, '#4a6a8a');
    // mountains with snow caps
    const mtn = function (x, base, w, top, col) {
      h.tri(c, x - w / 2, base, x + w / 2, base, x, top, col);
      h.tri(c, x - w * 0.14, top + (base - top) * 0.28, x + w * 0.14, top + (base - top) * 0.28, x, top, '#ffffff');
      h.tri(c, x - w * 0.14, top + (base - top) * 0.28, x, top + (base - top) * 0.4, x + w * 0.05, top + (base - top) * 0.28, '#e8f2f8');
    };
    mtn(90, 268, 260, 92, '#7d9cc4');
    mtn(300, 268, 320, 66, '#688cba');
    mtn(492, 268, 250, 104, '#84a8cc');
    // pine forest band
    for (let i = 0; i < 11; i++) {
      const px = 18 + i * 54 + (i % 2) * 12;
      if (px > 140 && px < 420) continue; // keep the cabin clearing open
      h.pine(c, px, 292, 0.85 + (i % 3) * 0.16, i % 2 ? '#2c6e49' : '#35855a');
    }
    // meadow
    const meadow = c.createLinearGradient(0, 272, 0, 420);
    meadow.addColorStop(0, '#79c26a'); meadow.addColorStop(1, '#4f9e4e');
    c.fillStyle = meadow; c.fillRect(0, 272, 560, 148);
    for (let i = 0; i < 40; i++) { // grass tufts
      const gx = 10 + h.rnd(i * 5 + 3) * 540, gy = 292 + h.rnd(i * 9 + 4) * 118;
      h.line(c, gx, gy, gx - 3, gy - 8, 'rgba(38,110,52,.65)', 2);
      h.line(c, gx + 3, gy, gx + 6, gy - 7, 'rgba(38,110,52,.65)', 2);
    }
    // ---- cabin ----
    h.box(c, 334, 138, 26, 58, '#9c5a4a', 3);                       // chimney
    h.box(c, 330, 132, 34, 10, '#7c4234', 3);
    for (let i = 0; i < 3; i++) h.line(c, 334, 152 + i * 14, 360, 152 + i * 14, 'rgba(90,45,35,.55)', 2);
    // smoke puffs (diff 1: the top puff is gone in B)
    h.ell(c, 348, 118, 11, 9, 'rgba(255,255,255,.92)');
    h.ell(c, 356, 100, 14, 11, 'rgba(255,255,255,.88)');
    if (v === 0) h.ell(c, 366, 80, 17, 13, 'rgba(255,255,255,.82)');
    h.box(c, 172, 212, 198, 112, '#b07a4b', 4);                     // log walls
    for (let i = 0; i < 6; i++) h.line(c, 172, 230 + i * 17, 370, 230 + i * 17, 'rgba(110,66,32,.6)', 3);
    h.tri(c, 148, 216, 394, 216, 271, 130, '#8a4a34');              // roof
    h.tri(c, 148, 216, 394, 216, 271, 146, '#a05a3e');
    for (let i = 0; i < 5; i++) {                                    // roof shingle lines
      const t = i / 5;
      h.line(c, 170 + t * 40, 206 - t * 58, 372 - t * 40, 206 - t * 58, 'rgba(90,45,28,.45)', 2.4);
    }
    h.circ(c, 271, 196, 13, '#ffe9b0');                              // round attic window
    c.strokeStyle = '#7c5230'; c.lineWidth = 3;
    c.beginPath(); c.arc(271, 196, 13, 0, Math.PI * 2); c.stroke();
    h.line(c, 271, 183, 271, 209, '#7c5230', 2.4); h.line(c, 258, 196, 284, 196, '#7c5230', 2.4);
    h.window_(c, 194, 240, 40, 46, true);
    h.window_(c, 308, 240, 40, 46, v === 0);                         // diff 2: right window dark in B
    h.box(c, 190, 288, 48, 8, '#7c5230', 3); h.box(c, 304, 288, 48, 8, '#7c5230', 3);
    h.flower(c, 202, 290, 0.7, '#ef8fb5'); h.flower(c, 222, 290, 0.7, '#e2543e');
    h.flower(c, 316, 290, 0.7, '#ffd94d'); h.flower(c, 336, 290, 0.7, '#ef8fb5');
    h.box(c, 250, 248, 44, 76, '#5d7d4a', 5);                        // door
    h.box(c, 256, 254, 32, 28, '#6f9459', 4);
    h.circ(c, 286, 290, 4, '#ffd94d');
    c.beginPath(); c.arc(272, 268, 10, 0, Math.PI * 2);              // wreath
    c.strokeStyle = '#2f7d46'; c.lineWidth = 6; c.stroke();
    h.circ(c, 264, 261, 3, '#e2543e'); h.circ(c, 280, 262, 3, '#e2543e'); h.circ(c, 272, 277, 3, '#ffd94d');
    h.box(c, 240, 322, 64, 8, '#8a8f96', 3);                         // step
    h.cat(c, 322, 324, 0.85, '#e8913d', '#2e7fc4');                  // cat on the porch
    // woodpile + stump with axe
    for (let r = 0; r < 3; r++) for (let i = 0; i < 4 - (r === 2 ? 1 : 0); i++) {
      h.circ(c, 118 + i * 17 + r * 6, 314 - r * 15, 8, '#c99a63');
      c.strokeStyle = '#8a5f36'; c.lineWidth = 2;
      c.beginPath(); c.arc(118 + i * 17 + r * 6, 314 - r * 15, 8, 0, Math.PI * 2); c.stroke();
      h.circ(c, 118 + i * 17 + r * 6, 314 - r * 15, 3, '#a97a48');
    }
    h.box(c, 398, 300, 30, 24, '#a97a48', 4);
    h.line(c, 414, 302, 432, 276, '#7c5230', 5);
    h.tri(c, 424, 272, 442, 280, 428, 292, '#9fb2c4');
    // beehive + watering can
    h.ell(c, 66, 306, 20, 13, '#f2c14e'); h.ell(c, 66, 292, 16, 11, '#f6cf6b'); h.ell(c, 66, 280, 11, 8, '#f2c14e');
    h.circ(c, 66, 306, 4, '#7a5a1e');
    h.box(c, 442, 306, 30, 20, '#37b6a2', 5);
    h.line(c, 442, 312, 424, 300, '#2a8a7a', 5); h.circ(c, 422, 299, 5, '#2a8a7a');
    c.beginPath(); c.arc(457, 306, 11, Math.PI, Math.PI * 2);
    c.strokeStyle = '#2a8a7a'; c.lineWidth = 4; c.stroke();
    // clothesline from cabin to a pole
    h.box(c, 96, 232, 6, 92, '#7c5230', 3);
    c.beginPath(); c.moveTo(99, 238); c.quadraticCurveTo(138, 252, 176, 240);
    c.strokeStyle = 'rgba(70,60,50,.75)'; c.lineWidth = 2; c.stroke();
    h.box(c, 112, 244, 20, 26, '#5b84c4', 3); h.box(c, 140, 247, 18, 22, '#ef8fb5', 3);
    h.line(c, 112, 254, 132, 254, 'rgba(255,255,255,.7)', 3);
    // big tree on the right with a bird (diff 6: bird gone in B)
    h.tree(c, 498, 348, 1.25, '#3f9e57');
    h.line(c, 492, 282, 446, 222, '#7a4b28', 7);
    h.circ(c, 452, 214, 20, '#46a862'); h.circ(c, 432, 228, 15, '#3f9e57');
    if (v === 0) {
      h.ell(c, 450, 208, 13, 9, '#5b84c4');
      h.circ(c, 461, 200, 7.5, '#6f9ad4');
      h.tri(c, 467, 200, 476, 203, 467, 205, '#f28c28');
      h.tri(c, 438, 210, 424, 220, 440, 218, '#3d639e');
      h.ell(c, 449, 209, 7, 4.5, '#3d639e');
      h.circ(c, 463, 198, 1.8, '#16233c');
      h.line(c, 448, 216, 448, 222, '#7a5a1e', 2); h.line(c, 454, 216, 454, 222, '#7a5a1e', 2);
    }
    // ---- fence with a gate ----
    const picket = function (x) {
      h.box(c, x - 6, 340, 12, 40, '#e8dcc0', 2);
      h.tri(c, x - 6, 342, x + 6, 342, x, 330, '#e8dcc0');
    };
    for (let x = 24; x <= 540; x += 26) {
      if (x > 238 && x < 330) continue;                 // gate opening
      if (v === 1 && x === 102) continue;               // diff 4: one picket missing in B
      picket(x);
    }
    h.box(c, 8, 350, 232, 7, '#d9c9a4', 3); h.box(c, 328, 350, 224, 7, '#d9c9a4', 3);
    h.box(c, 8, 368, 232, 7, '#d9c9a4', 3); h.box(c, 328, 368, 224, 7, '#d9c9a4', 3);
    h.box(c, 240, 336, 88, 46, 'rgba(0,0,0,0)', 0);
    h.box(c, 244, 340, 10, 42, '#c9b183', 3); h.box(c, 314, 340, 10, 42, '#c9b183', 3);
    h.line(c, 254, 344, 314, 378, '#c9b183', 6); h.line(c, 254, 378, 314, 344, '#c9b183', 6);
    h.sign(c, 252, 346, 64, 24, '#5d7d4a', v === 0 ? 'PINE 4' : 'PINE 9', '#fff8e6', 15); // diff 3
    // garden beds in front of the fence
    h.ell(c, 96, 404, 92, 17, '#6e4a2c'); h.ell(c, 468, 404, 88, 17, '#6e4a2c');
    const blooms = [[34, '#e2543e'], [56, '#ffd94d'], [102, '#ef8fb5'], [126, '#b48ce8'], [150, '#e2543e'],
                    [404, '#ffd94d'], [428, '#ef8fb5'], [452, '#e2543e'], [500, '#b48ce8'], [524, '#ffd94d']];
    blooms.forEach(function (b, i) { h.flower(c, b[0], 406 - (i % 2) * 6, 0.95, b[1]); });
    if (v === 0) h.flower(c, 78, 402, 1.05, '#ef5f9e');   // diff 5: pink flower gone in B
    h.flower(c, 476, 400, 1.0, '#ef8fb5');
    // stepping stones (diff 7: one stone sits on the other side)
    h.ell(c, 272, 390, 26, 8, '#b9c2cc');
    h.ell(c, v === 0 ? 238 : 302, 404, 28, 9, '#aab6c2');
    h.ell(c, 274, 416, 30, 8, '#b9c2cc');
    h.ell(c, 250, 404, 0, 0, 'rgba(0,0,0,0)');
  },
});
