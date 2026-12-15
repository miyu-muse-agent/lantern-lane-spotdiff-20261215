// Scene 1 — Seaside Market. variant 0 = picture A, variant 1 = picture B.
// Each numbered comment below is one of the 7 differences.
'use strict';
LL.scenes.push({
  id: 'market', name: 'Seaside Market', sub: 'Fish, oranges and gulls by the pier',
  diffs: [
    { x: 114, y: 211, r: 36, label: 'the number on the fish sign' },
    { x: 452, y: 64, r: 30, label: 'a gull in the sky' },
    { x: 435, y: 248, r: 40, label: 'the stripes on the teal awning' },
    { x: 294, y: 156, r: 28, label: 'the little flag on the sailboat' },
    { x: 502, y: 264, r: 27, label: 'an orange on the crate' },
    { x: 216, y: 270, r: 28, label: 'the lantern by the fish stall' },
    { x: 250, y: 384, r: 36, label: 'the blue bucket' },
  ],
  paint: function (c, v) {
    const h = LL.h;
    h.sky(c, '#7ec3ee', '#bfe6f7', '#eaf7fd', 300);
    h.sun(c, 62, 54, 26);
    h.cloud(c, 168, 46, 0.9); h.cloud(c, 330, 34, 0.7); h.cloud(c, 520, 108, 0.62);
    h.bird(c, 382, 46, 1); h.bird(c, 508, 96, 0.8);
    if (v === 0) h.bird(c, 452, 64, 1.05);              // diff 2: gull gone in B
    // distant headland + lighthouse
    c.fillStyle = '#6fae8e';
    c.beginPath(); c.moveTo(0, 152); c.quadraticCurveTo(70, 104, 150, 150); c.lineTo(150, 156); c.lineTo(0, 156); c.closePath(); c.fill();
    h.box(c, 26, 96, 20, 52, '#f6f1e4', 3);
    h.box(c, 26, 108, 20, 10, '#d9534f', 0); h.box(c, 26, 128, 20, 10, '#d9534f', 0);
    h.tri(c, 22, 96, 50, 96, 36, 82, '#37506e');
    h.circ(c, 36, 102, 4, '#ffe49a');
    // sea
    const sea = c.createLinearGradient(0, 150, 0, 300);
    sea.addColorStop(0, '#3d8fc4'); sea.addColorStop(1, '#79c2dd');
    c.fillStyle = sea; c.fillRect(0, 150, 560, 150);
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2.4; c.lineCap = 'round';
    for (let i = 0; i < 26; i++) {
      const wx = 14 + h.rnd(i * 3 + 1) * 532, wy = 162 + h.rnd(i * 7 + 2) * 118;
      c.beginPath(); c.arc(wx, wy, 9, Math.PI * 1.12, Math.PI * 1.88); c.stroke();
    }
    // sailboat in the middle distance
    h.line(c, 278, 214, 278, 150, '#6b4a2a', 4);
    h.tri(c, 282, 156, 282, 206, 316, 206, '#ffffff');
    h.tri(c, 274, 164, 274, 206, 248, 206, '#ffd9d2');
    if (v === 0) h.tri(c, 278, 150, 278, 162, 298, 156, '#e2543e'); // diff 4: flag gone in B
    c.fillStyle = '#a8542f';
    c.beginPath(); c.moveTo(240, 214); c.lineTo(322, 214); c.lineTo(306, 232); c.lineTo(256, 232); c.closePath(); c.fill();
    h.box(c, 240, 210, 82, 6, '#7c3d20', 3);
    // small rowboat, right
    c.fillStyle = '#2e7d8c';
    c.beginPath(); c.moveTo(452, 196); c.lineTo(512, 196); c.lineTo(498, 210); c.lineTo(464, 210); c.closePath(); c.fill();
    h.line(c, 482, 196, 506, 178, '#6b4a2a', 3.4);
    h.circ(c, 478, 188, 7, '#f2c49b'); h.box(c, 470, 194, 16, 8, '#e8b93d', 3);
    // boardwalk
    c.fillStyle = '#d9b382'; c.fillRect(0, 298, 560, 122);
    for (let i = 0; i < 9; i++) h.line(c, 0, 310 + i * 14, 560, 310 + i * 14, 'rgba(150,105,60,.45)', 2);
    for (let i = 0; i < 12; i++) h.line(c, i * 50 + (i % 2) * 18, 298, i * 50 + (i % 2) * 18, 420, 'rgba(150,105,60,.3)', 2);
    // bunting between the stalls
    h.bunting(c, 208, 196, 352, 196, 34, ['#e2543e', '#ffd94d', '#37b6a2', '#5b84c4', '#ef8fb5']);

    // ---- left stall: fish ----
    h.box(c, 40, 226, 9, 140, '#7c5230', 3); h.box(c, 196, 226, 9, 140, '#7c5230', 3);
    h.sign(c, 50, 196, 128, 30, '#27567d', v === 0 ? 'FISH · 12' : 'FISH · 17', '#ffeec4', 19); // diff 1
    h.awning(c, 30, 230, 184, 30, '#d9534f', '#fff4e0', 7);
    h.box(c, 36, 294, 176, 72, '#8a5a34', 5);
    h.box(c, 36, 294, 176, 14, '#a9713f', 5);
    for (let i = 0; i < 4; i++) h.line(c, 58 + i * 42, 312, 58 + i * 42, 362, 'rgba(70,42,18,.5)', 2.4);
    // fish on ice
    h.box(c, 50, 268, 92, 26, '#dceef5', 6);
    for (let i = 0; i < 3; i++) {
      const fx = 68 + i * 30, fy = 280;
      h.ell(c, fx, fy, 15, 7, i % 2 ? '#9fc6d8' : '#7fb2c9');
      h.tri(c, fx + 13, fy, fx + 23, fy - 7, fx + 23, fy + 7, '#5d92ad');
      h.circ(c, fx - 9, fy - 2, 2, '#26303e');
    }
    h.crate(c, 150, 262, 54, 32);
    h.circ(c, 164, 260, 9, '#f28c4b'); h.circ(c, 184, 260, 9, '#e2543e'); h.circ(c, 174, 250, 9, '#f6b352');
    // hanging lantern on the right post of the fish stall
    h.line(c, 205, 244, 216, 254, '#4a3826', 2.4);
    if (v === 0) { // diff 6: lit in A, dark in B
      const g = c.createRadialGradient(216, 270, 2, 216, 270, 34);
      g.addColorStop(0, 'rgba(255,224,150,.95)'); g.addColorStop(1, 'rgba(255,224,150,0)');
      c.fillStyle = g; c.beginPath(); c.arc(216, 270, 34, 0, Math.PI * 2); c.fill();
    }
    h.box(c, 207, 256, 18, 26, v === 0 ? '#ffe49a' : '#93a7ba', 6);
    h.box(c, 204, 252, 24, 6, '#37506e', 3); h.box(c, 204, 280, 24, 5, '#37506e', 2);

    // ---- right stall: oranges ----
    h.box(c, 354, 226, 9, 140, '#7c5230', 3); h.box(c, 516, 226, 9, 140, '#7c5230', 3);
    h.sign(c, 382, 196, 128, 30, '#1f6e5e', 'ORANGES', '#ffeec4', 19);
    h.awning(c, 342, 230, 190, 30, '#1f9e8c', '#fff4e0', v === 0 ? 8 : 9); // diff 3
    h.box(c, 348, 294, 180, 72, '#8a5a34', 5);
    h.box(c, 348, 294, 180, 14, '#a9713f', 5);
    for (let i = 0; i < 4; i++) h.line(c, 372 + i * 42, 312, 372 + i * 42, 362, 'rgba(70,42,18,.5)', 2.4);
    h.crate(c, 362, 264, 66, 30);
    const oranges = [[376, 262], [394, 262], [412, 262], [385, 248], [403, 248]];
    oranges.forEach(function (p) { h.circ(c, p[0], p[1], 9.5, '#f28c28'); h.circ(c, p[0] - 3, p[1] - 3, 3, '#ffb35c'); });
    h.crate(c, 446, 264, 72, 30);
    const oranges2 = [[460, 262], [480, 262], [470, 248]];
    oranges2.forEach(function (p) { h.circ(c, p[0], p[1], 9.5, '#f28c28'); h.circ(c, p[0] - 3, p[1] - 3, 3, '#ffb35c'); });
    if (v === 0) { h.circ(c, 502, 264, 9.5, '#f28c28'); h.circ(c, 499, 261, 3, '#ffb35c'); } // diff 5
    // price tags
    h.box(c, 386, 282, 30, 16, '#fff8e6', 3); h.text(c, '3 for 2', 401, 290, 10.5, '#7a4413');
    h.box(c, 472, 282, 30, 16, '#fff8e6', 3); h.text(c, 'sweet!', 487, 290, 10.5, '#7a4413');

    // people + foreground
    h.person(c, 104, 402, 0.92, '#e8b93d', '#37506e', '#f2c49b', '#27567d');
    h.person(c, 452, 404, 0.95, '#ef8fb5', '#5b4a8a', '#c98a5e', '#3a2a14');
    h.person(c, 308, 398, 0.78, '#37b6a2', '#8a4b2a', '#f2c49b', '#d9534f');
    // diff 7: the blue bucket sits in a different spot
    const bx = v === 0 ? 236 : 264;
    c.fillStyle = '#2e7fc4';
    c.beginPath(); c.moveTo(bx - 15, 372); c.lineTo(bx + 15, 372); c.lineTo(bx + 11, 400); c.lineTo(bx - 11, 400); c.closePath(); c.fill();
    h.box(c, bx - 16, 366, 32, 8, '#1f5f96', 3);
    c.beginPath(); c.arc(bx, 368, 15, Math.PI, Math.PI * 2);
    c.strokeStyle = '#1f5f96'; c.lineWidth = 3; c.stroke();
    h.tri(c, bx + 2, 366, bx + 14, 352, bx + 16, 368, '#7fb2c9'); // fish tail poking out
    // gull standing on a crate, shells, barrel
    h.crate(c, 16, 378, 52, 34);
    h.ell(c, 42, 366, 15, 9, '#ffffff'); h.circ(c, 56, 358, 7, '#ffffff');
    h.tri(c, 62, 358, 72, 361, 62, 363, '#f28c28'); h.circ(c, 58, 356, 1.8, '#26303e');
    h.line(c, 40, 374, 40, 380, '#f28c28', 2.4); h.line(c, 47, 374, 47, 380, '#f28c28', 2.4);
    h.box(c, 520, 366, 34, 46, '#9c6a3d', 8);
    h.line(c, 520, 378, 554, 378, '#6e4525', 3); h.line(c, 520, 398, 554, 398, '#6e4525', 3);
    h.ell(c, 168, 410, 10, 5, '#f6d9c8'); h.ell(c, 392, 412, 9, 5, '#f2c4d4');
    h.text(c, '★', 540, 330, 16, '#e8873a');
  },
});
