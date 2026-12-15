// Lantern Lane — Spot the Difference. Game logic, input, HUD and shot modes.
// makefun anchor 34f8e1935cebf3e9c284588ca647959cd6d90bc0 round 34837061
// Original game: four hand-drawn-in-code scenes, seven differences in each.
// Click either picture; a ring marks the difference on BOTH pictures.
'use strict';
(function () {
  const W = 560, H = 420;
  const $ = function (id) { return document.getElementById(id); };
  const canvases = [$('cv0'), $('cv1')];
  const ctxs = canvases.map(function (cv) { return cv.getContext('2d'); });
  const params = new URLSearchParams(location.search);
  const shot = params.get('shot');           // deterministic screenshot modes
  const CHEERS = ['Well spotted!', 'Sharp eyes!', 'There it is!', 'Lovely — keep going!',
                  'You found one!', 'Nice and careful!', 'That was a sneaky one!'];

  const S = {
    scene: 0, found: new Set(), misses: 0, totalMisses: 0, hints: 3,
    score: 0, snapScore: 0, snapMisses: 0, time: 0, totalTime: 0,
    mode: 'start',            // start | play | pause | complete | results
    completed: new Set(), cursor: { panel: 0, x: 280, y: 210, show: false },
    hintFx: null, wrongFx: null, sparkles: [], startedAt: 0,
  };

  function scene() { return LL.scenes[S.scene]; }
  function fmt(sec) {
    sec = Math.max(0, Math.floor(sec));
    return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
  }
  function say(msg) { $('message').textContent = msg; }

  // ---------- HUD ----------
  function buildDots() {
    const dots = $('dots'); dots.innerHTML = '';
    scene().diffs.forEach(function (_, i) {
      const d = document.createElement('i');
      d.textContent = '✓';
      if (S.found.has(i)) d.className = 'on';
      dots.appendChild(d);
    });
    const sd = $('sceneDots'); sd.innerHTML = '';
    LL.scenes.forEach(function (sc, i) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = (S.completed.has(i) ? '✓ ' : '') + (i + 1) + '. ' + sc.name;
      b.className = (i === S.scene ? 'now' : '') + (S.completed.has(i) ? ' done' : '');
      b.addEventListener('click', function () { LL.audio.click(); startScene(i, true); });
      sd.appendChild(b);
    });
  }
  function hud() {
    const total = scene().diffs.length, got = S.found.size;
    $('sceneName').textContent = scene().name;
    $('sceneSub').textContent = 'Scene ' + (S.scene + 1) + ' of ' + LL.scenes.length + ' · ' + scene().sub;
    $('foundCount').textContent = got + ' of ' + total + ' found';
    $('remainCount').textContent = (total - got) + ' remain';
    $('timer').textContent = fmt(S.time);
    $('score').textContent = S.score;
    $('misses').textContent = S.misses;
    $('hintsLeft').textContent = '(' + S.hints + ' left)';
    $('btnHint').disabled = S.hints <= 0 || S.mode !== 'play';
    $('btnPause').textContent = S.mode === 'pause' ? '▶ Resume' : '⏸ Pause';
    buildDots();
  }

  // ---------- overlay card ----------
  function showCard(art, title, text, stats, buttons) {
    $('cardArt').textContent = art;
    $('cardTitle').textContent = title;
    $('cardText').textContent = text;
    const box = $('cardStats'); box.innerHTML = '';
    (stats || []).forEach(function (pair) {
      const d = document.createElement('div'); d.className = 'box';
      d.innerHTML = '<span></span><strong></strong>';
      d.querySelector('span').textContent = pair[0];
      d.querySelector('strong').textContent = pair[1];
      box.appendChild(d);
    });
    const bb = $('cardButtons'); bb.innerHTML = '';
    (buttons || []).forEach(function (btn, i) {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = btn[0];
      if (i > 0) b.className = 'alt';
      b.addEventListener('click', btn[1]);
      bb.appendChild(b);
      if (i === 0) setTimeout(function () { b.focus(); }, 30);
    });
    $('overlay').hidden = false;
  }
  function hideCard() { $('overlay').hidden = true; }
  function confetti() {
    const host = $('confetti'); host.innerHTML = '';
    const cols = ['#ffd94d', '#37c978', '#ef8fb5', '#5b84c4', '#e8873a', '#b48ce8'];
    for (let i = 0; i < 70; i++) {
      const p = document.createElement('i');
      p.style.left = (LL.h.rnd(i * 3 + 1) * 100) + '%';
      p.style.background = cols[i % cols.length];
      p.style.animationDuration = (1.6 + LL.h.rnd(i * 7) * 1.6) + 's';
      p.style.animationDelay = (LL.h.rnd(i * 5) * 0.5) + 's';
      host.appendChild(p);
    }
    setTimeout(function () { host.innerHTML = ''; }, 4200);
  }

  // ---------- scene flow ----------
  function startScene(i, keepScore) {
    S.scene = ((i % LL.scenes.length) + LL.scenes.length) % LL.scenes.length;
    S.found = new Set(); S.misses = 0; S.hints = 3; S.time = 0;
    S.hintFx = null; S.wrongFx = null; S.sparkles = [];
    if (!keepScore) { S.score = 0; S.totalMisses = 0; S.totalTime = 0; S.completed = new Set(); }
    S.snapScore = S.score; S.snapMisses = S.totalMisses;
    S.mode = 'play'; hideCard();
    say('Scene ' + (S.scene + 1) + ': ' + scene().name + ' — find all ' + scene().diffs.length + ' differences!');
    hud();
  }
  function restartScene() {
    S.score = S.snapScore; S.totalMisses = S.snapMisses;
    const i = S.scene; startScene(i, true);
    S.score = S.snapScore; hud();
    say('Fresh start on ' + scene().name + '. The differences are in the same places — trust your eyes!');
  }
  function completeScene() {
    S.mode = 'complete';
    S.completed.add(S.scene);
    S.totalTime += S.time;
    const timeBonus = Math.max(0, 300 - Math.floor(S.time) * 2);
    const tidyBonus = S.misses === 0 ? 150 : S.misses <= 2 ? 75 : 0;
    S.score += timeBonus + tidyBonus;
    LL.audio.complete(); confetti(); hud();
    say('Scene complete — all ' + scene().diffs.length + ' differences found in ' + scene().name + '!');
    const last = S.scene === LL.scenes.length - 1;
    const stats = [['Time', fmt(S.time)], ['Misses', String(S.misses)],
                   ['Bonus', '+' + (timeBonus + tidyBonus)], ['Score', String(S.score)]];
    if (last) {
      setTimeout(showResults, shot ? 0 : 900);
      showCard('🎉', 'Scene complete!', 'Every difference in ' + scene().name + ' found. Let us see your final results…',
        stats, [['See results →', showResults]]);
    } else {
      showCard('🎉', 'Scene complete!',
        'Every difference in ' + scene().name + ' found. Next stop: ' + LL.scenes[S.scene + 1].name + '.',
        stats,
        [['Next scene →', function () { LL.audio.click(); startScene(S.scene + 1, true); }],
         ['Replay this scene', function () { restartScene(); }]]);
    }
  }
  function showResults() {
    S.mode = 'results';
    const totalDiffs = LL.scenes.reduce(function (a, s) { return a + s.diffs.length; }, 0);
    const guesses = totalDiffs + S.totalMisses;
    const acc = guesses ? Math.round(100 * totalDiffs / guesses) : 100;
    const grade = acc >= 92 ? 'S — Lantern Master!' : acc >= 80 ? 'A — Sharp-eyed!' :
                  acc >= 65 ? 'B — Keen observer' : 'C — Warming up';
    confetti(); hud();
    showCard('🏮', 'You lit every lantern!',
      'All ' + LL.scenes.length + ' scenes explored and ' + totalDiffs + ' differences found. Grade: ' + grade,
      [['Final score', String(S.score)], ['Accuracy', acc + '%'],
       ['Total time', fmt(S.totalTime)], ['Misses', String(S.totalMisses)]],
      [['▶ Play again', function () { LL.audio.click(); startScene(0, false); }],
       ['Look at the scenes', function () { hideCard(); S.mode = 'play'; say('Pick any scene above to play it again.'); hud(); }]]);
  }
  function showStart() {
    S.mode = 'start';
    showCard('🏮', 'Lantern Lane',
      'Four cosy pictures, each shown twice — with 7 sneaky differences hiding between them. ' +
      'Click a difference on either picture to ring it on both. Wrong clicks cost 25 points; ' +
      'you get 3 hints per scene. Find all 28 differences!',
      [['Scenes', '4'], ['Differences', '7 each'], ['Hints', '3 / scene']],
      [['▶ Start playing', function () { LL.audio.click(); startScene(S.scene, true); }]]);
    hud();
  }
  function pauseToggle() {
    if (S.mode === 'play') {
      S.mode = 'pause';
      showCard('⏸', 'Paused', 'Take a breath. The pictures will wait for you.',
        [['Found', S.found.size + ' of ' + scene().diffs.length], ['Time', fmt(S.time)]],
        [['▶ Keep playing', pauseToggle], ['↺ Restart scene', restartScene]]);
    } else if (S.mode === 'pause') {
      S.mode = 'play'; hideCard(); say('Back to it — ' + (scene().diffs.length - S.found.size) + ' to go!');
    }
    hud();
  }

  // ---------- guessing ----------
  function guess(x, y, panel) {
    if (S.mode !== 'play') return;
    const diffs = scene().diffs;
    let best = -1, bestD = 1e9;
    diffs.forEach(function (d, i) {
      const dist = Math.hypot(x - d.x, y - d.y);
      if (dist < bestD) { bestD = dist; best = i; }
    });
    if (best >= 0 && bestD <= diffs[best].r + 12) {
      if (S.found.has(best)) { say('That one is already ringed — ' + diffs[best].label + '.'); return; }
      S.found.add(best);
      S.score += 120;
      S.hintFx = null;
      LL.audio.found(S.found.size);
      [0, 1].forEach(function (p) {
        for (let i = 0; i < 14; i++) {
          const a = (i / 14) * Math.PI * 2;
          S.sparkles.push({ panel: p, x: diffs[best].x, y: diffs[best].y,
            vx: Math.cos(a) * (0.6 + LL.h.rnd(i + best) * 1.3),
            vy: Math.sin(a) * (0.6 + LL.h.rnd(i * 3 + best) * 1.3) - 0.5, life: 1 });
        }
      });
      const left = diffs.length - S.found.size;
      say(CHEERS[(S.found.size - 1) % CHEERS.length] + ' It was ' + diffs[best].label +
          (left ? ' — ' + left + ' remain.' : ' — that is all of them!'));
      hud();
      if (left === 0) setTimeout(completeScene, shot ? 0 : 750);
    } else {
      S.misses++; S.totalMisses++;
      S.score = Math.max(0, S.score - 25);
      S.wrongFx = { panel: panel, x: x, y: y, until: performance.now() + 650 };
      LL.audio.wrong();
      const fig = $('panel' + panel);
      fig.classList.remove('shake'); void fig.offsetWidth; fig.classList.add('shake');
      say('Not there — that bit is the same in both. (−25 points)');
      hud();
    }
  }
  function useHint() {
    if (S.mode !== 'play') return;
    const open = scene().diffs.map(function (d, i) { return i; })
      .filter(function (i) { return !S.found.has(i); });
    if (!open.length) return;
    if (S.hints <= 0) { say('No hints left in this scene — you have got this!'); return; }
    S.hints--;
    S.score = Math.max(0, S.score - 40);
    const pick = open[Math.floor(Math.random() * open.length)];
    S.hintFx = { idx: pick, until: performance.now() + 3000 };
    const d = scene().diffs[pick];
    const where = (d.y < H / 3 ? 'top' : d.y > 2 * H / 3 ? 'bottom' : 'middle') + '-' +
                  (d.x < W / 3 ? 'left' : d.x > 2 * W / 3 ? 'right' : 'centre');
    LL.audio.hint();
    say('Hint: look in the ' + where + ' of the picture… (−40 points)');
    hud();
  }

  // ---------- drawing ----------
  function drawPanel(p, now) {
    const c = ctxs[p];
    c.clearRect(0, 0, W, H);
    scene().paint(c, p);
    // hint pulse
    if (S.hintFx && (shot || now < S.hintFx.until)) {
      const d = scene().diffs[S.hintFx.idx];
      const phase = shot ? 0.45 : ((now / 700) % 1);
      [0, 0.5].forEach(function (off) {
        const t = (phase + off) % 1;
        c.beginPath(); c.arc(d.x, d.y, 26 + t * 58, 0, Math.PI * 2);
        c.strokeStyle = 'rgba(255,190,40,' + (0.95 * (1 - t)) + ')';
        c.lineWidth = 5; c.stroke();
      });
      c.beginPath(); c.arc(d.x, d.y, 24, 0, Math.PI * 2);
      c.strokeStyle = 'rgba(255,220,120,.9)'; c.lineWidth = 3;
      c.setLineDash([7, 6]); c.stroke(); c.setLineDash([]);
    }
    // found rings on both panels
    let n = 0;
    scene().diffs.forEach(function (d, i) {
      if (!S.found.has(i)) return;
      n++;
      c.beginPath(); c.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 7; c.stroke();
      c.beginPath(); c.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      c.strokeStyle = '#1db954'; c.lineWidth = 4; c.stroke();
      const bx = d.x + d.r * 0.72, by = d.y - d.r * 0.72;
      LL.h.circ(c, bx, by, 12, '#1db954');
      c.strokeStyle = '#fff'; c.lineWidth = 2.4;
      c.beginPath(); c.arc(bx, by, 12, 0, Math.PI * 2); c.stroke();
      LL.h.text(c, String(n), bx, by + 0.5, 14, '#fff');
    });
    // sparkles
    S.sparkles = S.sparkles.filter(function (s) { return s.life > 0; });
    S.sparkles.forEach(function (s) {
      if (s.panel !== p) return;
      LL.h.circ(c, s.x, s.y, 3.2 * s.life + 1, 'rgba(255,217,77,' + s.life + ')');
    });
    // wrong X
    if (S.wrongFx && S.wrongFx.panel === p && now < S.wrongFx.until) {
      const x = S.wrongFx.x, y = S.wrongFx.y;
      c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 8; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x - 13, y - 13); c.lineTo(x + 13, y + 13);
      c.moveTo(x + 13, y - 13); c.lineTo(x - 13, y + 13); c.stroke();
      c.strokeStyle = '#e23b3b'; c.lineWidth = 5;
      c.beginPath(); c.moveTo(x - 13, y - 13); c.lineTo(x + 13, y + 13);
      c.moveTo(x + 13, y - 13); c.lineTo(x - 13, y + 13); c.stroke();
    }
    // keyboard crosshair
    if (S.cursor.show && S.cursor.panel === p && S.mode === 'play') {
      const x = S.cursor.x, y = S.cursor.y;
      c.strokeStyle = 'rgba(20,30,50,.85)'; c.lineWidth = 5; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(x - 20, y); c.lineTo(x - 7, y); c.moveTo(x + 7, y); c.lineTo(x + 20, y);
      c.moveTo(x, y - 20); c.lineTo(x, y - 7); c.moveTo(x, y + 7); c.lineTo(x, y + 20);
      c.stroke();
      c.strokeStyle = '#ffd94d'; c.lineWidth = 2.6;
      c.beginPath();
      c.moveTo(x - 20, y); c.lineTo(x - 7, y); c.moveTo(x + 7, y); c.lineTo(x + 20, y);
      c.moveTo(x, y - 20); c.lineTo(x, y - 7); c.moveTo(x, y + 7); c.lineTo(x, y + 20);
      c.stroke();
      c.beginPath(); c.arc(x, y, 13, 0, Math.PI * 2);
      c.strokeStyle = 'rgba(255,217,77,.9)'; c.lineWidth = 2.4; c.stroke();
    }
  }
  let lastT = performance.now();
  function frame(now) {
    const dt = Math.min(0.1, (now - lastT) / 1000); lastT = now;
    if (S.mode === 'play' && !shot) {
      S.time += dt;
      if (Math.floor(S.time) !== Math.floor(S.time - dt)) $('timer').textContent = fmt(S.time);
    }
    S.sparkles.forEach(function (s) {
      s.x += s.vx; s.y += s.vy; s.vy += 0.03; s.life -= 0.022;
    });
    if (S.hintFx && !shot && now > S.hintFx.until) S.hintFx = null;
    drawPanel(0, now); drawPanel(1, now);
    requestAnimationFrame(frame);
  }

  // ---------- input ----------
  canvases.forEach(function (cv, p) {
    cv.addEventListener('pointerdown', function (ev) {
      const r = cv.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width * W;
      const y = (ev.clientY - r.top) / r.height * H;
      S.cursor.panel = p; S.cursor.x = x; S.cursor.y = y;
      guess(x, y, p);
    });
  });
  $('btnHint').addEventListener('click', useHint);
  $('btnPause').addEventListener('click', pauseToggle);
  $('btnRestart').addEventListener('click', function () { if (S.mode !== 'start') restartScene(); });
  $('btnMute').addEventListener('click', function () {
    const m = LL.audio.toggle();
    $('btnMute').textContent = m ? '🔇 Sound off' : '🔊 Sound on';
  });
  document.addEventListener('keydown', function (ev) {
    const k = ev.key;
    if (k === 'ArrowLeft' || k === 'ArrowRight' || k === 'ArrowUp' || k === 'ArrowDown') {
      ev.preventDefault();
      const step = ev.shiftKey ? 4 : 16;
      S.cursor.show = true;
      if (k === 'ArrowLeft') S.cursor.x -= step;
      if (k === 'ArrowRight') S.cursor.x += step;
      if (k === 'ArrowUp') S.cursor.y -= step;
      if (k === 'ArrowDown') S.cursor.y += step;
      S.cursor.x = Math.max(8, Math.min(W - 8, S.cursor.x));
      S.cursor.y = Math.max(8, Math.min(H - 8, S.cursor.y));
    } else if (k === 'Tab' || k === '[' || k === ']') {
      if (S.mode === 'play') {
        ev.preventDefault();
        S.cursor.panel = 1 - S.cursor.panel; S.cursor.show = true;
        say('Crosshair is on picture ' + (S.cursor.panel ? 'B' : 'A') + '.');
      }
    } else if ((k === 'Enter' || k === ' ') && S.mode === 'play' &&
               !/BUTTON/.test(document.activeElement.tagName)) {
      ev.preventDefault();
      S.cursor.show = true;
      guess(S.cursor.x, S.cursor.y, S.cursor.panel);
    } else if (k === 'h' || k === 'H') useHint();
    else if (k === 'm' || k === 'M') $('btnMute').click();
    else if (k === 'p' || k === 'P' || k === 'Escape') { if (S.mode === 'play' || S.mode === 'pause') pauseToggle(); }
    else if ((k === 'n' || k === 'N') && S.mode === 'complete') startScene(S.scene + 1, true);
    else if ((k === 'r' || k === 'R') && S.mode === 'play') restartScene();
  });

  // ---------- boot / shot modes ----------
  function boot() {
    const sceneParam = Math.max(1, Math.min(LL.scenes.length, parseInt(params.get('scene') || '1', 10) || 1));
    if (!shot) { S.scene = 0; hud(); showStart(); }
    else {
      startScene(sceneParam - 1, true);
      const foundN = Math.max(0, Math.min(scene().diffs.length, parseInt(params.get('found') || '0', 10) || 0));
      for (let i = 0; i < foundN; i++) S.found.add(i);
      S.time = parseInt(params.get('time') || '74', 10) || 0;
      S.misses = parseInt(params.get('misses') || '1', 10) || 0;
      S.score = parseInt(params.get('score') || String(foundN * 120 - 25), 10) || 0;
      S.hints = parseInt(params.get('hints') || '2', 10);
      if (params.get('hint') === '1') {
        const open = scene().diffs.map(function (d, i) { return i; }).filter(function (i) { return !S.found.has(i); });
        const hi = parseInt(params.get('hintIdx') || '-1', 10);
        if (open.length) S.hintFx = { idx: open.includes(hi) ? hi : open[0], until: Infinity };
        say('Hint: look where the golden rings are pulsing…');
      } else if (foundN > 0) {
        say('Well spotted! ' + foundN + ' found — ' + (scene().diffs.length - foundN) + ' remain. Keep comparing!');
      }
      if (shot === 'complete') {
        S.totalMisses = S.misses;
        scene().diffs.forEach(function (_, i) { S.found.add(i); });
        completeScene();
      } else if (shot === 'results') {
        LL.scenes.forEach(function (_, i) { S.completed.add(i); });
        S.totalMisses = parseInt(params.get('misses') || '6', 10) || 0;
        S.totalTime = parseInt(params.get('time') || '612', 10) || 0;
        S.score = parseInt(params.get('score') || '3420', 10) || 0;
        showResults();
      } else if (shot === 'start') {
        showStart();
      }
      hud();
    }
    requestAnimationFrame(frame);
  }
  window.__lanternLane = { state: S, guess: guess, startScene: startScene, scenes: LL.scenes };
  boot();
})();
