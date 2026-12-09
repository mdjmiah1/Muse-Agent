// @ts-nocheck
/* PowersOfTen: লেভেল-দৃশ্য, স্কেল-রিং, HUD ও টাইমিং-এর পুরো লজিক। নতুন সাবজেক্ট যোগ করতে ৪টা level ফাংশন লিখে LEVELS ও defaultData-তে বসান। */
var PotCore = (function () {
  var VW = 1600, VH = 900, CX = 800, CY = 450, RT = 80, F = 10;

  /* ---------- helpers ---------- */
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function smooth(a, b, x) { var k = clamp((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); }
  function rnd(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function bn(str) { return String(str).replace(/[0-9]/g, function (d) { return "০১২৩৪৫৬৭৮৯".charAt(+d); }); }
  function n1(x) { return x.toFixed(1); }
  function C(x, y, r, fill, extra) { return '<circle cx="' + n1(x) + '" cy="' + n1(y) + '" r="' + n1(r) + '" fill="' + fill + '" ' + (extra || "") + "/>"; }
  function E(x, y, rx, ry, fill, extra, rot) { return '<ellipse cx="' + n1(x) + '" cy="' + n1(y) + '" rx="' + n1(rx) + '" ry="' + n1(ry) + '" fill="' + fill + '" ' + (rot ? 'transform="rotate(' + n1(rot) + " " + n1(x) + " " + n1(y) + ')" ' : "") + (extra || "") + "/>"; }
  function R(x, y, w, h, rx, fill, extra) { return '<rect x="' + n1(x) + '" y="' + n1(y) + '" width="' + n1(w) + '" height="' + n1(h) + '" rx="' + rx + '" fill="' + fill + '" ' + (extra || "") + "/>"; }
  function L(x1, y1, x2, y2, stroke, w, extra) { return '<line x1="' + n1(x1) + '" y1="' + n1(y1) + '" x2="' + n1(x2) + '" y2="' + n1(y2) + '" stroke="' + stroke + '" stroke-width="' + w + '" ' + (extra || "") + "/>"; }
  function vis(x, y, r, vb) { return x + r >= vb.x0 && x - r <= vb.x1 && y + r >= vb.y0 && y - r <= vb.y1; }
  var BG = '<rect x="-400" y="-800" width="2600" height="2500" ';

  /* ================= SUBJECT: LEAF ================= */
  function leaf0(t, vb) {
    var o = BG + 'fill="url(#gSky)"/>';
    o += '<g transform="translate(800 450) rotate(-12)">';
    o += '<path d="M-1100 0 C-700 -640 700 -640 1100 0 C700 640 -700 640 -1100 0 Z" fill="url(#gLeaf)" stroke="#1b6a34" stroke-width="10"/>';
    o += L(-1100, 0, 1100, 0, "#c9f08a", 14, 'stroke-linecap="round"');
    for (var i = -8; i <= 8; i++) {
      if (i === 0) continue;
      var x = i * 120, s = i > 0 ? 1 : 1;
      o += L(x, 0, x + 90, -300 + Math.abs(i) * 8, "#b6e676", 6, 'stroke-linecap="round" opacity=".75"');
      o += L(x, 0, x + 90, 300 - Math.abs(i) * 8, "#b6e676", 6, 'stroke-linecap="round" opacity=".75"');
    }
    range(70).forEach(function (k) { o += C((rnd(k) - 0.5) * 1700, (rnd(k + 70) - 0.5) * 560, 3 + rnd(k + 9) * 3, "#9bd96a", 'opacity=".5"'); });
    o += "</g>";
    [[330, 210, 22], [1230, 640, 30], [1330, 300, 16], [260, 700, 18]].forEach(function (d) {
      o += C(d[0], d[1], d[2], "#bfeaff", 'opacity=".55" stroke="#fff" stroke-opacity=".8" stroke-width="2"') + C(d[0] - d[2] * 0.3, d[1] - d[2] * 0.35, d[2] * 0.28, "#fff", 'opacity=".9"');
    });
    return o;
  }
  function leaf1(t, vb) {
    var o = BG + 'fill="#2b7a3d"/>', cw = 130, ch = 180;
    for (var i = -9; i <= 9; i++) for (var j = -7; j <= 7; j++) {
      var x = CX + i * cw, y = CY + j * ch + ((i & 1) ? ch / 2 : 0), id = i * 31 + j * 7 + 100;
      if (!vis(x, y, 100, vb)) continue;
      o += R(x - 58, y - 82, 116, 164, 28, "#46a455", 'stroke="#1b5a2b" stroke-width="7"');
      o += E(x, y + (rnd(id) - 0.5) * 20, 30, 56, "#c6ebb0", 'opacity=".35"');
      for (var k = 0; k < 4; k++) {
        var px = x + (k < 2 ? -38 : 38) + (rnd(id + k) - 0.5) * 12 + Math.sin(t * 0.03 + id + k) * 2;
        var py = y + (k % 2 ? -46 : 46) + (rnd(id + k + 9) - 0.5) * 16;
        o += E(px, py, 15, 9.5, "#1fa84a", 'stroke="#0f6a2c" stroke-width="2.5"', rnd(id + k + 3) * 80 - 40);
      }
    }
    o += E(CX, CY, 66, 44, "#27b552", 'stroke="#0f6a2c" stroke-width="5"');
    return o;
  }
  function leaf2(t, vb) {
    var o = BG + 'fill="url(#gStroma)"/>';
    for (var i = -4; i <= 6; i++) for (var j = -4; j <= 5; j++) {
      var x = CX + i * 280 + ((j & 1) ? 140 : 0) + (i || j ? (rnd(i * 9 + j) - 0.5) * 60 : 0), y = CY + j * 210 + (i || j ? (rnd(i + j * 13) - 0.5) * 50 : 0);
      if (!vis(x, y, 150, vb)) continue;
      var big = (i === 0 && j === 0), w = big ? 230 : 150, n = big ? 7 : 5, dy = big ? 22 : 17;
      for (var k = 0; k < n; k++) o += R(x - w / 2, y - (n * dy) / 2 + k * dy, w, dy - 5, 8, "#1f8a3d", 'stroke="#0f4a22" stroke-width="3"');
      if (!big) o += L(x + w / 2, y, x + 130, y + 40, "#2a9a4c", 5);
    }
    range(14).forEach(function (k) { o += C(CX + (rnd(k + 400) - 0.5) * 1700, CY + (rnd(k + 440) - 0.5) * 1200, 12 + rnd(k) * 12, "#f2b84a", 'opacity=".85"'); });
    return o;
  }
  function leaf3(t, vb) {
    var o = BG + 'fill="url(#gDeep)"/>';
    range(40).forEach(function (k) { o += C(CX + (rnd(k) - 0.5) * 1900 + Math.sin(t * 0.02 + k) * 14, CY + (rnd(k + 50) - 0.5) * 1300, 6 + rnd(k + 9) * 12, "#2fe0a0", 'opacity=".12"'); });
    var rings = [[-120, 0], [120, 0], [0, -120], [0, 120]], verts = [];
    rings.forEach(function (rc) {
      var base = Math.atan2(-rc[1], -rc[0]), pts = [];
      for (var k = 0; k < 5; k++) { var a = base + k * 2 * Math.PI / 5; pts.push([CX + rc[0] + 46 * Math.cos(a), CY + rc[1] + 46 * Math.sin(a)]); }
      o += '<polygon points="' + pts.map(function (p) { return n1(p[0]) + "," + n1(p[1]); }).join(" ") + '" fill="#2c6a58" fill-opacity=".55" stroke="#6af0c0" stroke-width="5" stroke-linejoin="round"/>';
      pts.forEach(function (p) { verts.push(p); });
    });
    var br = [[-88, -88], [88, -88], [-88, 88], [88, 88]];
    br.forEach(function (b) {
      var bx = CX + b[0], by = CY + b[1];
      var near = verts.slice().sort(function (p, q) { return Math.hypot(p[0] - bx, p[1] - by) - Math.hypot(q[0] - bx, q[1] - by); }).slice(0, 2);
      near.forEach(function (p) { o += L(bx, by, p[0], p[1], "#6af0c0", 5); });
    });
    br.forEach(function (b) { o += C(CX + b[0], CY + b[1], 11, "#5a6272", 'stroke="#222a36" stroke-width="2"'); });
    rings.forEach(function (rc) {
      var nx = CX + rc[0] * 0.63, ny = CY + rc[1] * 0.63;
      o += L(CX, CY, nx, ny, "#cfe9ff", 3, 'stroke-dasharray="6 6"') + C(nx, ny, 17, "#4a7dff", 'stroke="#1c3a99" stroke-width="3"');
    });
    // phytol tail
    var tail = "M" + (CX + 166) + " " + (CY + 40), tx = CX + 166, ty = CY + 40;
    for (var k = 0; k < 16; k++) { tx += 62; ty += (k % 2 ? 26 : -26); tail += " L" + tx + " " + ty; }
    o += '<path d="' + tail + '" fill="none" stroke="#8fe8c4" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" opacity=".8"/>';
    o += C(CX, CY, 38, "#eceaf6", 'stroke="#8a86a8" stroke-width="4"') + '<text x="' + CX + '" y="' + (CY + 9) + '" text-anchor="middle" font-size="26" font-weight="700" fill="#2a2640">Mg</text>';
    // photon
    var ph = (t * 6) % 900;
    for (var q = 0; q < 14; q++) {
      var pp = ph - q * 22; if (pp < 0 || pp > 560) continue;
      var px2 = 160 + pp * 1.15, py2 = 120 + pp * 0.55 + Math.sin(pp * 0.08) * 16;
      o += C(px2, py2, 14 - q * 0.8, "#ffe66a", 'opacity="' + (1 - q / 15) + '"');
    }
    return o;
  }

  /* ================= SUBJECT: BODY ================= */
  function body0(t, vb) {
    var o = BG + 'fill="url(#gIndigo)"/>';
    o += '<g stroke="#a65f3f" stroke-width="5" fill="url(#gSkin)">';
    o += R(560, 300, 480, 560, 90, "url(#gSkin)");
    [[570, 90, 70, 330, -6], [655, 60, 78, 400, -2], [745, 40, 82, 420, 3], [840, 70, 76, 380, 8]].forEach(function (f, i) {
      var x = 560 + 10 + i * 118, h = [300, 360, 340, 270][i], rot = [-8, -2, 3, 9][i];
      o += '<g transform="rotate(' + rot + " " + (x + 40) + ' 330)">' + R(x, 330 - h, 84, h + 40, 40, "url(#gSkin)") + E(x + 42, 330 - h + 38, 22, 28, "#f8d9c0", 'stroke="none" opacity=".85"') + "</g>";
    });
    o += '<g transform="rotate(-40 580 650)">' + R(380, 560, 330, 100, 50, "url(#gSkin)") + "</g>";
    o += "</g>";
    o += '<path d="M640 520 Q800 580 960 520 M650 620 Q800 680 950 620" fill="none" stroke="#c8805a" stroke-width="5" stroke-linecap="round" opacity=".6"/>';
    return o;
  }
  function body1(t, vb) {
    var o = BG + 'fill="#8b3d6b"/>', s = 74, tones = ["#f3a8a0", "#ee9a9a", "#f6b6a8", "#e98fa0"];
    for (var i = -12; i <= 12; i++) for (var j = -10; j <= 10; j++) {
      var x = CX + 1.5 * s * i, y = CY + Math.sqrt(3) * s * (j + ((i & 1) ? 0.5 : 0));
      if (!vis(x, y, s, vb)) continue;
      var pts = [];
      for (var k = 0; k < 6; k++) { var a = k * Math.PI / 3; pts.push(n1(x + (s - 3) * Math.cos(a)) + "," + n1(y + (s - 3) * Math.sin(a))); }
      var id = i * 17 + j * 5 + 300;
      o += '<polygon points="' + pts.join(" ") + '" fill="' + tones[Math.floor(rnd(id) * 4)] + '" stroke="#b9577f" stroke-width="6" stroke-linejoin="round"/>';
      if (i || j) o += C(x + (rnd(id + 1) - 0.5) * 16, y + (rnd(id + 2) - 0.5) * 16, 15, "#a24a8a", 'opacity=".85"');
    }
    o += C(CX, CY, 34, "#7a2f86", 'stroke="#4d1a5c" stroke-width="4"') + C(CX + 8, CY - 6, 10, "#b05acb");
    return o;
  }
  function body2(t, vb) {
    var o = BG + 'fill="url(#gCyto)"/>';
    range(26).forEach(function (k) {
      var a = rnd(k) * 6.28, r = 470 + rnd(k + 5) * 420, x = CX + Math.cos(a) * r, y = CY + Math.sin(a) * r * 0.8;
      if (!vis(x, y, 100, vb)) return;
      o += E(x, y, 70, 34, "#f6b04a", 'stroke="#a8641c" stroke-width="5"', rnd(k + 9) * 180) + E(x, y, 46, 12, "#d98a2a", 'opacity=".6"', rnd(k + 9) * 180);
    });
    range(14).forEach(function (k) {
      var a = rnd(k + 100) * 6.28, r = 480 + rnd(k + 120) * 300, x = CX + Math.cos(a) * r, y = CY + Math.sin(a) * r * 0.8;
      o += '<path d="M' + n1(x - 120) + " " + n1(y) + " q40 -50 80 0 t80 0 t80 0 t80 0" + '" fill="none" stroke="#e08ab0" stroke-width="12" stroke-linecap="round" opacity=".7"/>';
    });
    o += C(CX, CY, 400, "#6e3fa8", 'stroke="#b78cf0" stroke-width="14"') + C(CX, CY, 372, "none", 'stroke="#4a2680" stroke-width="5"');
    range(36).forEach(function (k) { var a = k / 36 * 6.28; o += C(CX + Math.cos(a) * 400, CY + Math.sin(a) * 400, 9, "#2a1450"); });
    o += C(CX + 200, CY - 170, 74, "#3e2070", 'stroke="#1f0f3d" stroke-width="5"');
    range(16).forEach(function (k) {
      var a = rnd(k + 200) * 6.28, r = rnd(k + 230) * 300, x = CX + Math.cos(a) * r, y = CY + Math.sin(a) * r;
      o += '<path d="M' + n1(x - 80) + " " + n1(y) + " q30 -60 60 0 t60 0 t60 0" + '" fill="none" stroke="#c9a3f5" stroke-width="9" stroke-linecap="round" opacity=".75"/>';
    });
    o += '<path d="M' + (CX - 120) + " " + CY + " q40 -70 80 0 t80 0 t80 0" + '" fill="none" stroke="#e7d2ff" stroke-width="10" stroke-linecap="round"/>';
    return o;
  }
  function body3(t, vb) {
    var o = BG + 'fill="url(#gNavy)"/>', ph = t * 0.045;
    var cols = [["#ffb347", "#ffd98a"], ["#5be38a", "#b0f5c8"]];
    var rungs = "", back = "", s1 = [], s2 = [];
    for (var x = -200; x <= 1800; x += 10) {
      var a = x / 62 + ph, y1 = CY + 150 * Math.sin(a), y2 = CY - 150 * Math.sin(a);
      s1.push(n1(x) + "," + n1(y1)); s2.push(n1(x) + "," + n1(y2));
    }
    for (var x2 = -200; x2 <= 1800; x2 += 31) {
      if (x2 < vb.x0 - 40 || x2 > vb.x1 + 40) continue;
      var a2 = x2 / 62 + ph, ya = CY + 150 * Math.sin(a2), yb = CY - 150 * Math.sin(a2), depth = Math.cos(a2), idx = Math.round(x2 / 31) % 2 ? 0 : 1;
      var c = cols[idx];
      rungs += L(x2, ya, x2, yb, c[0], 10, 'opacity="' + (0.45 + 0.4 * Math.abs(depth)) + '" stroke-linecap="round"');
      rungs += L(x2, (ya + yb) / 2, x2, yb, c[1], 10, 'opacity="' + (0.45 + 0.4 * Math.abs(depth)) + '" stroke-linecap="round"');
    }
    o += rungs;
    o += '<polyline points="' + s1.join(" ") + '" fill="none" stroke="#ff5d8f" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>';
    o += '<polyline points="' + s2.join(" ") + '" fill="none" stroke="#4ad0ff" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" opacity=".92"/>';
    return o;
  }

  /* ================= SUBJECT: WATER DROP ================= */
  function drop0(t, vb) {
    var o = BG + 'fill="url(#gTeal)"/>';
    o += '<path d="M800 110 C1010 330 1120 490 1020 650 C940 780 660 780 580 650 C480 490 590 330 800 110 Z" fill="url(#gDrop)" stroke="#d6f4ff" stroke-width="8" stroke-opacity=".8"/>';
    o += '<path d="M690 390 C650 470 650 560 700 620" fill="none" stroke="#fff" stroke-width="18" stroke-linecap="round" opacity=".6"/>';
    o += E(930, 650, 60, 26, "#ffffff", 'opacity=".18"', -20);
    return o;
  }
  function drop1(t, vb) {
    var o = BG + 'fill="url(#gWater)"/>';
    range(60).forEach(function (k) {
      var x = -150 + rnd(k) * 1900 + Math.sin(t * 0.02 + k) * 12, y = -300 + rnd(k + 70) * 1500 + Math.cos(t * 0.017 + k) * 12;
      if (!vis(x, y, 90, vb)) return;
      var ty = k % 4;
      if (ty === 0) { o += E(x, y, 62, 24, "#d9e8a8", 'stroke="#8aa04a" stroke-width="4"', rnd(k) * 180) + range(10).map(function (q) { var a = q / 10 * 6.28; return ""; }).join(""); }
      else if (ty === 1) { o += C(x, y, 26, "#ffd36a", 'stroke="#b8861c" stroke-width="4"') + C(x, y, 12, "#ffeeb0"); }
      else if (ty === 2) { o += '<polygon points="' + [[x, y - 30], [x + 28, y + 20], [x - 28, y + 20]].map(function (p) { return n1(p[0]) + "," + n1(p[1]); }).join(" ") + '" fill="#9be0c0" stroke="#3d8a68" stroke-width="4"/>'; }
      else { o += C(x, y, 16 + rnd(k) * 12, "#ffffff", 'opacity=".25" stroke="#fff" stroke-opacity=".6" stroke-width="2"'); }
    });
    range(7).forEach(function (k) { o += C(CX + (rnd(k + 300) - 0.5) * 100, CY + (rnd(k + 320) - 0.5) * 70, 5 + rnd(k) * 3, "#2a5a3a"); });
    return o;
  }
  function drop2(t, vb) {
    var o = BG + 'fill="#14486a"/>';
    function rod(x, y, w, h, rot, col, k, big) {
      var s = E(x, y, w, h, col, 'stroke="#0a2a40" stroke-width="' + (big ? 8 : 4) + '"', rot);
      var a = rot * Math.PI / 180, tx = x - Math.cos(a) * w, ty = y - Math.sin(a) * w, d = "M" + n1(tx) + " " + n1(ty);
      for (var q = 1; q <= 8; q++) { d += " L" + n1(tx - Math.cos(a) * q * (big ? 40 : 22) + Math.sin(a) * Math.sin(t * 0.18 + q + k) * (big ? 22 : 12)) + " " + n1(ty - Math.sin(a) * q * (big ? 40 : 22) - Math.cos(a) * Math.sin(t * 0.18 + q + k) * (big ? 22 : 12)); }
      return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + (big ? 7 : 4) + '" stroke-linecap="round" opacity=".8"/>' + s + E(x + Math.cos(a) * w * 0.3, y + Math.sin(a) * w * 0.3, w * 0.5, h * 0.4, "#fff", 'opacity=".18"', rot);
    }
    range(46).forEach(function (k) {
      var x = -150 + rnd(k) * 1900, y = -300 + rnd(k + 70) * 1500;
      if (!vis(x, y, 160, vb) || (Math.abs(x - CX) < 200 && Math.abs(y - CY) < 160)) return;
      if (k % 3 === 0) o += C(x, y, 34, "#ff8a5c", 'stroke="#8a3a18" stroke-width="4"');
      else o += rod(x, y, 50 + rnd(k + 3) * 20, 22, rnd(k + 5) * 180, k % 3 === 1 ? "#7be07a" : "#c58cf0", k, false);
    });
    o += rod(CX, CY, 150, 60, -14, "#7be07a", 99, true);
    return o;
  }
  function drop3(t, vb) {
    var o = BG + 'fill="url(#gNavy2)"/>', pos = [];
    for (var i = -8; i <= 8; i++) for (var j = -7; j <= 7; j++) {
      var id = i * 29 + j * 3 + 700, x = CX + i * 190 + (rnd(id) - 0.5) * 80 + (j & 1 ? 95 : 0), y = CY + j * 150 + (rnd(id + 1) - 0.5) * 60;
      if (!vis(x, y, 150, vb)) continue;
      pos.push([x + Math.sin(t * 0.07 + id) * 12, y + Math.cos(t * 0.06 + id) * 12, rnd(id + 2) * 360 + t * (rnd(id + 3) - 0.5) * 2, i === 0 && j === 0]);
    }
    for (var a = 0; a < pos.length; a++) for (var b = a + 1; b < pos.length; b++) {
      var dd = Math.hypot(pos[a][0] - pos[b][0], pos[a][1] - pos[b][1]);
      if (dd < 230) o += L(pos[a][0], pos[a][1], pos[b][0], pos[b][1], "#7be8ff", 3, 'stroke-dasharray="6 9" opacity=".35"');
    }
    pos.forEach(function (p) {
      var k = p[3] ? 1.5 : 1, r = p[2] * Math.PI / 180, x = p[0], y = p[1];
      [-52.25, 52.25].forEach(function (d) {
        var a = r + d * Math.PI / 180;
        o += L(x, y, x + Math.cos(a) * 56 * k, y + Math.sin(a) * 56 * k, "#dfe8f5", 7 * k) + C(x + Math.cos(a) * 62 * k, y + Math.sin(a) * 62 * k, 16 * k, "#ffffff", 'stroke="#8aa0c0" stroke-width="2"');
      });
      o += C(x, y, 28 * k, "#ff4a4a", 'stroke="#8a1c1c" stroke-width="3"');
    });
    return o;
  }

  function range(n) { var r = []; for (var i = 0; i < n; i++) r.push(i); return r; }

  var LEVELS = { leaf: [leaf0, leaf1, leaf2, leaf3], body: [body0, body1, body2, body3], drop: [drop0, drop1, drop2, drop3] };

  var defaultData = {
    leaf: {
      title: "সবুজ পাতার ভেতরে", exps: [0, -3, -6, -9],
      levels: [
        { name: "সবুজ পাতা", caption: "গাছের নিজের খাদ্য-কারখানা" },
        { name: "পাতার কোষ", caption: "সারি সারি কোষে ঠাসা সবুজ কলা" },
        { name: "ক্লোরোপ্লাস্ট", caption: "যেখানে আলো ধরা পড়ে" },
        { name: "ক্লোরোফিল অণু", caption: "আলো শুষে নেয় ম্যাগনেসিয়াম-কেন্দ্রিক রিং" }
      ]
    },
    body: {
      title: "আমাদের শরীরের ভেতরে", exps: [0, -3, -6, -9],
      levels: [
        { name: "মানুষের হাত", caption: "আমাদের প্রতিদিনের সঙ্গী" },
        { name: "ত্বকের কোষ", caption: "ঘন সারিতে সাজানো লক্ষ কোষ" },
        { name: "কোষের নিউক্লিয়াস", caption: "কোষের নিয়ন্ত্রণকক্ষ" },
        { name: "ডিএনএ", caption: "জীবনের নির্দেশিকা, প্যাঁচানো সিঁড়ি" }
      ]
    },
    drop: {
      title: "এক ফোঁটা পানি", exps: [0, -3, -6, -9],
      levels: [
        { name: "পানির ফোঁটা", caption: "দেখতে স্বচ্ছ, ভেতরে অনেক কিছু" },
        { name: "অণুজীবের জগৎ", caption: "শ্যাওলা, ডায়াটম আর আদ্যপ্রাণী" },
        { name: "ব্যাকটেরিয়া", caption: "লেজ নেড়ে সাঁতরে বেড়ায়" },
        { name: "পানির অণু", caption: "একটা অক্সিজেন, দুটো হাইড্রোজেন" }
      ]
    }
  };
  var defaultCfg = {
    holdStart: 24, zoomFrames: 270, holdEnd: 36,
    accent: "#7be8ff",
    font: "Hind Siliguri, Noto Sans Bengali, sans-serif"
  };

  function total(cfg) { return cfg.holdStart + cfg.zoomFrames + cfg.holdEnd; }
  function progress(f, cfg) {
    var x = clamp((f - cfg.holdStart) / cfg.zoomFrames, 0, 1), sm = x * x * (3 - 2 * x);
    return 3 * (0.55 * x + 0.45 * sm);
  }
  function expText(e) {
    var neg = e < -0.04, a = Math.abs(e), r = Math.abs(a - Math.round(a)) < 0.05 ? String(Math.round(a)) : a.toFixed(1);
    return (neg ? "−" : "") + bn(r);
  }
  function sup(e, size, dy) {
    return "১০" + '<tspan dy="-' + dy + '" font-size="' + size + '">' + expText(e) + '</tspan><tspan dy="' + dy + '"> মি</tspan>';
  }

  function render(sub, f, cfg, data) {
    cfg = cfg || defaultCfg; data = data || defaultData;
    var d = data[sub], u = progress(f, cfg), tot = total(cfg), acc = cfg.accent, fnt = cfg.font;
    var fade = Math.min(smooth(0, 8, f), 1 - smooth(tot - 8, tot, f));
    function m(k) { return Math.pow(F, u - k); }
    var o = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + VW + " " + VH + '" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">';
    o += "<defs>";
    o += '<linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a6dcef"/><stop offset="1" stop-color="#62b0cf"/></linearGradient>';
    o += '<linearGradient id="gLeaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8ed15a"/><stop offset="1" stop-color="#2f9e48"/></linearGradient>';
    o += '<radialGradient id="gStroma" cx="50%" cy="50%" r="70%"><stop offset="0" stop-color="#6cc25a"/><stop offset="1" stop-color="#3b8f4a"/></radialGradient>';
    o += '<radialGradient id="gDeep" cx="50%" cy="50%" r="75%"><stop offset="0" stop-color="#0f4a40"/><stop offset="1" stop-color="#04201f"/></radialGradient>';
    o += '<linearGradient id="gIndigo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b3d8a"/><stop offset="1" stop-color="#1e1f55"/></linearGradient>';
    o += '<linearGradient id="gSkin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6bf96"/><stop offset="1" stop-color="#dd8f68"/></linearGradient>';
    o += '<radialGradient id="gCyto" cx="50%" cy="50%" r="75%"><stop offset="0" stop-color="#e3a1c4"/><stop offset="1" stop-color="#b9588a"/></radialGradient>';
    o += '<radialGradient id="gNavy" cx="50%" cy="50%" r="75%"><stop offset="0" stop-color="#13285a"/><stop offset="1" stop-color="#070f26"/></radialGradient>';
    o += '<linearGradient id="gTeal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1c6a7a"/><stop offset="1" stop-color="#0c3a4e"/></linearGradient>';
    o += '<linearGradient id="gDrop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bff0ff"/><stop offset="1" stop-color="#3da2dc"/></linearGradient>';
    o += '<radialGradient id="gWater" cx="50%" cy="50%" r="75%"><stop offset="0" stop-color="#4aa6d6"/><stop offset="1" stop-color="#1d6a99"/></radialGradient>';
    o += '<radialGradient id="gNavy2" cx="50%" cy="50%" r="75%"><stop offset="0" stop-color="#16367a"/><stop offset="1" stop-color="#081634"/></radialGradient>';
    o += '<radialGradient id="vig" cx="50%" cy="50%" r="72%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient>';
    o += '<filter id="glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>';
    for (var k = 1; k < 4; k++) o += '<clipPath id="c' + k + '"><circle cx="' + CX + '" cy="' + CY + '" r="' + n1(Math.max(0.5, RT * m(k - 1))) + '"/></clipPath>';
    o += "</defs>";
    o += '<rect width="' + VW + '" height="' + VH + '" fill="#04080b"/>';
    o += '<g opacity="' + fade + '">';

    // levels
    for (var lv = 0; lv < 4; lv++) {
      var ml = m(lv);
      if (ml > 11.8) continue;
      var clipR = null;
      if (lv > 0) { var pm = m(lv - 1); if (pm < 0.05) continue; clipR = RT * pm; }
      var hx = 800, hy = 450;
      if (clipR !== null) { hx = Math.min(hx, clipR); hy = Math.min(hy, clipR); }
      var vb = { x0: CX - hx / ml - 80, x1: CX + hx / ml + 80, y0: CY - hy / ml - 80, y1: CY + hy / ml + 80 };
      o += (lv > 0 ? '<g clip-path="url(#c' + lv + ')">' : "<g>") + '<g transform="translate(' + CX + " " + CY + ") scale(" + ml.toFixed(5) + ") translate(" + (-CX) + " " + (-CY) + ')">' + LEVELS[sub][lv](f, vb) + "</g></g>";
    }

    // streaks
    o += '<g opacity=".16" transform="rotate(' + n1(f * 0.05) + " " + CX + " " + CY + ')">';
    range(32).forEach(function (i) {
      var a = i / 32 * Math.PI * 2;
      o += L(CX + 120 * Math.cos(a), CY + 120 * Math.sin(a), CX + 1000 * Math.cos(a), CY + 1000 * Math.sin(a), "#fff", 2, 'stroke-dasharray="40 130" stroke-dashoffset="' + n1(-u * 520 - i * 17) + '"');
    });
    o += "</g>";
    // flowing ripple rings
    range(5).forEach(function (i) {
      var ph = ((u * 1.0 + i / 5) % 1 + 1) % 1, r = 40 * Math.pow(24, ph);
      o += C(CX, CY, r, "none", 'stroke="' + acc + '" stroke-width="2" opacity="' + n1(Math.sin(Math.PI * ph) * 0.35) + '"');
    });
    // scale rings (edges of the nested targets)
    for (var k2 = 0; k2 < 3; k2++) {
      var r2 = RT * m(k2);
      if (r2 < 6 || r2 > 1100) continue;
      var op = (1 - smooth(650, 1050, r2)) * smooth(6, 40, r2);
      o += '<g opacity="' + n1(op) + '"><circle cx="' + CX + '" cy="' + CY + '" r="' + n1(r2) + '" fill="none" stroke="' + acc + '" stroke-width="4" filter="url(#glow)"/>';
      if (r2 > 70 && r2 < 800) o += '<text x="' + CX + '" y="' + n1(CY - r2 - 14) + '" text-anchor="middle" font-size="30" font-weight="700" fill="' + acc + '" font-family="' + fnt + '">' + sup(d.exps[k2 + 1], 18, 12) + "</text>";
      o += "</g>";
    }
    o += '<rect width="' + VW + '" height="' + VH + '" fill="url(#vig)"/>';
    o += C(CX, CY, 3, acc, 'opacity=".9"');

    // HUD
    o += '<text x="60" y="92" font-size="56" font-weight="700" fill="#f3f7ff" font-family="' + fnt + '">' + d.title + "</text>";
    o += '<text x="62" y="136" font-size="26" fill="' + acc + '" font-family="' + fnt + '">ম্যাক্রো থেকে মাইক্রো, ১০⁰ থেকে ১০⁻⁹ মিটার</text>';
    var i0 = Math.min(2, Math.floor(clamp(u, 0, 2.9999))), e = lerp(d.exps[i0], d.exps[i0 + 1], clamp(u - i0, 0, 1));
    o += '<text x="800" y="826" text-anchor="middle" font-size="86" font-weight="700" fill="#fff" font-family="' + fnt + '" filter="url(#glow)">' + sup(e, 48, 34) + "</text>";
    var idx = Math.round(clamp(u, 0, 3)), op2 = 1 - smooth(0.2, 0.5, Math.abs(u - idx));
    o += '<g opacity="' + n1(op2) + '"><text x="60" y="820" font-size="44" font-weight="700" fill="#f3f7ff" font-family="' + fnt + '">' + d.levels[idx].name + "</text>";
    o += '<text x="60" y="860" font-size="24" fill="' + acc + '" font-family="' + fnt + '">' + d.levels[idx].caption + "</text></g>";
    // ruler
    var ry0 = 230, ry1 = 700;
    o += L(1520, ry0, 1520, ry1, "#fff", 3, 'opacity=".5"');
    d.levels.forEach(function (lvd, i) {
      var y = ry0 + i * (ry1 - ry0) / 3, on = 1 - smooth(0.2, 0.9, Math.abs(u - i));
      o += L(1508, y, 1532, y, "#fff", 3, 'opacity=".7"');
      o += '<text x="1494" y="' + n1(y + 7) + '" text-anchor="end" font-size="22" fill="' + (on > 0.5 ? acc : "#c9d6e2") + '" font-weight="' + (on > 0.5 ? 700 : 500) + '" font-family="' + fnt + '">' + lvd.name + "</text>";
    });
    var my = ry0 + (u / 3) * (ry1 - ry0);
    o += '<polygon points="1540,' + n1(my) + " 1562," + n1(my - 11) + " 1562," + n1(my + 11) + '" fill="' + acc + '"/>';
    o += "</g></svg>";
    return o;
  }

  return { render: render, total: total, progress: progress, defaultData: defaultData, defaultCfg: defaultCfg, subjects: ["leaf", "body", "drop"] };
})();

export default PotCore;
