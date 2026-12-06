// OddlyAnimation — Why Rectangles Won
// Original 48.64 s visual story timed to the owner-supplied narration.

const HERO = { cols: ['#2f63c9', '#2f63c9'], hat: 'cap', hatCol: '#e0392f', dotCol: '#ffffff', belt: false };
Object.defineProperty(HERO, 'torsoHeight', { value: .31, enumerable: true });
const C = (base, extra) => Object.assign({}, base, extra);
const SHOTS = [];

function hero(ctx, x, y, s, o = {}) {
  drawStick(ctx, C(HERO, Object.assign({
    x, y, s,
    face: { eyes: 'normal', look: [0, 0], mouth: 'smile' },
    arms: POSE.idle.arms,
    legs: POSE.idle.legs,
    headTilt: 0,
    shadow: true
  }, o)));
}

function roomBG(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, .12);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, o.dark ? '#18213f' : '#dff3ff');
  g.addColorStop(.62, o.dark ? '#0d1328' : '#f7fbff');
  g.addColorStop(1, o.dark ? '#080b18' : '#cfe7f2');
  ctx.fillStyle = g; ctx.fillRect(-1200, -1200, 3500, 4300);
  applyCam(ctx, cam, .28);
  ctx.save();
  ctx.globalAlpha = o.dark ? .16 : .28;
  for (let x = -200; x <= 1280; x += 160) line(ctx, x, -200, x, 1700, 2, o.dark ? '#6f86c9' : '#8bb8cf');
  for (let y = 120; y <= 1500; y += 160) line(ctx, -200, y, 1280, y, 2, o.dark ? '#6f86c9' : '#8bb8cf');
  ctx.restore();
  applyCam(ctx, cam, .55);
  const floorY = o.floorY || 1450;
  ctx.fillStyle = o.dark ? '#11182e' : '#b9d9e6'; ctx.fillRect(-1200, floorY, 3500, 1400);
  ctx.fillStyle = o.dark ? '#263456' : '#8fb9cb'; ctx.fillRect(-1200, floorY, 3500, 16);
  for (let x = -400; x < 1600; x += 260) line(ctx, x, floorY, x - 180, 2300, 3, o.dark ? '#1d2948' : '#a4cad8');
  applyCam(ctx, cam, 1);
}

function darkBG(ctx, t, cam) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createRadialGradient(540, 900, 80, 540, 900, 1250);
  g.addColorStop(0, '#26355f'); g.addColorStop(.55, '#11182e'); g.addColorStop(1, '#050711');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  applyCam(ctx, cam, 1);
}

function glowRect(ctx, x, y, w, h, r, col, a = 1) {
  ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = col; ctx.shadowBlur = 34;
  rrect(ctx, x, y, w, h, r); ctx.lineWidth = 10; ctx.strokeStyle = col; ctx.stroke();
  ctx.restore();
}

function drawPhone(ctx, x, y, s = 1, a = 1) {
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-.08);
  rrect(ctx, -90, -170, 180, 340, 28); fillStroke(ctx, '#20283b', 10);
  rrect(ctx, -74, -150, 148, 292, 18); fillStroke(ctx, '#76d7f2', 4);
  circle(ctx, 0, -124, 8); ctx.fillStyle = '#20283b'; ctx.fill();
  circle(ctx, 0, 150, 12); ctx.fillStyle = '#4b5874'; ctx.fill();
  ctx.restore();
}

function drawDoor(ctx, x, y, s = 1, a = 1) {
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -130, -360, 260, 720, 12); fillStroke(ctx, '#9a5b38', 12);
  rrect(ctx, -104, -330, 208, 660, 6); fillStroke(ctx, '#c98552', 5);
  rrect(ctx, -72, -270, 144, 170, 8); fillStroke(ctx, '#8fbcd1', 5);
  rrect(ctx, -72, -40, 144, 300, 8); fillStroke(ctx, '#b67245', 5);
  circle(ctx, 72, 20, 13); ctx.fillStyle = '#f4d35e'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}

function drawBooks(ctx, x, y, s = 1, a = 1) {
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s);
  const cols = ['#e0392f', '#2f63c9', '#f2b52a', '#3fa35b', '#7a4bc4'];
  for (let i = 0; i < 5; i++) {
    ctx.save(); ctx.translate((i - 2) * 30, -i * 4); ctx.rotate((i - 2) * .035);
    rrect(ctx, -95, -210 + i * 34, 190, 30, 5); fillStroke(ctx, cols[i], 5);
    rrect(ctx, -78, -204 + i * 34, 150, 8, 2); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

function drawScreen(ctx, x, y, s = 1, a = 1) {
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(.04);
  rrect(ctx, -220, -140, 440, 280, 16); fillStroke(ctx, '#20283b', 12);
  rrect(ctx, -198, -118, 396, 230, 8); fillStroke(ctx, '#8be0f4', 4);
  line(ctx, 0, 140, 0, 210, 14, '#20283b');
  line(ctx, -110, 215, 110, 215, 16, '#20283b');
  // simple glowing rectangles inside the screen
  rrect(ctx, -160, -82, 120, 150, 10); ctx.fillStyle = 'rgba(255,255,255,.38)'; ctx.fill();
  rrect(ctx, -22, -82, 170, 62, 10); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fill();
  rrect(ctx, -22, -4, 170, 72, 10); ctx.fillStyle = 'rgba(255,255,255,.32)'; ctx.fill();
  ctx.restore();
}

function drawMug(ctx, x, y, s = 1, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.arc(62, -58, 42, -Math.PI / 2, Math.PI / 2); ctx.lineWidth = 18; ctx.strokeStyle = '#e0392f'; ctx.stroke();
  rrect(ctx, -62, -120, 124, 120, 22); fillStroke(ctx, '#e0392f', 8);
  ellipse(ctx, 0, -120, 62, 16); fillStroke(ctx, '#7a2c2b', 6);
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(-25 + i * 25, -150);
    ctx.bezierCurveTo(-45 + i * 25, -185, 5 + i * 25, -205, -15 + i * 25, -240);
    ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.stroke();
  }
  ctx.restore();
}

function drawBoard(ctx, x, y, w, h, a = 1, col = '#d99a5a') {
  ctx.save(); ctx.globalAlpha = a;
  rrect(ctx, x - w / 2, y - h, w, h, 8); fillStroke(ctx, col, 7);
  ctx.save(); rrect(ctx, x - w / 2, y - h, w, h, 8); ctx.clip();
  ctx.fillStyle = 'rgba(120,60,20,.14)'; ctx.fillRect(x + w * .2, y - h, w * .3, h);
  for (let i = 1; i < 4; i++) line(ctx, x - w / 2, y - h + i * h / 4, x + w / 2, y - h + i * h / 4, 2, 'rgba(110,60,25,.25)');
  ctx.restore();
  ctx.restore();
}

function drawFrame(ctx, cx, cy, w, h, rack = 0, brace = 0, col = '#f2b52a') {
  const s = Math.sin(rack) * w * .22;
  const pts = [[cx - w / 2, cy - h / 2], [cx + w / 2 + s, cy - h / 2 - s * .25], [cx + w / 2, cy + h / 2], [cx - w / 2 + s, cy + h / 2 + s * .25]];
  for (let i = 0; i < 4; i++) {
    const a = pts[i], b = pts[(i + 1) % 4];
    line(ctx, a[0], a[1], b[0], b[1], 24, INK);
    line(ctx, a[0], a[1], b[0], b[1], 14, col);
  }
  for (const p of pts) { circle(ctx, p[0], p[1], 18); fillStroke(ctx, '#fff4cf', 7); }
  if (brace > 0) {
    ctx.save(); ctx.globalAlpha = brace;
    line(ctx, pts[0][0], pts[0][1], pts[2][0], pts[2][1], 22, INK);
    line(ctx, pts[0][0], pts[0][1], pts[2][0], pts[2][1], 12, '#e0392f');
    ctx.restore();
  }
  return pts;
}

function drawTriangle(ctx, cx, cy, w, h, a = 1, col = '#e0392f') {
  ctx.save(); ctx.globalAlpha = a;
  path(ctx, [[cx - w / 2, cy + h / 2], [cx + w / 2, cy + h / 2], [cx, cy - h / 2]]);
  ctx.fillStyle = 'rgba(224,57,47,.18)'; ctx.fill();
  ctx.lineWidth = 14; ctx.strokeStyle = INK; ctx.stroke();
  ctx.lineWidth = 7; ctx.strokeStyle = col; ctx.stroke();
  ctx.restore();
}

function drawCity(ctx, t, cam, a = 1) {
  ctx.save(); ctx.globalAlpha = a;
  const cols = ['#2f63c9', '#e0392f', '#f2b52a', '#3fa35b', '#7a4bc4'];
  for (let i = 0; i < 9; i++) {
    const x = -120 + i * 170;
    const h = 240 + (i % 4) * 130;
    rrect(ctx, x, 1450 - h, 140, h, 10); fillStroke(ctx, cols[i % cols.length], 7);
    for (let y = 1450 - h + 40; y < 1410; y += 80) {
      for (let xx = x + 22; xx < x + 120; xx += 55) {
        rrect(ctx, xx, y, 28, 38, 4); ctx.fillStyle = 'rgba(255,255,255,.62)'; ctx.fill();
      }
    }
    if (i % 2 === 0) {
      line(ctx, x + 10, 1450 - h + 10, x + 130, 1435, 6, '#ffffff');
      line(ctx, x + 130, 1450 - h + 10, x + 10, 1435, 6, '#ffffff');
    }
  }
  ctx.restore();
}

// 1 — silent hook: everyday rectangles snap into a grid around the hero.
SHOTS.push({ start: 0, end: 4.70, tr: 'cut', draw(ctx, lt, t) {
  const cam = { x: 540 + Math.sin(t * .7) * 5, y: 900 + Math.sin(t * .9) * 4, z: 1 + lt * .018, r: Math.sin(t * .5) * .004 };
  roomBG(ctx, t, cam);
  const p1 = kf(lt, [[0, .7], [.22, 1, backOut]]);
  const p2 = kf(lt, [[.85, 0], [1.15, 1, backOut]]);
  const p3 = kf(lt, [[1.75, 0], [2.05, 1, backOut]]);
  const p4 = kf(lt, [[2.65, 0], [2.95, 1, backOut]]);
  drawPhone(ctx, 210, 1040, 1.05 * p1, p1);
  drawDoor(ctx, 900, 1450, .92 * p2, p2);
  drawBooks(ctx, 260, 1460, 1.0 * p3, p3);
  drawScreen(ctx, 790, 600, .78 * p4, p4);
  glowRect(ctx, 105, 845, 210, 390, 34, '#69d8ff', p1 * .75);
  glowRect(ctx, 745, 1050, 310, 430, 18, '#69d8ff', p2 * .75);
  glowRect(ctx, 115, 1170, 300, 300, 16, '#69d8ff', p3 * .75);
  glowRect(ctx, 590, 470, 400, 260, 20, '#69d8ff', p4 * .75);
  const reach = kf(lt, [[0, 0], [.35, 1], [.8, 0], [1.1, 1], [1.55, 0], [1.95, 1], [2.4, 0], [2.8, 1], [3.35, 0], [4.1, 1]]);
  const look = reach > .5 ? [.7, -.1] : [-.5, .1];
  hero(ctx, 540, 1510, 470, {
    arms: { L: [.35 + reach * .7, -.25], R: { ik: [lerp(.25, .62, reach), lerp(-.55, -.85, reach)], bend: -1 } },
    face: { eyes: 'wide', look, mouth: lt > 4.64 ? 'o' : 'grin', browUp: .6 },
    headTilt: Math.sin(t * 2) * .035
  });
  // The one deliberately non-rectangular everyday object answers the question at 4.64 s.
  drawMug(ctx, 930, 1500, .72, t);
  if (lt > 4.55) {
    const mugPulse = 1 + .08 * Math.sin(clamp((lt - 4.55) / .18) * Math.PI);
    drawMug(ctx, 930, 1500, .72 * mugPulse, t);
    sparkle(ctx, 930, 1320, 44, .85);
  }
  const pop = kf(lt, [[3.55, 0], [3.8, 1, backOut], [4.35, 0]]);
  if (pop > 0) burst(ctx, 540, 720, 120 * pop, 12, '#ffe14d', 4, .45);
} });

// 2 — nature versus our system.
SHOTS.push({ start: 4.70, end: 7.20, tr: 'whip', draw(ctx, lt, t) {
  const cam = { x: 540, y: 900, z: 1.04, r: 0 };
  roomBG(ctx, t, cam);
  ctx.save();
  const split = ctx.createLinearGradient(0, 0, W, 0);
  split.addColorStop(0, 'rgba(58,163,91,.22)'); split.addColorStop(.48, 'rgba(58,163,91,0)');
  split.addColorStop(.52, 'rgba(47,99,201,0)'); split.addColorStop(1, 'rgba(47,99,201,.20)');
  ctx.fillStyle = split; ctx.fillRect(0, 0, W, H); ctx.restore();
  const rp = kf(lt, [[0, 0], [.45, 1, backOut]]);
  circle(ctx, 210, 760, 120 * rp); fillStroke(ctx, '#f2b52a', 9);
  drawMug(ctx, 220, 1450, .9 * rp, t);
  ctx.beginPath(); ctx.arc(200, 420, 90, Math.PI, 0); ctx.lineTo(290, 420); ctx.lineTo(110, 420); ctx.closePath(); fillStroke(ctx, '#ffffff', 8);
  for (let i = 0; i < 6; i++) {
    const x = 610 + (i % 3) * 170, y = 620 + Math.floor(i / 3) * 260;
    const a = kf(lt, [[.15 + i * .08, 0], [.5 + i * .08, 1, backOut]]);
    rrect(ctx, x, y, 140, 180, 12); ctx.globalAlpha = a; fillStroke(ctx, ['#2f63c9','#e0392f','#f2b52a'][i % 3], 8); ctx.globalAlpha = 1;
  }
  hero(ctx, 520, 1530, 430, {
    arms: { L: [1.2, -.5], R: [1.8, -.8] },
    face: { eyes: 'normal', look: [0, -.2], mouth: 'smirk', browAng: .15 },
    headTilt: -.06
  });
} });

// 3 — the rectangular world pulls back.
SHOTS.push({ start: 7.20, end: 10.80, tr: 'whip', draw(ctx, lt, t) {
  const cam = { x: 540, y: 940, z: kf(lt, [[0, 1.22], [3.6, .92]]), r: 0 };
  roomBG(ctx, t, cam, { floorY: 1480 });
  drawCity(ctx, t, cam, kf(lt, [[0, .2], [.7, 1]]));
  hero(ctx, 540, 1530, 360, {
    arms: { L: [1.7, -.4], R: [1.5, .4] },
    face: { eyes: 'wide', look: [Math.sin(t) * .6, -.3], mouth: 'grin', browUp: .8 },
    headTilt: Math.sin(t * 1.8) * .04
  });
  const a = kf(lt, [[.4, 0], [.8, 1], [3.2, 0]]);
  if (a > 0) { sparkle(ctx, 260, 560, 70 * a, a); sparkle(ctx, 840, 760, 55 * a, a); }
} });

// 4 — standard boards snap into one grid. The cut begins on the spoken word.
SHOTS.push({ start: 11.04, end: 13.40, tr: 'whip', draw(ctx, lt, t) {
  const cam = { x: 540, y: 980, z: 1.12, r: -.01 };
  roomBG(ctx, t, cam, { floorY: 1500 });
  const xs = [260, 540, 820];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    const i = r * 3 + c;
    const a = kf(lt, [[.12 + i * .12, 0], [.42 + i * .12, 1, backOut]]);
    drawBoard(ctx, xs[c] + (1 - a) * (c - 1) * 260, 1460 - r * 170, 250, 150, a, r % 2 ? '#e7b878' : '#d99a5a');
  }
  hero(ctx, 130, 1530, 390, {
    flip: 1,
    arms: { L: [.4, -.2], R: { ik: [.55, -.75], bend: 1 } },
    face: { eyes: 'normal', look: [.9, -.1], mouth: 'grin' },
    lean: .08
  });
  const snap = kf(lt, [[1.55, 0], [1.7, 1, backOut], [2.1, 0]]);
  if (snap > 0) burst(ctx, 540, 1120, 100 * snap, 10, '#ffe14d', 6, .4);
} });

// 5 — wall, shelf, room: the system scales.
SHOTS.push({ start: 13.40, end: 15.95, tr: 'whip', draw(ctx, lt, t) {
  const cam = { x: 540, y: 960, z: 1.02 + lt * .02, r: 0 };
  roomBG(ctx, t, cam, { floorY: 1500 });
  const wall = kf(lt, [[0, 0], [.55, 1, backOut]]);
  const shelf = kf(lt, [[.7, 0], [1.15, 1, backOut]]);
  const room = kf(lt, [[1.45, 0], [1.9, 1, backOut]]);
  ctx.save(); ctx.globalAlpha = wall;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) drawBoard(ctx, 210 + c * 165, 1450 - r * 130, 150, 115, 1, (r + c) % 2 ? '#d99a5a' : '#e7b878');
  ctx.restore();
  ctx.save(); ctx.globalAlpha = shelf;
  rrect(ctx, 650, 1110, 330, 28, 6); fillStroke(ctx, '#8a5a2c', 6);
  for (let i = 0; i < 4; i++) rrect(ctx, 680 + i * 70, 1010 - (i % 2) * 25, 54, 100 + (i % 2) * 25, 5), fillStroke(ctx, ['#e0392f','#2f63c9','#f2b52a','#3fa35b'][i], 5);
  ctx.restore();
  ctx.save(); ctx.globalAlpha = room;
  rrect(ctx, 120, 520, 840, 930, 18); ctx.lineWidth = 12; ctx.strokeStyle = '#2f63c9'; ctx.stroke();
  line(ctx, 540, 520, 540, 1450, 8, '#2f63c9');
  line(ctx, 120, 980, 960, 980, 8, '#2f63c9');
  ctx.restore();
  hero(ctx, 540, 1540, 350, {
    arms: { L: [1.4, -.5], R: [1.8, -.6] },
    face: { eyes: 'wide', look: [0, -.4], mouth: 'grin', browUp: .7 },
    headTilt: -.08
  });
} });

// 6 — re-hook: the hero pushes a simple frame and it racks.
SHOTS.push({ start: 15.95, end: 18.90, tr: 'cut', draw(ctx, lt, t) {
  const cam = { x: 540, y: 940, z: 1.05 + lt * .035, r: 0 };
  roomBG(ctx, t, cam, { floorY: 1510 });
  const push = kf(lt, [[.45, 0], [1.05, 1], [1.35, .25], [1.8, .85], [2.35, .15], [2.8, 0]]);
  drawFrame(ctx, 650, 1010, 500, 520, push * .55, 0, '#f2b52a');
  hero(ctx, 210, 1530, 450, {
    arms: { L: [.4, -.2], R: { ik: [.62, -.82], bend: 1 } },
    face: { eyes: 'wide', look: [.9, -.1], mouth: lt > .8 ? 'o' : 'grin', browUp: 1 },
    lean: .12 + push * .08
  });
  const impact = kf(lt, [[.92, 0], [1.05, 1, backOut], [1.35, 0]]);
  if (impact > 0) burst(ctx, 405, 980, 95 * impact, 11, '#e0392f', 3, .5);
} });

// 7 — loose corners: close-up on the mechanism.
SHOTS.push({ start: 18.90, end: 23.90, tr: 'whip', draw(ctx, lt, t) {
  const cam = { x: 540, y: 960, z: 1.32 + lt * .03, r: Math.sin(t * .7) * .01 };
  darkBG(ctx, t, cam);
  const rack = lt < 2.1
    ? kf(lt, [[0, .15], [.7, .75], [1.15, .22], [1.7, .95], [2.1, .12]])
    : .12;
  const pts = drawFrame(ctx, 540, 960, 620, 600, rack, 0, '#f2b52a');
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const pulse = .5 + .5 * Math.sin(t * 6 + i);
    circle(ctx, p[0], p[1], 34 + pulse * 8); ctx.fillStyle = `rgba(224,57,47,${.18 + pulse * .18})`; ctx.fill();
    circle(ctx, p[0], p[1], 18); fillStroke(ctx, '#fff4cf', 7);
  }
  hero(ctx, 160, 1770, 620, {
    face: { eyes: 'wide', look: [.8, -.4], mouth: 'o', browUp: 1, browAng: -.25 },
    arms: { L: [1.4, -.4], R: [1.8, -.7] },
    headTilt: -.12,
    shadow: false
  });
  const a = clamp((lt - .5) * 2);
  sweat(ctx, 350, 710, 38, a);
} });

// 8 — four sides do not lock four angles.
SHOTS.push({ start: 23.90, end: 26.90, tr: 'cut', draw(ctx, lt, t) {
  const cam = { x: 540, y: 960, z: 1.12, r: 0 };
  darkBG(ctx, t, cam);
  const rack = kf(lt, [[0, .15], [.7, .7], [1.2, .2], [1.85, .85], [2.4, .25], [2.85, .95], [3.0, .45]]);
  const pts = drawFrame(ctx, 600, 980, 560, 560, rack, 0, '#f2b52a');
  // angle arcs appear at the corners, then skew with the frame
  for (let i = 0; i < 4; i++) {
    const p = pts[i];
    ctx.beginPath(); ctx.arc(p[0], p[1], 70, -.3 + rack * .4, Math.PI / 2 + rack * .4);
    ctx.lineWidth = 8; ctx.strokeStyle = '#ff6b5e'; ctx.stroke();
  }
  hero(ctx, 170, 1700, 560, {
    face: { eyes: 'squint', look: [.9, -.2], mouth: 'frown', browAng: .3 },
    arms: { L: [1.1, -.5], R: { ik: [.7, -.9], bend: 1 } },
    lean: .1,
    shadow: false
  });
  const shakeAmt = Math.sin(lt * 18) * Math.max(0, rack - .4) * 16;
  ctx.save(); ctx.translate(shakeAmt, 0);
  if (lt > 1.1 && lt < 1.35) burst(ctx, 600, 980, 110, 12, '#e0392f', 8, .45);
  ctx.restore();
} });

// 9 — the hidden-triangle reveal.
SHOTS.push({ start: 26.90, end: 30.70, tr: 'whip', draw(ctx, lt, t) {
  const cam = { x: 540, y: 950, z: 1.08 + lt * .025, r: 0 };
  roomBG(ctx, t, cam, { floorY: 1500 });
  const brace = kf(lt, [[.55, 0], [1.35, 1, backOut], [3.5, 1]]);
  const pts = drawFrame(ctx, 640, 1010, 520, 520, .18 * (1 - brace), brace, '#f2b52a');
  if (brace > .05) {
    drawTriangle(ctx, 640, 1010, 520, 520, brace * .55, '#e0392f');
    sparkle(ctx, 640, 1010, 120 * brace, brace);
  }
  hero(ctx, 190, 1530, 450, {
    face: { eyes: 'wide', look: [.9, -.2], mouth: lt > .7 ? 'grin' : 'o', browUp: 1 },
    arms: { L: [.5, -.2], R: { ik: [.65, -.95], bend: -1 } },
    headTilt: -.08
  });
  const flip = kf(lt, [[1.1, 0], [1.45, 1, backOut], [1.9, 0]]);
  if (flip > 0) burst(ctx, 640, 1010, 150 * flip, 14, '#ffe14d', 11, .4);
} });

// 10 — one diagonal, two rigid shapes; bridges and towers echo the idea.
SHOTS.push({ start: 30.70, end: 34.00, tr: 'whip', draw(ctx, lt, t) {
  const cam = { x: 540, y: 930, z: kf(lt, [[0, 1.18], [3.3, 1.02]]), r: 0 };
  roomBG(ctx, t, cam, { floorY: 1480 });
  const a = kf(lt, [[0, .4], [.6, 1]]);
  ctx.save(); ctx.globalAlpha = a;
  // bridge
  line(ctx, 80, 1240, 1000, 1240, 18, INK); line(ctx, 80, 1240, 1000, 1240, 10, '#2f63c9');
  for (let i = 0; i < 6; i++) {
    const x = 100 + i * 155;
    line(ctx, x, 1240, x + 75, 1090, 8, INK); line(ctx, x + 75, 1090, x + 155, 1240, 8, INK);
    line(ctx, x, 1240, x + 75, 1090, 4, '#e0392f'); line(ctx, x + 75, 1090, x + 155, 1240, 4, '#e0392f');
  }
  // tower
  line(ctx, 850, 1460, 790, 620, 12, INK); line(ctx, 960, 1460, 1020, 620, 12, INK);
  for (let y = 700; y < 1420; y += 140) {
    line(ctx, 800 - (y - 700) * .03, y, 1010 + (y - 700) * .03, y, 7, '#f2b52a');
    line(ctx, 800 - (y - 700) * .03, y, 1010 + (y - 700) * .03, y + 140, 6, '#e0392f');
  }
  ctx.restore();
  hero(ctx, 250, 1530, 410, {
    arms: { L: [1.4, -.4], R: [1.9, -.6] },
    face: { eyes: 'wide', look: [.8, -.4], mouth: 'grin', browUp: .8 },
    headTilt: -.06
  });
  const gl = kf(lt, [[.3, 0], [.7, 1], [2.6, 0]]);
  if (gl > 0) { sparkle(ctx, 540, 850, 90 * gl, gl); sparkle(ctx, 900, 640, 60 * gl, gl); }
} });

// 11 — pack, stack, measure, repeat: four visual proof beats.
SHOTS.push({ start: 34.00, end: 40.30, tr: 'whip', draw(ctx, lt, t) {
  const cam = { x: 540, y: 940, z: 1.02, r: 0 };
  roomBG(ctx, t, cam, { floorY: 1510 });
  const active = Math.min(3, Math.floor(lt / 1.55));
  const boxes = [[120,520],[400,520],[680,520],[120,850],[400,850],[680,850]];
  const stack = [[150,1220],[330,1220],[510,1220],[690,1220],[240,1050],[420,1050],[600,1050]];
  for (let i = 0; i < boxes.length; i++) {
    const on = active >= 0;
    rrect(ctx, boxes[i][0], boxes[i][1], 220, 260, 14); fillStroke(ctx, on ? ['#2f63c9','#e0392f','#f2b52a'][i % 3] : '#c7d6df', 8);
    line(ctx, boxes[i][0] + 110, boxes[i][1] + 10, boxes[i][0] + 110, boxes[i][1] + 250, 5, 'rgba(255,255,255,.45)');
  }
  for (let i = 0; i < stack.length; i++) {
    const on = active >= 1;
    drawBoard(ctx, stack[i][0], stack[i][1], 150, 120, on ? 1 : .25, on ? '#d99a5a' : '#c7d6df');
  }
  // ruler and measured board
  const measure = active >= 2;
  rrect(ctx, 120, 1430, 780, 90, 10); fillStroke(ctx, measure ? '#f2b52a' : '#c7d6df', 7);
  for (let i = 0; i <= 16; i++) line(ctx, 140 + i * 45, 1430, 140 + i * 45, 1430 + (i % 4 === 0 ? 42 : 24), 4, INK);
  // repeat stamps
  for (let i = 0; i < 6; i++) {
    const x = 130 + (i % 3) * 300, y = 650 + Math.floor(i / 3) * 300;
    const a = active >= 3 ? kf(lt, [[4.7 + i * .08, 0], [5.0 + i * .08, 1, backOut]]) : .18;
    ctx.save(); ctx.globalAlpha = a; rrect(ctx, x, y, 210, 210, 14); ctx.lineWidth = 10; ctx.strokeStyle = '#e0392f'; ctx.stroke(); ctx.restore();
  }
  // highlight the current proof zone with a moving frame
  const zone = [[70,450,800,360],[70,980,800,470],[70,1360,800,150],[70,580,880,650]][active];
  glowRect(ctx, zone[0], zone[1], zone[2], zone[3], 24, '#ffffff', .55);
  hero(ctx, 540, 1800, 520, {
    face: { eyes: 'normal', look: [Math.sin(t * 2) * .5, -.5], mouth: 'grin', browUp: .5 },
    arms: { L: [1.4 + Math.sin(t * 3) * .2, -.4], R: [1.5 - Math.sin(t * 3) * .2, -.5] },
    headTilt: Math.sin(t * 2.2) * .05
  });
} });

// 12 — reinforcement: the frame flexes, then holds.
SHOTS.push({ start: 40.30, end: 43.65, tr: 'cut', draw(ctx, lt, t) {
  const cam = { x: 540, y: 940, z: 1.06, r: 0 };
  roomBG(ctx, t, cam, { floorY: 1510 });
  const hit = kf(lt, [[.35, 0], [.55, 1, backOut], [.85, 0]]);
  const flex = kf(lt, [[.9, 0], [1.25, .22], [1.55, 0], [2.0, .12], [2.35, 0]]);
  drawFrame(ctx, 650, 1000, 560, 560, flex, 1, '#f2b52a');
  hero(ctx, 220, 1530, 450, {
    arms: { L: [.4, -.2], R: { ik: [.68, -.88], bend: 1 } },
    face: { eyes: 'squint', look: [.9, -.1], mouth: lt > 1.1 ? 'grin' : 'o', browAng: .2 },
    lean: .1 + hit * .08
  });
  if (hit > 0) burst(ctx, 420, 980, 130 * hit, 13, '#ffe14d', 9, .45);
  const hold = kf(lt, [[1.7, 0], [2.0, 1], [3.2, 0]]);
  if (hold > 0) {
    ctx.save(); ctx.globalAlpha = hold;
    line(ctx, 390, 760, 910, 1240, 8, '#ffffff');
    line(ctx, 390, 1240, 910, 760, 8, '#ffffff');
    ctx.restore();
  }
} });

// 13 — payoff: the whole rectangular world, with hidden triangles and one round mug.
SHOTS.push({ start: 43.65, end: 48.64, tr: 'whip', draw(ctx, lt, t) {
  const cam = { x: 540, y: 930, z: kf(lt, [[0, 1.12], [4.44, .96]]), r: 0 };
  roomBG(ctx, t, cam, { floorY: 1480 });
  drawCity(ctx, t, cam, 1);
  // opening objects return as a visual loop
  drawPhone(ctx, 160, 1050, .72, 1);
  drawDoor(ctx, 930, 1480, .72, 1);
  drawBooks(ctx, 250, 1480, .72, 1);
  drawScreen(ctx, 820, 610, .58, 1);
  hero(ctx, 540, 1540, 390, {
    arms: { L: [.9, -.3], R: [1.1, -.3] },
    face: { eyes: 'normal', look: [0, 0], mouth: 'smile', browAng: -.08 },
    headTilt: -.03
  });
  drawMug(ctx, 950, 1510, .62, t);
  const a = kf(lt, [[2.7, 0], [3.1, 1], [4.2, 0]]);
  if (a > 0) { sparkle(ctx, 540, 780, 80 * a, a); sparkle(ctx, 160, 620, 50 * a, a); }
} });
