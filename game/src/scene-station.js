// Scene 3 — Night Train Station. variant 0 = picture A, variant 1 = picture B.
'use strict';
LL.scenes.push({
  id: 'station', name: 'Night Station', sub: 'The last train home, under the stars',
  diffs: [
    { x: 86, y: 56, r: 27, label: 'a bright star' },
    { x: 165, y: 148, r: 34, label: 'the hands of the station clock' },
    { x: 238, y: 237, r: 34, label: 'the departure time on the sign' },
    { x: 322, y: 260, r: 30, label: 'the platform lamp' },
    { x: 452, y: 254, r: 30, label: 'a passenger in the train window' },
    { x: 136, y: 338, r: 27, label: 'the book left on the bench' },
    { x: 224, y: 378, r: 32, label: 'the stripe on the suitcase' },
  ],
  paint: function (c, v) {
    const h = LL.h;
    h.sky(c, '#101d38', '#1d3358', '#2c4a73', 330);
    // stars (deterministic)
    for (let i = 0; i < 70; i++) {
      const sx = 8 + h.rnd(i * 11 + 5) * 544, sy = 8 + h.rnd(i * 13 + 6) * 150;
      h.circ(c, sx, sy, h.rnd(i + 40) > 0.8 ? 2.2 : 1.3, 'rgba(255,248,220,.9)');
    }
    if (v === 0) { // diff 1: one bright four-point star, gone in B
      h.text(c, '✦', 86, 56, 30, '#ffeeb0');
    }
    // moon with a sleepy face
    h.circ(c, 492, 58, 27, '#f7ecc8');
    h.circ(c, 480, 50, 23, '#16294a');
    h.circ(c, 500, 66, 3, 'rgba(190,170,120,.6)');
    // far rooftops silhouette
    c.fillStyle = '#16263f';
    c.beginPath(); c.moveTo(0, 210);
    const roofs = [[0, 176], [52, 176], [76, 156], [104, 176], [150, 176], [150, 210], [560, 210], [560, 186], [500, 186], [470, 164], [436, 186], [380, 186], [380, 210]];
    roofs.forEach(function (p) { c.lineTo(p[0], p[1]); });
    c.closePath(); c.fill();
    for (let i = 0; i < 9; i++) h.box(c, 16 + i * 62, 190 - (i % 3) * 6, 9, 12, i % 2 ? '#ffd97a' : '#3d5a80', 1);

    // ---- station building ----
    h.box(c, 42, 196, 246, 140, '#7a4a52', 4);
    for (let i = 0; i < 7; i++) h.line(c, 42, 214 + i * 18, 288, 214 + i * 18, 'rgba(70,35,42,.5)', 2);
    h.tri(c, 28, 200, 302, 200, 165, 128, '#3a3f5c');               // roof
    h.tri(c, 28, 200, 302, 200, 165, 142, '#484e70');
    h.box(c, 132, 112, 66, 62, '#8a5560', 4);                        // clock gable
    h.tri(c, 124, 114, 206, 114, 165, 84, '#3a3f5c');
    h.circ(c, 165, 148, 27, '#fff6dd');                              // clock face
    c.strokeStyle = '#2c3350'; c.lineWidth = 4;
    c.beginPath(); c.arc(165, 148, 27, 0, Math.PI * 2); c.stroke();
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      h.line(c, 165 + Math.sin(a) * 21, 148 - Math.cos(a) * 21,
               165 + Math.sin(a) * 24.5, 148 - Math.cos(a) * 24.5, '#2c3350', i % 3 ? 1.6 : 3);
    }
    // diff 2: 8:20 in A, 8:35 in B (minute hand moves)
    const minA = (v === 0 ? 20 : 35) / 60 * Math.PI * 2;
    const hourA = (8.4 / 12) * Math.PI * 2;
    h.line(c, 165, 148, 165 + Math.sin(hourA) * 13, 148 - Math.cos(hourA) * 13, '#2c3350', 4.4);
    h.line(c, 165, 148, 165 + Math.sin(minA) * 20, 148 - Math.cos(minA) * 20, '#c0392b', 3.2);
    h.circ(c, 165, 148, 3.4, '#2c3350');
    // departure sign (diff 3: the minutes change)
    h.sign(c, 58, 222, 214, 30, '#1d3358', v === 0 ? 'NORTHBOUND  9:40' : 'NORTHBOUND  9:46', '#ffe9b0', 17.5);
    // arched doorway with warm light
    h.box(c, 140, 268, 50, 68, '#ffd97a', 20);
    h.box(c, 146, 274, 38, 62, '#f4b95c', 16);
    h.line(c, 165, 274, 165, 336, '#8a5a20', 3);
    h.window_(c, 66, 272, 40, 46, true, '#e8dcc0');
    h.window_(c, 224, 272, 40, 46, true, '#e8dcc0');
    // timetable board + hanging baskets
    h.box(c, 112, 272, 22, 34, '#f4ead2', 2);
    for (let i = 0; i < 5; i++) h.line(c, 115, 278 + i * 6, 131, 278 + i * 6, '#7a8aa0', 2);
    h.ell(c, 86, 262, 16, 8, '#2f7d46'); h.circ(c, 78, 256, 4, '#ef8fb5'); h.circ(c, 94, 255, 4, '#e2543e');
    h.ell(c, 244, 262, 16, 8, '#2f7d46'); h.circ(c, 236, 256, 4, '#ffd94d'); h.circ(c, 252, 255, 4, '#ef8fb5');

    // ---- train ----
    h.box(c, 344, 208, 204, 112, '#2e6e8e', 16);
    h.box(c, 344, 208, 204, 20, '#3d8ab0', 10);
    h.box(c, 344, 292, 204, 12, '#ffd94d', 3);                       // yellow stripe
    h.box(c, 344, 304, 204, 16, '#224e66', 6);
    const winX = [362, 402, 442, 482];
    winX.forEach(function (wx, i) {
      h.box(c, wx, 236, 32, 38, '#ffe9b0', 7);
      c.strokeStyle = '#1c4258'; c.lineWidth = 3; h.rr(c, wx, 236, 32, 38, 7); c.stroke();
      if (i === 0) { h.circ(c, wx + 16, 256, 8, '#8a5a3a'); h.box(c, wx + 6, 262, 20, 12, '#5b4a8a', 5); }
      if (i === 1) { h.box(c, wx + 7, 246, 18, 14, '#c9d8e8', 2); h.line(c, wx + 16, 246, wx + 16, 260, '#8aa4bc', 2); } // newspaper
      if (i === 3) { h.circ(c, wx + 16, 258, 8, '#f2c49b'); h.box(c, wx + 6, 264, 20, 10, '#c0392b', 5); h.box(c, wx + 8, 244, 16, 7, '#37506e', 3); }
    });
    if (v === 0) { // diff 5: passenger reading in the third window, gone in B
      h.circ(c, 458, 254, 8.5, '#c98a5e');
      h.box(c, 448, 261, 20, 13, '#2f7d5a', 5);
      h.box(c, 446, 262, 11, 13, '#fff6dd', 2); h.box(c, 459, 262, 11, 13, '#f4ead2', 2);
    }
    h.box(c, 518, 232, 24, 72, '#27607e', 8);                        // door
    h.box(c, 522, 238, 16, 30, '#ffe9b0', 5);
    h.line(c, 530, 238, 530, 304, '#1c4258', 2.4);
    h.circ(c, 542, 312, 6, '#ffeeb0');                              // headlight glow dot
    h.circ(c, 384, 326, 13, '#26303e'); h.circ(c, 384, 326, 6, '#8aa4bc');
    h.circ(c, 496, 326, 13, '#26303e'); h.circ(c, 496, 326, 6, '#8aa4bc');
    h.text(c, 'LANTERN LINE', 446, 220, 12.5, '#dff2fb');

    // ---- platform ----
    c.fillStyle = '#5a6478'; c.fillRect(0, 336, 560, 44);
    h.box(c, 0, 336, 560, 7, '#ffd94d', 0);                          // safety line
    for (let i = 0; i < 10; i++) h.line(c, i * 62, 343, i * 62 + 30, 380, 'rgba(30,38,54,.35)', 2);
    c.fillStyle = '#39415a'; c.fillRect(0, 380, 560, 40);            // track bed
    for (let i = 0; i < 14; i++) h.box(c, 8 + i * 40, 392, 26, 7, '#54432f', 2);
    h.line(c, 0, 390, 560, 390, '#c9d4e2', 3.4);
    h.line(c, 0, 404, 560, 404, '#c9d4e2', 3.4);
    // puddle with lamp reflection
    h.ell(c, 300, 366, 44, 7, 'rgba(140,190,230,.5)');
    h.ell(c, 292, 365, 16, 3, 'rgba(255,233,176,.75)');
    // lamps (diff 4: the middle lamp is dark in B)
    h.lamp(c, 30, 372, 1.0, true);
    h.lamp(c, 322, 372, 1.0, v === 0);
    // bench with a book (diff 6: book gone in B)
    h.box(c, 58, 330, 122, 9, '#8a5a34', 4);
    h.box(c, 58, 316, 122, 8, '#9c6a3d', 4);
    h.box(c, 64, 339, 9, 26, '#3a3f5c', 3); h.box(c, 166, 339, 9, 26, '#3a3f5c', 3);
    h.box(c, 64, 316, 8, 24, '#3a3f5c', 3); h.box(c, 166, 316, 8, 24, '#3a3f5c', 3);
    if (v === 0) {
      h.box(c, 120, 322, 30, 9, '#c0392b', 2);
      h.box(c, 123, 319, 24, 5, '#fff6dd', 2);
      h.line(c, 135, 319, 135, 331, '#8a2a20', 2);
    }
    h.cat(c, 92, 330, 0.8, '#4a4a5e', '#e2543e');                    // cat asleep on bench
    // suitcase (diff 7: its cream stripe is gone in B)
    h.box(c, 198, 354, 54, 40, '#8a4b2a', 7);
    if (v === 0) h.box(c, 198, 368, 54, 9, '#f4ead2', 2);
    h.line(c, 212, 354, 212, 394, 'rgba(60,32,16,.65)', 3);
    h.line(c, 238, 354, 238, 394, 'rgba(60,32,16,.65)', 3);
    c.beginPath(); c.arc(225, 354, 12, Math.PI, Math.PI * 2);
    c.strokeStyle = '#5d3418'; c.lineWidth = 4; c.stroke();
    h.box(c, 216, 360, 18, 11, '#ffd94d', 2);                        // luggage tag
    // waiting people
    h.person(c, 272, 372, 0.95, '#c0392b', '#2c3350', '#f2c49b', '#26303e');
    h.box(c, 252, 330, 16, 22, '#37506e', 5);                        // backpack
    h.person(c, 512, 374, 0.72, '#e8b93d', '#5b4a8a', '#c98a5e', '#2f7d5a');
    h.circ(c, 530, 344, 9, '#ef8fb5');                               // balloon
    h.line(c, 528, 352, 522, 366, 'rgba(255,255,255,.8)', 1.6);
  },
});
