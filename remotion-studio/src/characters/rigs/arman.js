// @ts-nocheck
'use strict';
/* =====================================================================
   2D DIRECTOR STUDIO — ARMAN CHARACTER MODULE
   Description: Modern Indian/Bengali young male character rig.
   Outfit: White crew tee + Dark denim jacket + Black jeans + White sneakers.
   Hair: Modern faded pompadour haircut with groomed stubble beard.
   ===================================================================== */

const ARMAN_PALETTE = {
  SKIN: '#f0c29f', SKIN_D: '#d8aa86', SKIN_XD: '#b88662',
  HAIR: '#1c1518', HAIR_M: '#2b2024', HAIR_HL: '#45353a',
  BEARD: '#2f1f18', BEARD_SOFT: 'rgba(47,31,24,0.35)',
  DENIM: '#2a3b4f', DENIM_D: '#1d2a38', DENIM_L: '#3a506a', DENIM_SEAM: '#caa06a',
  TEE: '#ffffff', TEE_D: '#e4e7ed',
  JEANS: '#1e2127', JEANS_D: '#14161a', JEANS_L: '#2f343e',
  SNEAKER: '#ffffff', SNEAKER_D: '#dbe0e8', SNEAKER_SOLE: '#f4f6fa',
  LIP: '#c97868', IRIS: '#54341f'
};

function armanShade(hex, f) {
  let n = hex.replace('#', '');
  if (n.length === 3) n = n.split('').map(c => c + c).join('');
  const r = parseInt(n.substr(0, 2), 16), g = parseInt(n.substr(2, 2), 16), b = parseInt(n.substr(4, 2), 16);
  const t = f < 1 ? 0 : 255, p = Math.abs(f - 1);
  const m = v => Math.round(Math.min(255, Math.max(0, (t - v) * p + v)));
  return `rgb(${m(r)},${m(g)},${m(b)})`;
}

const ARMAN_EXPR = {
  neutral:   { mouthOpen: 0, mouthWidth: 1, eyeScale: 1, browLift: 0, browSad: 0, gazeX: 0, gazeY: 0, tilt: 0, smile: 0.4 },
  smile:     { mouthOpen: 0.25, mouthWidth: 1.15, eyeScale: 0.92, browLift: 0.2, browSad: 0, gazeX: 0, gazeY: -0.1, tilt: 0.02, smile: 1 },
  confident: { mouthOpen: 0.1, mouthWidth: 1.05, eyeScale: 0.96, browLift: 0.3, browSad: -0.2, gazeX: 0.3, gazeY: 0, tilt: 0.04, smile: 0.8 },
  surprised: { mouthOpen: 0.85, mouthWidth: 0.85, eyeScale: 1.25, browLift: 0.9, browSad: 0, gazeX: 0, gazeY: -0.2, tilt: -0.02, smile: 0 },
  doubt:     { mouthOpen: 0.05, mouthWidth: 0.9, eyeScale: 0.9, browLift: -0.3, browSad: 0.4, gazeX: -0.6, gazeY: 0.15, tilt: -0.05, smile: 0.1 },
  speaking:  { mouthOpen: 0.5, mouthWidth: 1.05, eyeScale: 1, browLift: 0.2, browSad: 0, gazeX: 0, gazeY: 0, tilt: 0.01, smile: 0.6 }
};

const ARMAN_POSES = {
  rest:      { L: [0.08, 0.05], R: [0.08, 0.05] },
  point:     { L: [0.08, 0.05], R: [1.35, 0.08] },
  wave:      { L: [0.08, 0.05], R: [2.65, 0.72] },
  pockets:   { L: [0.28, 1.20], R: [0.28, 1.20] },
  think:     { L: [0.10, 0.05], R: [0.42, 2.30] },
  confident: { L: [0.55, 1.65], R: [0.60, 1.60] }
};

class ArmanActor {
  constructor(o = {}) {
    this.name = 'Arman';
    this.x = o.x ?? 640;
    this.y = o.y ?? 636;
    this.scale = o.scale ?? 0.84;
    this.expr = Object.assign({}, ARMAN_EXPR.neutral);
    this.exprT = Object.assign({}, ARMAN_EXPR.neutral);
    this.pose = { L: [...ARMAN_POSES.rest.L], R: [...ARMAN_POSES.rest.R] };
    this.poseT = { L: [...ARMAN_POSES.rest.L], R: [...ARMAN_POSES.rest.R] };
    this.poseName = 'rest';
    
    // Audio / Speech
    this.audioLevel = 0;

    // Eyes & Saccades
    this.blinkEnd = 0;
    this.nextBlink = performance.now() + 1600;
    this.saccadeX = 0; this.saccadeY = 0;
    this.nextSaccade = performance.now() + 2000;
    this.mouseTracking = false;
    this.mousePos = { x: 640, y: 360 };

    // Movement
    this.walkTarget = null;
    this.walkSpeed = o.walkSpeed ?? 3.2;
    this.stepPhase = 0;
    this.bob = 0;
    this.walking = false;
  }

  setExpression(name) {
    if (ARMAN_EXPR[name]) this.exprT = Object.assign({}, ARMAN_EXPR[name]);
  }

  setPose(name) {
    if (!ARMAN_POSES[name]) return;
    this.poseName = name;
    this.poseT = { L: [...ARMAN_POSES[name].L], R: [...ARMAN_POSES[name].R] };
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
      this.blinkEnd = now + 120;
      this.nextBlink = now + 1600 + Math.random() * 2600;
    }

    // Saccadic Eye Movements
    if (now > this.nextSaccade) {
      this.saccadeX = (Math.random() - 0.5) * 0.4;
      this.saccadeY = (Math.random() - 0.5) * 0.2;
      this.nextSaccade = now + 1000 + Math.random() * 3000;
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
        this.stepPhase += 0.32;
        this.walking = true;
      }
    }
    this.bob = this.walking ? Math.abs(Math.sin(this.stepPhase)) * 8 : 0;
  }

  draw(c, now) {
    const blinking = now < this.blinkEnd;
    const armL = [...this.pose.L], armR = [...this.pose.R];
    if (this.poseName === 'wave') armR[0] += Math.sin(now * 0.013) * 0.22;

    let gzX = this.expr.gazeX + this.saccadeX;
    let gzY = this.expr.gazeY + this.saccadeY;
    if (this.mouseTracking) {
      gzX = Math.max(-1, Math.min(1, (this.mousePos.x - this.x) / 300));
      gzY = Math.max(-1, Math.min(1, (this.mousePos.y - (this.y - 500)) / 220));
    }

    const currentMouth = Math.max(this.expr.mouthOpen, this.audioLevel);

    const st = Object.assign({}, this.expr, {
      mouthOpen: currentMouth,
      eyeScale: this.expr.eyeScale * (blinking ? 0.08 : 1),
      gazeX: gzX, gazeY: gzY,
      breath: now * 0.0018,
      walking: this.walking,
      stepPhase: this.walking ? this.stepPhase : 0,
      tilt: this.expr.tilt + Math.sin(now * 0.001) * 0.014 + (this.mouseTracking ? gzX * 0.04 : 0),
      armL, armR,
      poseName: this.poseName
    });

    const br = Math.sin(st.breath) * 2;

    c.save();
    c.translate(this.x, this.y - this.bob);
    c.scale(this.scale, this.scale);

    // 1. Sneakers
    [-1, 1].forEach(sgn => {
      const ph = st.stepPhase + (sgn > 0 ? 0 : Math.PI);
      const lift = st.walking ? Math.max(0, Math.sin(ph)) * 14 : 0;
      const fx = st.walking ? Math.cos(ph) * 10 : 0;

      c.save();
      c.translate(sgn * 38 + fx, -lift);

      // Sole
      c.fillStyle = ARMAN_PALETTE.SNEAKER_SOLE;
      c.beginPath();
      c.moveTo(-28, -6);
      c.quadraticCurveTo(-29, 0, -22, 1);
      c.lineTo(24, 1);
      c.quadraticCurveTo(32, 0, 30, -6);
      c.closePath();
      c.fill();
      c.strokeStyle = '#c4c9d4'; c.lineWidth = 1; c.stroke();

      // Sneaker Upper (White leather)
      c.fillStyle = ARMAN_PALETTE.SNEAKER;
      c.beginPath();
      c.moveTo(-26, -6);
      c.quadraticCurveTo(-26, -26, -14, -30);
      c.lineTo(4, -30);
      c.quadraticCurveTo(16, -20, 24, -14);
      c.quadraticCurveTo(28, -8, 28, -6);
      c.closePath();
      c.fill();
      c.strokeStyle = ARMAN_PALETTE.SNEAKER_D; c.lineWidth = 1.2; c.stroke();

      // Toe Cap curve
      c.beginPath();
      c.moveTo(12, -6); c.quadraticCurveTo(14, -14, 26, -8); c.stroke();

      // Laces & Tongue
      c.strokeStyle = '#a4abb8'; c.lineWidth = 2;
      for (let l = 0; l < 4; l++) {
        const ly = -14 - l * 4;
        c.beginPath(); c.moveTo(-6, ly); c.lineTo(8, ly); c.stroke();
      }

      // Heel counter accent
      c.strokeStyle = '#8a94a6'; c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(-22, -6); c.quadraticCurveTo(-23, -20, -14, -26); c.stroke();

      c.restore();
    });

    // 2. Black Jeans
    [-1, 1].forEach(sgn => {
      const ph = st.stepPhase + (sgn > 0 ? 0 : Math.PI);
      const fx = st.walking ? Math.cos(ph) * 8 : 0;
      const fy = st.walking ? Math.sin(ph) * 4 : 0;

      c.save();
      c.translate(sgn * 34, 0);

      c.fillStyle = ARMAN_PALETTE.JEANS;
      c.beginPath();
      c.moveTo(-16 + fx * 0.4, -28 - fy);
      c.lineTo(16 + fx * 0.4, -28 - fy);
      c.quadraticCurveTo(18, -170, 22, -320);
      c.lineTo(-20, -320);
      c.quadraticCurveTo(-18, -170, -16 + fx * 0.4, -28 - fy);
      c.closePath();
      c.fill();

      // Jeans folds
      c.strokeStyle = ARMAN_PALETTE.JEANS_L; c.lineWidth = 1.6; c.globalAlpha = 0.55;
      c.beginPath(); c.moveTo(-12, -168); c.quadraticCurveTo(0, -174, 14, -168); c.stroke();
      c.beginPath(); c.moveTo(-10, -156); c.quadraticCurveTo(0, -162, 12, -156); c.stroke();
      c.strokeStyle = '#282c36'; c.lineWidth = 1.4;
      c.beginPath(); c.moveTo(sgn * -14, -315); c.lineTo(sgn * -12 + fx * 0.3, -32); c.stroke();
      c.globalAlpha = 1;
      c.restore();
    });

    // Pelvis / Waist
    c.fillStyle = ARMAN_PALETTE.JEANS;
    c.beginPath();
    c.moveTo(-54, -318); c.lineTo(54, -318); c.lineTo(48, -350); c.lineTo(-48, -350); c.closePath(); c.fill();
    c.strokeStyle = ARMAN_PALETTE.JEANS_L; c.lineWidth = 1.8;
    c.beginPath(); c.moveTo(0, -320); c.lineTo(0, -348); c.stroke();
    c.beginPath(); c.moveTo(-18, -320); c.quadraticCurveTo(-16, -336, 0, -342); c.stroke();

    // 3. Torso (White Tee + Denim Jacket)
    c.save();
    c.translate(0, br * 0.4);

    // White Tee
    c.fillStyle = ARMAN_PALETTE.TEE;
    c.beginPath();
    c.moveTo(-36, -356); c.lineTo(36, -356); c.lineTo(38, -480); c.lineTo(-38, -480); c.closePath(); c.fill();
    c.fillStyle = ARMAN_PALETTE.TEE_D;
    c.beginPath(); c.ellipse(0, -480, 24, 9, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = ARMAN_PALETTE.SKIN_D;
    c.beginPath(); c.ellipse(0, -482, 19, 6.5, 0, 0, Math.PI * 2); c.fill();

    // Denim Jacket
    c.fillStyle = ARMAN_PALETTE.DENIM;
    c.beginPath();
    c.moveTo(-52, -352); c.lineTo(52, -352); c.lineTo(60, -475); c.lineTo(-60, -475); c.closePath(); c.fill();

    // Front Flaps
    c.fillStyle = ARMAN_PALETTE.DENIM_D;
    c.beginPath();
    c.moveTo(-52, -352); c.lineTo(-18, -352); c.lineTo(-14, -472); c.lineTo(-60, -472); c.closePath(); c.fill();
    c.beginPath();
    c.moveTo(52, -352); c.lineTo(18, -352); c.lineTo(14, -472); c.lineTo(60, -472); c.closePath(); c.fill();

    // Collar
    c.fillStyle = ARMAN_PALETTE.DENIM_L;
    c.beginPath(); c.moveTo(-20, -472); c.lineTo(-44, -490); c.lineTo(-58, -470); c.lineTo(-24, -464); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(20, -472); c.lineTo(44, -490); c.lineTo(58, -470); c.lineTo(24, -464); c.closePath(); c.fill();

    // Chest Pockets
    [-1, 1].forEach(sgn => {
      const px = sgn * 32, py = -425;
      c.fillStyle = ARMAN_PALETTE.DENIM;
      c.fillRect(px - 14, py, 28, 26);
      c.strokeStyle = ARMAN_PALETTE.DENIM_SEAM; c.lineWidth = 1.2;
      c.strokeRect(px - 14, py, 28, 26);
      c.fillStyle = ARMAN_PALETTE.DENIM_L;
      c.beginPath(); c.moveTo(px - 15, py); c.lineTo(px + 15, py); c.lineTo(px, py + 9); c.closePath(); c.fill();
      c.fillStyle = '#caa06a'; c.beginPath(); c.arc(px, py + 4.5, 2.2, 0, Math.PI * 2); c.fill();
    });

    // Denim Seams
    c.strokeStyle = ARMAN_PALETTE.DENIM_SEAM; c.lineWidth = 1.3; c.globalAlpha = 0.7;
    c.beginPath(); c.moveTo(-32, -400); c.lineTo(-32, -352); c.stroke();
    c.beginPath(); c.moveTo(32, -400); c.lineTo(32, -352); c.stroke();
    c.beginPath(); c.moveTo(-18, -472); c.lineTo(-18, -352); c.stroke();
    c.beginPath(); c.moveTo(18, -472); c.lineTo(18, -352); c.stroke();
    c.globalAlpha = 1;
    c.restore();

    // 4. Arms
    [-1, 1].forEach((sgn, idx) => {
      const arm = idx === 0 ? st.armL : st.armR;
      const sh = arm[0], el = arm[1];
      const S = { x: sgn * 56, y: -468 + br * 0.4 };
      const d1 = { x: sgn * Math.sin(sh), y: Math.cos(sh) };
      const E = { x: S.x + d1.x * 105, y: S.y + d1.y * 105 };
      const a2 = sh - el;
      const d2 = { x: sgn * Math.sin(a2), y: Math.cos(a2) };
      const Wp = { x: E.x + d2.x * 96, y: E.y + d2.y * 96 };

      // Sleeve
      c.strokeStyle = ARMAN_PALETTE.DENIM; c.lineCap = 'round'; c.lineWidth = 26;
      c.beginPath(); c.moveTo(S.x, S.y); c.lineTo(E.x, E.y); c.stroke();
      c.lineWidth = 23; c.strokeStyle = ARMAN_PALETTE.DENIM_D;
      c.beginPath(); c.moveTo(S.x, S.y); c.lineTo(E.x, E.y); c.stroke();

      // Cuff
      c.fillStyle = ARMAN_PALETTE.DENIM_L;
      c.beginPath(); c.arc(E.x, E.y, 14, 0, Math.PI * 2); c.fill();
      c.strokeStyle = ARMAN_PALETTE.DENIM_SEAM; c.lineWidth = 1.5; c.stroke();

      // Forearm
      c.lineWidth = 17; c.strokeStyle = ARMAN_PALETTE.SKIN;
      c.beginPath(); c.moveTo(E.x, E.y); c.lineTo(Wp.x, Wp.y); c.stroke();
      c.lineWidth = 14; c.strokeStyle = ARMAN_PALETTE.SKIN_D;
      c.beginPath(); c.moveTo(E.x, E.y); c.lineTo(Wp.x, Wp.y); c.stroke();

      // Hand
      c.save();
      c.translate(Wp.x + d2.x * 9, Wp.y + d2.y * 9);
      c.rotate(Math.atan2(d2.y, d2.x) - Math.PI / 2);
      c.fillStyle = ARMAN_PALETTE.SKIN;

      if (sgn > 0 && st.poseName === 'point') {
        c.beginPath(); c.ellipse(0, 0, 9, 12, 0, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.ellipse(3, 16, 4, 10, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = ARMAN_PALETTE.SKIN_D;
        c.beginPath(); c.arc(-3, 6, 5, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.arc(-5, -1, 4.5, 0, Math.PI * 2); c.fill();
      } else if (st.poseName === 'pockets') {
        c.beginPath(); c.ellipse(0, 2, 8, 10, 0, 0, Math.PI * 2); c.fill();
      } else {
        c.beginPath(); c.ellipse(0, 2, 8.5, 13, 0, 0, Math.PI * 2); c.fill();
        c.strokeStyle = ARMAN_PALETTE.SKIN_XD; c.lineWidth = 1.4;
        for (let f = -1; f <= 1; f++) {
          c.beginPath(); c.moveTo(f * 4.5, -3); c.lineTo(f * 5, 10); c.stroke();
        }
        c.beginPath(); c.moveTo(sgn * -6, -2); c.quadraticCurveTo(sgn * -12, 4, sgn * -7, 8); c.stroke();
      }
      c.restore();

      c.fillStyle = ARMAN_PALETTE.DENIM_L;
      c.beginPath(); c.arc(S.x, S.y + 2, 9, 0, Math.PI * 2); c.fill();
    });

    // 5. Head & Facial Features
    c.save();
    c.translate(0, br);
    c.fillStyle = ARMAN_PALETTE.SKIN_D;
    c.fillRect(-12, -500, 24, 30);
    c.strokeStyle = ARMAN_PALETTE.SKIN_XD; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(-3, -484); c.lineTo(0, -481); c.lineTo(3, -484); c.stroke();

    c.translate(0, -535);
    c.rotate(st.tilt);

    // Ears
    [-1, 1].forEach(sgn => {
      c.fillStyle = ARMAN_PALETTE.SKIN;
      c.beginPath(); c.ellipse(sgn * 45, 0, 8.5, 13, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = ARMAN_PALETTE.SKIN_XD;
      c.beginPath(); c.ellipse(sgn * 45, 0, 4.5, 7.5, 0, 0, Math.PI * 2); c.fill();
    });

    // Face Oval
    const fg = c.createRadialGradient(-14, -20, 10, 0, 0, 60);
    fg.addColorStop(0, armanShade(ARMAN_PALETTE.SKIN, 1.06));
    fg.addColorStop(0.7, ARMAN_PALETTE.SKIN);
    fg.addColorStop(1, ARMAN_PALETTE.SKIN_D);
    c.fillStyle = fg;
    c.beginPath(); c.ellipse(0, 0, 46, 52, 0, 0, Math.PI * 2); c.fill();

    // Groomed Stubble Beard
    c.fillStyle = ARMAN_PALETTE.BEARD_SOFT;
    c.beginPath();
    c.moveTo(-38, 2); c.quadraticCurveTo(-42, 34, -22, 48); c.quadraticCurveTo(0, 54, 22, 48);
    c.quadraticCurveTo(42, 34, 38, 2); c.quadraticCurveTo(30, 28, 0, 32); c.quadraticCurveTo(-30, 28, -38, 2);
    c.closePath(); c.fill();

    c.strokeStyle = ARMAN_PALETTE.BEARD; c.lineWidth = 2.2; c.globalAlpha = 0.8;
    c.beginPath();
    c.moveTo(-36, 12); c.quadraticCurveTo(-38, 36, -20, 48); c.quadraticCurveTo(0, 53, 20, 48); c.quadraticCurveTo(38, 36, 36, 12);
    c.stroke(); c.globalAlpha = 1;

    // Eyes
    [-1, 1].forEach(sgn => {
      const ex = sgn * 22, ey = -6;
      c.strokeStyle = 'rgba(120,70,40,0.35)'; c.lineWidth = 1.8;
      c.beginPath(); c.ellipse(ex, ey - 4, 12, Math.max(1, 13 * st.eyeScale), 0, Math.PI * 1.12, Math.PI * 1.88); c.stroke();

      c.save();
      c.beginPath(); c.ellipse(ex, ey, 11, Math.max(0.8, 12 * st.eyeScale), 0, 0, Math.PI * 2); c.clip();
      c.fillStyle = '#ffffff'; c.fillRect(ex - 12, ey - 14, 24, 28);
      if (st.eyeScale > 0.25) {
        c.fillStyle = ARMAN_PALETTE.IRIS;
        c.beginPath(); c.arc(ex + gzX, ey + gzY + 1, 7.5, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#0f0b09';
        c.beginPath(); c.arc(ex + gzX, ey + gzY + 1, 3.6, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#ffffff';
        c.beginPath(); c.arc(ex + gzX - 2.5, ey + gzY - 2.5, 2.3, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.arc(ex + gzX + 2.5, ey + gzY + 2.5, 1.2, 0, Math.PI * 2); c.fill();
      }
      c.restore();

      c.strokeStyle = '#181214'; c.lineWidth = 3.2; c.lineCap = 'round';
      c.beginPath(); c.ellipse(ex, ey, 11, Math.max(0.8, 12 * st.eyeScale), 0, Math.PI * 1.06, Math.PI * 1.94); c.stroke();
    });

    // Eyebrows
    c.strokeStyle = ARMAN_PALETTE.HAIR; c.lineWidth = 5.8; c.lineCap = 'round';
    [-1, 1].forEach(sgn => {
      const lift = -5 * st.browLift, sadIn = -4.5 * st.browSad;
      c.beginPath();
      c.moveTo(sgn * 39, -26 + lift);
      c.quadraticCurveTo(sgn * 25, -31 + lift, sgn * 9, -26 + lift + sadIn);
      c.stroke();
    });

    // Nose
    c.strokeStyle = ARMAN_PALETTE.SKIN_XD; c.lineWidth = 2.2;
    c.beginPath(); c.moveTo(1, -12); c.lineTo(-1, 8); c.quadraticCurveTo(0, 14, 6, 13); c.stroke();
    c.fillStyle = 'rgba(100,50,20,0.4)';
    [-1, 1].forEach(sgn => { c.beginPath(); c.arc(sgn * 4.5, 13.5, 1.2, 0, Math.PI * 2); c.fill(); });

    // Mouth Visemes
    const mOpen = st.mouthOpen;
    if (mOpen > 0.05) {
      const mw = (11 + 4 * st.smile) * (st.mouthWidth || 1);
      const mh = 3 + 14 * mOpen;
      c.fillStyle = '#68241e';
      c.beginPath(); c.ellipse(0, 27 + mh * 0.28, mw, mh, 0, 0, Math.PI * 2); c.fill();
      if (mh > 5.5) {
        c.save(); c.beginPath(); c.ellipse(0, 27 + mh * 0.28, mw, mh, 0, 0, Math.PI * 2); c.clip();
        c.fillStyle = '#ffffff'; c.fillRect(-mw, 27 + mh * 0.28 - mh, mw * 2, mh * 0.65);
        if (mOpen > 0.3) {
          c.fillStyle = '#b85c50';
          c.beginPath(); c.ellipse(0, 27 + mh * 0.28 + mh * 0.55, mw * 0.65, mh * 0.45, 0, 0, Math.PI * 2); c.fill();
        }
        c.restore();
      }
      c.strokeStyle = ARMAN_PALETTE.LIP; c.lineWidth = 2; c.beginPath();
      c.ellipse(0, 27 + mh * 0.28, mw, mh, 0, 0, Math.PI * 2); c.stroke();
    } else {
      c.strokeStyle = ARMAN_PALETTE.LIP; c.lineWidth = 3; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(-11, 26.5);
      c.quadraticCurveTo(0, 26.5 + 4 + 4 * st.smile, 11, 26.5);
      c.stroke();
      c.strokeStyle = ARMAN_PALETTE.SKIN_XD; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(-4, 33); c.lineTo(4, 33); c.stroke();
    }

    // Modern Faded Pompadour Hair
    c.fillStyle = '#261b1e';
    c.beginPath(); c.moveTo(-44, -18); c.lineTo(-46, -35); c.lineTo(-38, -48); c.lineTo(-44, -18); c.fill();
    c.beginPath(); c.moveTo(44, -18); c.lineTo(46, -35); c.lineTo(38, -48); c.lineTo(44, -18); c.fill();

    c.fillStyle = ARMAN_PALETTE.HAIR;
    c.beginPath();
    c.moveTo(-46, -30);
    c.bezierCurveTo(-52, -54, -36, -74, -18, -78);
    c.bezierCurveTo(-10, -90, 8, -92, 22, -84);
    c.bezierCurveTo(38, -88, 54, -72, 48, -45);
    c.bezierCurveTo(46, -32, 42, -26, 36, -36);
    c.bezierCurveTo(24, -42, 6, -42, -6, -40);
    c.bezierCurveTo(-22, -38, -36, -42, -46, -30);
    c.closePath(); c.fill();

    c.strokeStyle = ARMAN_PALETTE.HAIR_HL; c.lineWidth = 2.8; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-20, -72); c.quadraticCurveTo(0, -84, 18, -76); c.stroke();
    c.beginPath(); c.moveTo(-10, -64); c.quadraticCurveTo(12, -74, 28, -66); c.stroke();
    c.beginPath(); c.moveTo(-32, -56); c.quadraticCurveTo(-15, -68, 5, -62); c.stroke();

    c.restore(); // Head
    c.restore(); // Actor Root
  }
}

if (typeof window !== 'undefined') {
  window.ArmanActor = ArmanActor;
  window.ARMAN_PALETTE = ARMAN_PALETTE;
  window.ARMAN_EXPR = ARMAN_EXPR;
  window.ARMAN_POSES = ARMAN_POSES;
}


export { ArmanActor, ARMAN_EXPR, ARMAN_POSES };
