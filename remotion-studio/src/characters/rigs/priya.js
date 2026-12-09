// @ts-nocheck
'use strict';
/* =====================================================================
   2D DIRECTOR STUDIO — PRIYA (RED DRESS) CHARACTER MODULE
   Description: Bengali young female protagonist character rig.
   Outfit: Elegant crimson red dress with gold/dark shading folds.
   Hair: Long voluminous dark brunette hair with soft highlights & side curls.
   Face: Expressive hazel eyes, subtle freckles, warm smile, viseme lip-sync.
   ===================================================================== */

const PRIYA_PALETTE = {
  SKIN: '#f3d2be', SKIN_D: '#dfb79e', SKIN_XD: '#b88568',
  HAIR: '#1a1215', HAIR_L: '#302227', HAIR_HL: '#4e3a41',
  DRESS: '#bf212f', DRESS_D: '#85131d', DRESS_L: '#de3846',
  LIP: '#c75950', IRIS: '#442d1f'
};

function priyaShade(hex, f) {
  let n = hex.replace('#', '');
  if (n.length === 3) n = n.split('').map(c => c + c).join('');
  const r = parseInt(n.substr(0, 2), 16), g = parseInt(n.substr(2, 2), 16), b = parseInt(n.substr(4, 2), 16);
  const t = f < 1 ? 0 : 255, p = Math.abs(f - 1);
  const m = v => Math.round(Math.min(255, Math.max(0, (t - v) * p + v)));
  return `rgb(${m(r)},${m(g)},${m(b)})`;
}

const PRIYA_FRECKLES = [];
(() => {
  let s = 42;
  const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (let i = 0; i < 15; i++) PRIYA_FRECKLES.push([(rnd() * 34 - 17), 8 + rnd() * 9, 0.8 + rnd() * 1.1]);
  for (let i = 0; i < 12; i++) PRIYA_FRECKLES.push([16 + rnd() * 22, 5 + rnd() * 13, 0.8 + rnd() * 1.1]);
  for (let i = 0; i < 12; i++) PRIYA_FRECKLES.push([-16 - rnd() * 22, 5 + rnd() * 13, 0.8 + rnd() * 1.1]);
})();

const PRIYA_EXPR = {
  neutral:   { mouthOpen: 0, eyeScale: 1, browLift: 0, browSad: 0, gazeX: 0, gazeY: 0, tilt: 0, smile: 0.55, frown: 0 },
  smile:     { mouthOpen: 0.30, eyeScale: 0.92, browLift: 0.35, browSad: 0, gazeX: 0, gazeY: -0.1, tilt: 0.02, smile: 1, frown: 0 },
  confident: { mouthOpen: 0.12, eyeScale: 0.96, browLift: 0.25, browSad: -0.15, gazeX: 0.25, gazeY: 0, tilt: 0.035, smile: 0.85, frown: 0 },
  surprised: { mouthOpen: 0.85, eyeScale: 1.25, browLift: 1, browSad: 0, gazeX: 0, gazeY: -0.15, tilt: -0.02, smile: 0.1, frown: 0 },
  doubt:     { mouthOpen: 0.05, eyeScale: 0.85, browLift: -0.2, browSad: 0.6, gazeX: -0.5, gazeY: 0.2, tilt: -0.04, smile: 0.1, frown: 0.5 },
  speaking:  { mouthOpen: 0.5, eyeScale: 1, browLift: 0.2, browSad: 0, gazeX: 0, gazeY: 0, tilt: 0.01, smile: 0.7, frown: 0 }
};

const PRIYA_POSES = {
  rest:      { L: [0.10, 0.06], R: [0.10, 0.06] },
  point:     { L: [0.10, 0.06], R: [1.25, 0.10] },
  wave:      { L: [0.10, 0.06], R: [2.75, 0.75] },
  pockets:   { L: [0.45, 1.40], R: [0.45, 1.40] },
  think:     { L: [0.10, 0.06], R: [0.38, 2.30] },
  confident: { L: [0.52, 1.55], R: [0.55, 1.50] }
};

class PriyaActor {
  constructor(o = {}) {
    this.name = 'Priya';
    this.x = o.x ?? 640;
    this.y = o.y ?? 636;
    this.scale = o.scale ?? 0.82;
    this.expr = Object.assign({}, PRIYA_EXPR.neutral);
    this.exprT = Object.assign({}, PRIYA_EXPR.neutral);
    this.pose = { L: [...PRIYA_POSES.rest.L], R: [...PRIYA_POSES.rest.R] };
    this.poseT = { L: [...PRIYA_POSES.rest.L], R: [...PRIYA_POSES.rest.R] };
    this.poseName = 'rest';
    
    // Audio / Speech
    this.audioLevel = 0;

    // Eyes & Saccades
    this.blinkEnd = 0;
    this.nextBlink = performance.now() + 1800;
    this.saccadeX = 0; this.saccadeY = 0;
    this.nextSaccade = performance.now() + 2200;
    this.mouseTracking = false;
    this.mousePos = { x: 640, y: 360 };

    // Movement
    this.walkTarget = null;
    this.walkSpeed = o.walkSpeed ?? 3.0;
    this.stepPhase = 0;
    this.bob = 0;
    this.walking = false;
  }

  setExpression(name) {
    if (PRIYA_EXPR[name]) this.exprT = Object.assign({}, PRIYA_EXPR[name]);
  }

  setPose(name) {
    if (!PRIYA_POSES[name]) return;
    this.poseName = name;
    this.poseT = { L: [...PRIYA_POSES[name].L], R: [...PRIYA_POSES[name].R] };
  }

  walkTo(tx) {
    this.walkTarget = tx;
  }

  update(now) {
    // Smooth LERP transition
    for (const k in this.exprT) this.expr[k] += (this.exprT[k] - this.expr[k]) * 0.15;
    for (const s of ['L', 'R']) for (let i = 0; i < 2; i++)
      this.pose[s][i] += (this.poseT[s][i] - this.pose[s][i]) * 0.15;

    // Natural Blink
    if (now > this.nextBlink) {
      this.blinkEnd = now + 125;
      this.nextBlink = now + 1700 + Math.random() * 2500;
    }

    // Saccadic Eye Movements
    if (now > this.nextSaccade) {
      this.saccadeX = (Math.random() - 0.5) * 0.35;
      this.saccadeY = (Math.random() - 0.5) * 0.2;
      this.nextSaccade = now + 1200 + Math.random() * 2800;
    }

    // Walking Cycle
    this.walking = false;
    if (this.walkTarget !== null) {
      const dx = this.walkTarget - this.x;
      if (Math.abs(dx) < 4) {
        this.walkTarget = null;
      } else {
        const dir = Math.sign(dx);
        this.x += dir * Math.min(this.walkSpeed, Math.abs(dx));
        this.stepPhase += 0.30;
        this.walking = true;
      }
    }
    this.bob = this.walking ? Math.abs(Math.sin(this.stepPhase)) * 7.5 : 0;
  }

  draw(c, now) {
    const blinking = now < this.blinkEnd;
    const armL = [...this.pose.L], armR = [...this.pose.R];
    if (this.poseName === 'wave') armR[0] += Math.sin(now * 0.013) * 0.22;

    let gzX = this.expr.gazeX + this.saccadeX;
    let gzY = this.expr.gazeY + this.saccadeY;
    if (this.mouseTracking) {
      gzX = Math.max(-1, Math.min(1, (this.mousePos.x - this.x) / 300));
      gzY = Math.max(-1, Math.min(1, (this.mousePos.y - (this.y - 490)) / 220));
    }

    const currentMouth = Math.max(this.expr.mouthOpen, this.audioLevel);

    const st = Object.assign({}, this.expr, {
      mouthOpen: currentMouth,
      eyeScale: this.expr.eyeScale * (blinking ? 0.08 : 1),
      gazeX: gzX, gazeY: gzY,
      hairPh: now * 0.002,
      breath: now * 0.0018,
      walking: this.walking,
      stepPhase: this.walking ? this.stepPhase : 0,
      tilt: this.expr.tilt + Math.sin(now * 0.001) * 0.014 + (this.mouseTracking ? gzX * 0.04 : 0),
      armL, armR,
      poseName: this.poseName
    });

    const br = Math.sin(st.breath) * 1.8;

    c.save();
    c.translate(this.x, this.y - this.bob);
    c.scale(this.scale, this.scale);

    // 1. Back Flowing Hair
    const sway = Math.sin(st.hairPh) * 3;
    c.save();
    c.beginPath();
    const N = 36;
    const wAt = t => 46 + 74 * Math.sin(Math.PI * Math.pow(t, 0.8) * 0.82);
    const edgeX = (t, side) => side * (wAt(t) + 10 * Math.sin(t * 17 + st.hairPh + (side > 0 ? 1.3 : 0)));
    c.moveTo(-30, -572);
    c.quadraticCurveTo(0, -588, 30, -572);
    for (let i = 1; i <= N; i++) { const t = i / N; c.lineTo(edgeX(t, 1) + sway * t, -572 + t * 488); }
    const bw = wAt(1);
    for (let k = 0; k < 4; k++) {
      const x0 = bw - k * (2 * bw / 4), x1 = bw - (k + 1) * (2 * bw / 4);
      c.quadraticCurveTo((x0 + x1) / 2 + sway, -60, x1 + sway, -84);
    }
    for (let i = N; i >= 1; i--) { const t = i / N; c.lineTo(edgeX(t, -1) + sway * t, -572 + t * 488); }
    c.closePath();
    const hg = c.createLinearGradient(0, -576, 0, -70);
    hg.addColorStop(0, '#241a1e'); hg.addColorStop(0.5, PRIYA_PALETTE.HAIR); hg.addColorStop(1, '#0d090b');
    c.fillStyle = hg; c.fill();
    c.restore();

    // 2. Feet & Sandals
    c.fillStyle = PRIYA_PALETTE.SKIN;
    [-1, 1].forEach(sgn => {
      const ph = st.stepPhase + (sgn > 0 ? 0 : Math.PI);
      const lift = st.walking ? Math.max(0, Math.sin(ph)) * 12 : 0;
      const fx = st.walking ? Math.cos(ph) * 8 : 0;
      c.save(); c.translate(fx, -lift);
      c.beginPath();
      c.moveTo(sgn * 13, -52); c.lineTo(sgn * 27, -52); c.lineTo(sgn * 25, -8); c.lineTo(sgn * 14, -8);
      c.closePath(); c.fill();
      c.beginPath();
      c.moveTo(sgn * 13, -10);
      c.quadraticCurveTo(sgn * 12, 1, sgn * 22, 1.5);
      c.lineTo(sgn * 40, 1.5);
      c.quadraticCurveTo(sgn * 47, 1, sgn * 46, -4);
      c.quadraticCurveTo(sgn * 44, -9, sgn * 30, -9.5);
      c.lineTo(sgn * 25, -11); c.closePath(); c.fill();
      c.strokeStyle = PRIYA_PALETTE.SKIN_XD; c.globalAlpha = 0.5; c.lineWidth = 1.4;
      for (let tI = 0; tI < 3; tI++) {
        c.beginPath(); c.moveTo(sgn * (38 - tI * 4.5), -8.5); c.lineTo(sgn * (38.5 - tI * 4.5), -3); c.stroke();
      }
      c.globalAlpha = 1;
      c.restore();
    });

    // 3. Red Dress
    c.save();
    c.translate(0, br * 0.4);
    c.beginPath();
    c.moveTo(-33, -438);
    c.lineTo(33, -438);
    c.bezierCurveTo(39, -390, 40, -340, 37, -308);
    c.bezierCurveTo(56, -232, 80, -126, 94, -50);
    c.quadraticCurveTo(0, -37, -94, -50);
    c.bezierCurveTo(-80, -126, -56, -232, -37, -308);
    c.bezierCurveTo(-40, -340, -39, -390, -33, -438);
    c.closePath();
    const dg = c.createLinearGradient(-98, 0, 98, 0);
    dg.addColorStop(0, PRIYA_PALETTE.DRESS_D); dg.addColorStop(0.28, PRIYA_PALETTE.DRESS); dg.addColorStop(0.55, PRIYA_PALETTE.DRESS_L);
    dg.addColorStop(0.8, PRIYA_PALETTE.DRESS); dg.addColorStop(1, PRIYA_PALETTE.DRESS_D);
    c.fillStyle = dg; c.fill();

    // Dress Pleats
    c.save(); c.clip();
    c.strokeStyle = PRIYA_PALETTE.DRESS_D; c.globalAlpha = 0.55; c.lineWidth = 3;
    [[-52, -60], [-18, -90], [20, -95], [55, -62]].forEach(p => {
      c.beginPath(); c.moveTo(p[0] * 0.55, -302);
      c.quadraticCurveTo(p[0] * 0.8, -180, p[0], p[1]); c.stroke();
    });
    c.globalAlpha = 0.35; c.fillStyle = '#000';
    c.fillRect(-39, -310, 78, 7);
    c.restore();

    // Straps
    c.fillStyle = PRIYA_PALETTE.DRESS_D;
    c.fillRect(-34, -458, 6.5, 22); c.fillRect(27.5, -458, 6.5, 22);
    c.restore();

    // 4. Arms
    [-1, 1].forEach((sgn, idx) => {
      const arm = idx === 0 ? st.armL : st.armR;
      const sh = arm[0], el = arm[1];
      const S = { x: sgn * 44, y: -444 + br * 0.4 };
      const d1 = { x: sgn * Math.sin(sh), y: Math.cos(sh) };
      const E = { x: S.x + d1.x * 100, y: S.y + d1.y * 100 };
      const a2 = sh - el;
      const d2 = { x: sgn * Math.sin(a2), y: Math.cos(a2) };
      const Wp = { x: E.x + d2.x * 92, y: E.y + d2.y * 92 };

      c.strokeStyle = PRIYA_PALETTE.SKIN; c.lineCap = 'round';
      c.lineWidth = 15;
      c.beginPath(); c.moveTo(S.x, S.y); c.lineTo(E.x, E.y); c.stroke();
      c.fillStyle = PRIYA_PALETTE.SKIN;
      c.beginPath(); c.arc(E.x, E.y, 7.4, 0, Math.PI * 2); c.fill();
      c.lineWidth = 12.5;
      c.beginPath(); c.moveTo(E.x, E.y); c.lineTo(Wp.x, Wp.y); c.stroke();

      // Hand
      c.save();
      c.translate(Wp.x + d2.x * 8, Wp.y + d2.y * 8);
      c.rotate(Math.atan2(d2.y, d2.x) - Math.PI / 2);
      c.beginPath(); c.ellipse(0, 0, 7.2, 12.5, 0, 0, Math.PI * 2); c.fill();
      c.strokeStyle = PRIYA_PALETTE.SKIN_XD; c.globalAlpha = 0.45; c.lineWidth = 1.3;
      for (let fI = -1; fI <= 1; fI++) {
        c.beginPath(); c.moveTo(fI * 4, -4); c.lineTo(fI * 4.4, 8); c.stroke();
      }
      c.globalAlpha = 1;
      c.restore();

      c.fillStyle = priyaShade(PRIYA_PALETTE.SKIN, 0.9);
      c.beginPath(); c.ellipse(S.x, S.y + 2, 8.5, 7, 0, 0, Math.PI * 2); c.fill();
    });

    // 5. Neck & Head
    c.save();
    c.translate(0, br);
    const ng = c.createLinearGradient(0, -470, 0, -436);
    ng.addColorStop(0, PRIYA_PALETTE.SKIN_D); ng.addColorStop(1, PRIYA_PALETTE.SKIN);
    c.fillStyle = ng; c.fillRect(-9.5, -470, 19, 34);

    c.translate(0, -516);
    c.rotate(st.tilt);
    c.scale(0.94, 0.94);

    // Ears
    [-1, 1].forEach(sgn => {
      c.fillStyle = PRIYA_PALETTE.SKIN;
      c.beginPath(); c.ellipse(sgn * 46, 0, 7.5, 11, 0, 0, Math.PI * 2); c.fill();
      // Silver Earring Stud
      c.fillStyle = '#e8ecf2';
      c.beginPath(); c.arc(sgn * 46, 9, 2.5, 0, Math.PI * 2); c.fill();
    });

    // Face Oval
    const fg = c.createRadialGradient(-16, -26, 10, 0, 0, 62);
    fg.addColorStop(0, priyaShade(PRIYA_PALETTE.SKIN, 1.07));
    fg.addColorStop(0.65, PRIYA_PALETTE.SKIN);
    fg.addColorStop(1, priyaShade(PRIYA_PALETTE.SKIN, 0.88));
    c.fillStyle = fg;
    c.beginPath(); c.ellipse(0, 0, 47, 55, 0, 0, Math.PI * 2); c.fill();

    // Rosy Cheeks
    c.fillStyle = 'rgba(238,138,116,0.16)';
    [-1, 1].forEach(sgn => { c.beginPath(); c.ellipse(sgn * 31, 15, 11, 6.5, 0, 0, Math.PI * 2); c.fill(); });

    // Freckles
    c.fillStyle = 'rgba(160,104,68,0.5)';
    PRIYA_FRECKLES.forEach(f => { c.beginPath(); c.arc(f[0], f[1], f[2], 0, Math.PI * 2); c.fill(); });

    // Eyes
    [-1, 1].forEach(sgn => {
      const ex = sgn * 21, ey = -4;
      c.strokeStyle = 'rgba(150,100,70,0.35)'; c.lineWidth = 1.6;
      c.beginPath(); c.ellipse(ex, ey - 3, 11, Math.max(1, 14.5 * st.eyeScale), 0, Math.PI * 1.15, Math.PI * 1.85); c.stroke();

      c.save();
      c.beginPath(); c.ellipse(ex, ey, 10.5, Math.max(0.8, 12.5 * st.eyeScale), 0, 0, Math.PI * 2); c.clip();
      c.fillStyle = '#ffffff'; c.fillRect(ex - 11, ey - 14, 22, 28);
      if (st.eyeScale > 0.25) {
        c.fillStyle = PRIYA_PALETTE.IRIS;
        c.beginPath(); c.arc(ex + gzX, ey + gzY + 1, 7.6, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#201409';
        c.beginPath(); c.arc(ex + gzX, ey + gzY + 1, 3.6, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#ffffff';
        c.beginPath(); c.arc(ex + gzX - 2.4, ey + gzY - 2.4, 2.3, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.arc(ex + gzX + 2.4, ey + gzY + 2.6, 1.15, 0, Math.PI * 2); c.fill();
      }
      c.restore();

      c.strokeStyle = '#1c1216'; c.lineWidth = 3.4; c.lineCap = 'round';
      c.beginPath(); c.ellipse(ex, ey, 10.5, Math.max(0.8, 12.5 * st.eyeScale), 0, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
      c.lineWidth = 2.4;
      c.beginPath(); c.moveTo(ex + sgn * 9.5, ey - 6.5); c.lineTo(ex + sgn * 14.5, ey - 9.5); c.stroke();
    });

    // Eyebrows
    c.strokeStyle = '#241418'; c.lineCap = 'round';
    [-1, 1].forEach(sgn => {
      const lift = -4.5 * st.browLift, sadIn = -4.5 * st.browSad, sadOut = 2.5 * st.browSad;
      c.lineWidth = 5.2;
      c.beginPath();
      c.moveTo(sgn * 39, -29 + lift + sadOut);
      c.quadraticCurveTo(sgn * 24, -34.5 + lift, sgn * 9, -29.5 + lift + sadIn);
      c.stroke();
    });

    // Nose
    c.strokeStyle = 'rgba(160,105,66,0.75)'; c.lineWidth = 1.8;
    c.beginPath(); c.moveTo(1.5, 5); c.quadraticCurveTo(-0.5, 12, 1.2, 14.5); c.stroke();
    c.fillStyle = 'rgba(140,90,55,0.4)';
    [-1, 1].forEach(sgn => { c.beginPath(); c.arc(sgn * 3.6, 15.6, 1.1, 0, Math.PI * 2); c.fill(); });

    // Mouth Visemes
    const mOpen = st.mouthOpen;
    if (mOpen > 0.04) {
      const mw = 10.5 + 5 * st.smile, mh = 2.5 + 13.5 * mOpen;
      c.fillStyle = '#7c2d26';
      c.beginPath(); c.ellipse(0, 27 + mh * 0.28, mw, mh, 0, 0, Math.PI * 2); c.fill();
      if (mh > 7) {
        c.save(); c.beginPath(); c.ellipse(0, 27 + mh * 0.28, mw, mh, 0, 0, Math.PI * 2); c.clip();
        c.fillStyle = '#ffffff'; c.fillRect(-mw, 27 + mh * 0.28 - mh, mw * 2, mh * 0.72);
        if (mOpen > 0.5) {
          c.fillStyle = '#c96a5e';
          c.beginPath(); c.ellipse(0, 27 + mh * 0.28 + mh * 0.55, mw * 0.62, mh * 0.42, 0, 0, Math.PI * 2); c.fill();
        }
        c.restore();
      }
      c.strokeStyle = PRIYA_PALETTE.LIP; c.lineWidth = 2; c.beginPath();
      c.ellipse(0, 27 + mh * 0.28, mw, mh, 0, 0, Math.PI * 2); c.stroke();
    } else {
      c.fillStyle = 'rgba(217,138,118,0.5)';
      c.beginPath(); c.ellipse(0, 30.5 + st.smile * 1.5, 5.2, 2, 0, 0, Math.PI * 2); c.fill();
      c.strokeStyle = PRIYA_PALETTE.LIP; c.lineWidth = 2.8; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(-10.5, 26.5);
      c.quadraticCurveTo(0, 26.5 + 6.5 + 5.5 * st.smile - 11 * st.frown, 10.5, 26.5);
      c.stroke();
    }

    // Forehead Hair & Middle Part
    c.fillStyle = PRIYA_PALETTE.HAIR;
    c.beginPath();
    c.moveTo(-46.5, -14);
    c.bezierCurveTo(-47, -44, -26, -57, -1.5, -56.5);
    c.quadraticCurveTo(0, -53.5, 1.5, -56.5);
    c.bezierCurveTo(26, -57, 47, -44, 46.5, -14);
    c.bezierCurveTo(34, -30, 20, -35, 0, -35.5);
    c.bezierCurveTo(-20, -35, -34, -30, -46.5, -14);
    c.closePath(); c.fill();

    c.restore(); // Head

    // Face-side Front Locks
    c.save(); c.translate(0, br);
    [-1, 1].forEach(sgn => {
      c.beginPath();
      c.moveTo(sgn * 41, -544);
      c.bezierCurveTo(sgn * 56, -504, sgn * 58, -454, sgn * 54, -416);
      c.bezierCurveTo(sgn * 52, -384, sgn * 55, -342, sgn * 50, -312);
      c.bezierCurveTo(sgn * 44, -352, sgn * 42, -404, sgn * 42, -452);
      c.bezierCurveTo(sgn * 42, -494, sgn * 38, -524, sgn * 34, -546);
      c.closePath();
      c.fillStyle = PRIYA_PALETTE.HAIR; c.fill();
      c.strokeStyle = PRIYA_PALETTE.HAIR_L; c.lineWidth = 2.4; c.globalAlpha = 0.6;
      c.beginPath(); c.moveTo(sgn * 49, -524);
      c.bezierCurveTo(sgn * 54, -460, sgn * 52, -400, sgn * 48, -340); c.stroke();
      c.globalAlpha = 1;
    });
    c.restore();

    c.restore(); // Root
  }
}

if (typeof window !== 'undefined') {
  window.PriyaActor = PriyaActor;
  window.PRIYA_PALETTE = PRIYA_PALETTE;
  window.PRIYA_EXPR = PRIYA_EXPR;
  window.PRIYA_POSES = PRIYA_POSES;
}


export { PriyaActor, PRIYA_EXPR, PRIYA_POSES };
