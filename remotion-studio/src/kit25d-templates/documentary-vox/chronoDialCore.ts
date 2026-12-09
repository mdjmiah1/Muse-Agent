// @ts-nocheck
/* ChronoDial: দৃশ্য, ডায়াল ও টাইমিং-এর পুরো লজিক। নতুন সাবজেক্ট যোগ করতে scene ফাংশন লিখে SCENES ও defaultData-তে বসান। */
var ChronoCore = (function () {
  var VW = 1600, VH = 900;

  /* ---------- math helpers ---------- */
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function smooth(a, b, x) { var k = clamp((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); }
  function easeIO(x) { x = clamp(x, 0, 1); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function rnd(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function hex2rgb(h) { h = h.replace("#", ""); return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)]; }
  function mix(a, b, k) {
    var A = hex2rgb(a), B = hex2rgb(b);
    return "rgb(" + Math.round(lerp(A[0], B[0], k)) + "," + Math.round(lerp(A[1], B[1], k)) + "," + Math.round(lerp(A[2], B[2], k)) + ")";
  }
  function pal(arr, s) {
    var i = Math.min(arr.length - 2, Math.floor(clamp(s, 0, arr.length - 1)));
    return mix(arr[i], arr[i + 1], clamp(s - i, 0, 1));
  }
  function bn(str) { return String(str).replace(/[0-9]/g, function (d) { return "০১২৩৪৫৬৭৮৯".charAt(+d); }); }
  function range(n) { var r = []; for (var i = 0; i < n; i++) r.push(i); return r; }
  function f1(x) { return (Math.round(x * 10) / 10); }

  /* ---------- 2.5D projection (plane x,y in [-250,250]) ---------- */
  function P(x, y, z) { return [500 + (x - y) * 0.8, 335 + (x + y) * 0.4 - (z || 0)]; }
  function SV(sum, v, z) { return P((sum + v) / 2, (sum - v) / 2, z || 0); }
  function pts(a) { return a.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" "); }
  function poly(a, fill, extra) { return '<polygon points="' + pts(a) + '" fill="' + fill + '" ' + (extra || "") + "/>"; }
  var CORN = [P(-250, -250, 0), P(250, -250, 0), P(250, 250, 0), P(-250, 250, 0)];

  function isoBox(x, y, w, d, h, wall, roof) {
    var top = [P(x, y, h), P(x + w, y, h), P(x + w, y + d, h), P(x, y + d, h)];
    var fl = [P(x, y + d, 0), P(x + w, y + d, 0), P(x + w, y + d, h), P(x, y + d, h)];
    var fr = [P(x + w, y, 0), P(x + w, y + d, 0), P(x + w, y + d, h), P(x + w, y, h)];
    return poly(fl, wall, 'stroke="rgba(0,0,0,.25)" stroke-width=".8"') +
      poly(fr, wall, 'stroke="rgba(0,0,0,.25)" stroke-width=".8"') +
      '<polygon points="' + pts(fr) + '" fill="rgba(0,0,0,.28)"/>' +
      poly(top, roof, 'stroke="rgba(0,0,0,.3)" stroke-width=".8"');
  }

  /* ================= SCENE: CITY ================= */
  function riverY(x) { return 40 * Math.sin(x / 100) - 20; }
  function sceneCity(s, t) {
    var o = "";
    o += poly(CORN, pal(["#8fae63", "#b3a67b", "#7d776c", "#5b6068"], s));
    // river
    var top = [], bot = [], cl = [];
    for (var x = -320; x <= 320; x += 20) { top.push(P(x, riverY(x) - 22, 0)); bot.unshift(P(x, riverY(x) + 22, 0)); cl.push(P(x, riverY(x), 0)); }
    o += poly(top.concat(bot), "#3e7fa8", 'stroke="#cdbd96" stroke-width="3"');
    o += '<polyline points="' + pts(cl) + '" fill="none" stroke="#9fd2ea" stroke-width="2.5" stroke-dasharray="14 18" stroke-dashoffset="' + (-t * 1.5) + '" opacity=".7"/>';
    // trees (fade out as city grows)
    var treeOp = 1 - smooth(0.6, 2.0, s);
    if (treeOp > 0.01) {
      range(36).forEach(function (i) {
        var x = (rnd(i + 1) - 0.5) * 480, y = (rnd(i + 90) - 0.5) * 480;
        if (Math.abs(y - riverY(x)) < 40) return;
        var p = P(x, y, 7);
        o += '<ellipse cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" rx="10" ry="8" fill="#3f6b3a" opacity="' + treeOp + '"/>';
      });
    }
    // ships
    var shipOp = smooth(0.8, 1.4, s);
    if (shipOp > 0.01) {
      range(3).forEach(function (i) {
        var x = ((t * 1.6 + i * 210) % 560) - 280;
        o += '<g opacity="' + shipOp + '">' + isoBox(x, riverY(x) - 6, 30, 12, 7, "#6b4a2b", "#e7dcc0") + "</g>";
      });
    }
    // bridge
    var br = smooth(2.0, 2.6, s);
    if (br > 0.01) {
      o += '<g opacity="' + br + '">' + isoBox(60, riverY(60) - 48, 14, 96, 12, "#8d867a", "#b8b1a1") + "</g>";
    }
    // buildings (sorted back to front)
    var wall = pal(["#b58a5a", "#b4513c", "#d8cdb4", "#8fb3c9"], s);
    var roof = pal(["#6b4a2b", "#7a2e22", "#a39b86", "#5e8aa6"], s);
    var list = [];
    for (var gx = -5; gx <= 4; gx++) {
      for (var gy = -5; gy <= 4; gy++) {
        var cx = gx * 50 + 25, cy = gy * 50 + 25;
        var d = Math.abs(cy - riverY(cx));
        if (d < 40) continue;
        var i = gx * 10 + gy + 77;
        var th = (d - 30) / 80;
        var appear = smooth(th - 0.7, th, s);
        if (appear < 0.02) continue;
        var tall = smooth(1.2, 3.0, s) * rnd(i + 5) * 70 * (1 - Math.min(d, 260) / 300);
        var h = appear * (8 + rnd(i) * 18) + tall;
        var size = 30 + rnd(i + 2) * 10;
        list.push({ x: cx - size / 2, y: cy - size / 2, sz: size, h: h, k: cx + cy });
      }
    }
    list.sort(function (a, b) { return a.k - b.k; });
    list.forEach(function (b) { o += isoBox(b.x, b.y, b.sz, b.sz, b.h, wall, roof); });
    return o;
  }

  /* ================= SCENE: DELTA ================= */
  function sceneDelta(s, t) {
    var g = easeIO(s / 3), o = "";
    function bump(v) { return Math.max(0, 1 - (v / 300) * (v / 300)); }
    function coast(v) {
      var b = bump(v);
      return lerp(-140, 0, g) + (220 * g - 70 * (1 - g)) * b + 22 * g * Math.sin(v / 28) * b;
    }
    o += poly(CORN, "#1d5a7a");
    // waves
    range(9).forEach(function (k) {
      var sm = 120 + k * 45, a = SV(sm, -520), b = SV(sm, 520);
      o += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="#ffffff" stroke-opacity=".10" stroke-width="2" stroke-dasharray="26 30" stroke-dashoffset="' + (-t * 0.8 - k * 9) + '"/>';
    });
    // shallow water ring + land
    var shallow = [], land = [];
    for (var v = -560; v <= 560; v += 20) { shallow.push(SV(coast(v) + 26, v)); land.push(SV(coast(v), v)); }
    shallow.push(SV(-1100, 560)); shallow.push(SV(-1100, -560));
    land.push(SV(-1100, 560)); land.push(SV(-1100, -560));
    o += poly(shallow, "#2f87a3");
    o += poly(land, pal(["#8a9d5a", "#7f9a58", "#6f9657", "#5f8f55"], s), 'stroke="#dccb92" stroke-width="3"');
    // sediment plume
    var plume = smooth(0.5, 1.5, s) * (1 - smooth(2.2, 3, s));
    if (plume > 0.01) {
      range(5).forEach(function (i) {
        var q = SV(coast(0) + 10 + i * 14 + ((t * 0.5) % 14), (rnd(i) - 0.5) * 60);
        o += '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="' + (30 + i * 6) + '" ry="' + (14 + i * 3) + '" fill="#b99a6a" opacity="' + (0.28 * plume) + '"/>';
      });
    }
    // rivers
    function chan(vEnd, k, w) {
      var a = lerp(-140, -30, g), e = coast(vEnd) - 4, p = [];
      for (var u = 0; u <= 1.001; u += 0.1) {
        p.push(SV(lerp(a, e, u), vEnd * Math.pow(u, 1.6) + 10 * Math.sin(u * 6 + k)));
      }
      var str = pts(p);
      return '<polyline points="' + str + '" fill="none" stroke="#4ea0c4" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<polyline points="' + str + '" fill="none" stroke="#e9f7ff" stroke-opacity=".7" stroke-width="1.6" stroke-dasharray="8 14" stroke-dashoffset="' + (-t * 2) + '"/>';
    }
    // main river upstream
    var up = [];
    for (var sm = -520; sm <= lerp(-140, -30, g); sm += 20) up.push(SV(sm, 14 * Math.sin(sm / 40)));
    o += '<polyline points="' + pts(up) + '" fill="none" stroke="#4ea0c4" stroke-width="12" stroke-linecap="round"/>';
    o += '<polyline points="' + pts(up) + '" fill="none" stroke="#e9f7ff" stroke-opacity=".7" stroke-width="2" stroke-dasharray="10 16" stroke-dashoffset="' + (-t * 2) + '"/>';
    var chOp = smooth(0.3, 1.4, s);
    o += '<g opacity="' + chOp + '">';
    [-3, -2, -1, 0, 1, 2, 3].forEach(function (k) { o += chan(k * 75 * (0.45 + 0.55 * g), k, k === 0 ? 10 : 6); });
    o += "</g>";
    // mangrove / vegetation
    range(150).forEach(function (i) {
      var v = (rnd(i + 3) - 0.5) * 560, depth = rnd(i + 500) * 130;
      var need = (s - 1.2) * 75;
      if (depth > need || Math.abs(v) < 26) return;
      var q = SV(coast(v) - depth - 8, v, 4);
      o += '<circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="' + (4 + rnd(i) * 3).toFixed(1) + '" fill="' + (s > 2.5 ? "#24502d" : "#35623a") + '"/>';
    });
    return o;
  }

  /* ================= SCENE: CONTINENTAL DRIFT ================= */
  var SHAPES = {
    NA: [[-50, -30], [-20, -55], [25, -45], [50, -15], [30, 20], [0, 50], [-20, 25], [-45, 10]],
    EU: [[-60, -30], [-20, -50], [40, -45], [85, -25], [70, 10], [20, 30], [-30, 25], [-55, 5]],
    SA: [[-25, -40], [15, -30], [30, 0], [15, 45], [-5, 60], [-20, 20], [-30, -10]],
    AF: [[-35, -40], [10, -45], [40, -15], [30, 30], [5, 55], [-20, 35], [-40, 0]],
    IN: [[-18, -25], [18, -20], [8, 25], [-6, 35], [-20, 5]],
    AU: [[-35, -15], [10, -25], [40, -5], [30, 25], [-10, 30], [-30, 15]],
    AN: [[-70, -18], [-20, -30], [40, -25], [75, -5], [40, 25], [-30, 28], [-65, 15]]
  };
  var KEYS = {
    NA: [[-55, -60, 0], [-110, -70, 10], [-150, -70, 15], [-170, -80, 20]],
    EU: [[35, -75, 0], [50, -100, 0], [60, -110, 0], [70, -110, 0]],
    SA: [[-45, 50, 0], [-90, 70, -5], [-140, 60, -10], [-130, 80, -12]],
    AF: [[10, 25, 0], [20, 50, 0], [20, 40, 5], [10, 30, 8]],
    IN: [[55, 65, 0], [90, 130, 10], [150, 110, 30], [110, -30, 50]],
    AU: [[95, 55, 0], [150, 100, 0], [170, 170, 10], [180, 110, 15]],
    AN: [[40, 120, 0], [70, 190, 0], [0, 200, 0], [30, 210, 0]]
  };
  function sceneDrift(s, t) {
    var o = "";
    o += poly(CORN, pal(["#1b4f70", "#1d5a7a", "#1f6285", "#1e6a92"], s));
    for (var k = -250; k <= 250; k += 100) {
      var a = P(k, -250), b = P(k, 250), c = P(-250, k), d = P(250, k);
      o += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="#fff" stroke-opacity=".10"/>';
      o += '<line x1="' + c[0] + '" y1="' + c[1] + '" x2="' + d[0] + '" y2="' + d[1] + '" stroke="#fff" stroke-opacity=".10"/>';
    }
    var i = Math.min(2, Math.floor(clamp(s, 0, 2.9999))), f = clamp(s - i, 0, 1);
    var col = pal(["#c9a66b", "#a8a35a", "#7fa05c", "#5f9a55"], s);
    var items = [];
    Object.keys(SHAPES).forEach(function (n) {
      var A = KEYS[n][i], B = KEYS[n][i + 1];
      var x = lerp(A[0], B[0], f), y = lerp(A[1], B[1], f), r = lerp(A[2], B[2], f) * Math.PI / 180;
      var cs = Math.cos(r), sn = Math.sin(r);
      var wp = SHAPES[n].map(function (p) { var px = p[0] * 1.3, py = p[1] * 1.3; return [x + px * cs - py * sn, y + px * sn + py * cs]; });
      items.push({ n: n, wp: wp, x: x, y: y, dx: B[0] - A[0], dy: B[1] - A[1] });
    });
    items.sort(function (a, b) { return (a.x + a.y) - (b.x + b.y); });
    items.forEach(function (it) {
      var top = it.n === "AN" ? "#e8f1f4" : col;
      [0, 3, 6].forEach(function (z) { o += poly(it.wp.map(function (p) { return P(p[0], p[1], z); }), "#4a3a22", 'stroke="#2c2214" stroke-width="1"'); });
      o += poly(it.wp.map(function (p) { return P(p[0], p[1], 9); }), top, 'stroke="#22331f" stroke-width="1.5" stroke-linejoin="round"');
      var m = Math.sin(Math.PI * f);
      if (m > 0.05 && (Math.abs(it.dx) + Math.abs(it.dy)) > 12) {
        var q1 = P(it.x, it.y, 14), q2 = P(it.x + it.dx * 0.35, it.y + it.dy * 0.35, 14);
        o += '<line x1="' + q1[0] + '" y1="' + q1[1] + '" x2="' + q2[0] + '" y2="' + q2[1] + '" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity="' + m + '"/>';
        var ang = Math.atan2(q2[1] - q1[1], q2[0] - q1[0]);
        o += '<polygon points="' + [[q2[0], q2[1]], [q2[0] - 10 * Math.cos(ang - 0.5), q2[1] - 10 * Math.sin(ang - 0.5)], [q2[0] - 10 * Math.cos(ang + 0.5), q2[1] - 10 * Math.sin(ang + 0.5)]].map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ") + '" fill="#fff" opacity="' + m + '"/>';
      }
    });
    return o;
  }

  var SCENES = { delta: sceneDelta, drift: sceneDrift, city: sceneCity };

  /* ---------- default data & config ---------- */
  var defaultData = {
    delta: {
      title: "ব-দ্বীপের জন্মকথা", mode: "ago", unit: "হাজার বছর আগে", todayText: "আজ", values: [10, 6, 2, 0],
      eras: [
        { name: "খাঁড়ির যুগ", caption: "সাগর ঢুকে আছে স্থলভাগের গভীরে" },
        { name: "মোহনার যুগ", caption: "নদী পলি বয়ে আনছে, তীর এগোচ্ছে" },
        { name: "পলির যুগ", caption: "শাখানদীর জালে নতুন ভূমি জন্ম নিচ্ছে" },
        { name: "ব-দ্বীপের যুগ", caption: "ম্যানগ্রোভ আর নদীতে ভরা আজকের ব-দ্বীপ" }
      ]
    },
    drift: {
      title: "মহাদেশের যাত্রা", mode: "ago", unit: "কোটি বছর আগে", todayText: "আজ", values: [25, 18, 6.6, 0],
      eras: [
        { name: "পরম যুগ", caption: "সব ভূখণ্ড জোড়া লেগে এক মহাদেশ: প্যানজিয়া" },
        { name: "জুরাসিক যুগ", caption: "মহাদেশ ভাঙতে শুরু করেছে" },
        { name: "ক্রিটেসিয়াস যুগ", caption: "আটলান্টিক চওড়া হচ্ছে, ভারত ছুটছে উত্তরে" },
        { name: "আজকের পৃথিবী", caption: "আজকের মহাদেশগুলোর মানচিত্র" }
      ]
    },
    city: {
      title: "শহরের বিবর্তন", mode: "year", unit: "", todayText: "আজ", values: [1757, 1830, 1890, 1947],
      eras: [
        { name: "নদীতীরের গ্রাম", caption: "কুঁড়েঘর আর গাছপালায় ঘেরা নদীর ঘাট" },
        { name: "বাণিজ্য বন্দর", caption: "নদীতে জাহাজ, তীরে ইটের ঘর" },
        { name: "রাজধানী শহর", caption: "সেতু, রাস্তা আর পাকা বাড়ির সারি" },
        { name: "মহানগর", caption: "আকাশ ছোঁয়া ভবনে ঠাসা শহর" }
      ]
    }
  };
  var defaultCfg = {
    lead: 20, hold: 50, trans: 45, tail: 20,
    brass: "#c8a24a",
    font: "Hind Siliguri, Noto Sans Bengali, sans-serif"
  };

  function total(cfg) { return cfg.lead + 4 * cfg.hold + 3 * cfg.trans + cfg.tail; }
  function stage(f, cfg) {
    var x = f - cfg.lead, seg = cfg.hold + cfg.trans, s = 0;
    for (var i = 0; i < 3; i++) s += easeIO((x - (i * seg + cfg.hold)) / cfg.trans);
    return s;
  }
  function valueAt(d, s) {
    var i = Math.min(2, Math.floor(clamp(s, 0, 2.9999)));
    return lerp(d.values[i], d.values[i + 1], clamp(s - i, 0, 1));
  }
  function valueText(d, v, withUnit) {
    if (d.mode === "year") return bn(Math.round(v));
    if (v < 0.05) return d.todayText;
    return bn(f1(v)) + (withUnit === false ? "" : " " + d.unit);
  }

  /* ---------- dial ---------- */
  function dial(s, t, d, cfg) {
    var cx = 1330, cy = 470, R = 262, o = "", br = cfg.brass;
    var sx = function (r, a) { return cx + r * Math.sin(a * Math.PI / 180); };
    var sy = function (r, a) { return cy - r * Math.cos(a * Math.PI / 180); };
    o += '<ellipse cx="' + (cx + 8) + '" cy="' + (cy + 22) + '" rx="' + (R + 6) + '" ry="' + (R + 6) + '" fill="#000" opacity=".4"/>';
    o += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="url(#brass)" stroke="#2a1c06" stroke-width="3"/>';
    o += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R - 26) + '" fill="#2a1d0c"/>';
    o += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R - 32) + '" fill="url(#face)"/>';
    // ticks
    range(31).forEach(function (i) {
      var a = -135 + i * 9, major = i % 10 === 0, mid = i % 5 === 0;
      var r1 = 208, r2 = major ? 176 : (mid ? 188 : 194);
      o += '<line x1="' + sx(r1, a) + '" y1="' + sy(r1, a) + '" x2="' + sx(r2, a) + '" y2="' + sy(r2, a) + '" stroke="#2b1a08" stroke-width="' + (major ? 5 : 2.2) + '" stroke-linecap="round"/>';
    });
    // era value labels (positioned cleanly around the outer perimeter of the brass bezel)
    [-135, -45, 45, 135].forEach(function (a, i) {
      var on = 1 - smooth(0.2, 0.9, Math.abs(s - i));
      o += '<text x="' + sx(292, a) + '" y="' + (sy(292, a) + 7) + '" text-anchor="middle" font-size="22" font-weight="700" fill="' + mix("#94a3b8", "#f4e6bf", on) + '" font-family="' + cfg.font + '">' + valueText(d, d.values[i], false) + "</text>";
    });
    // brand text
    o += '<text x="' + cx + '" y="' + (cy + 150) + '" text-anchor="middle" font-size="24" fill="#5b4a2a" font-family="' + cfg.font + '">যুগের চাকা</text>';
    // seconds subdial
    var sdx = cx, sdy = cy - 78;
    o += '<circle cx="' + sdx + '" cy="' + sdy + '" r="38" fill="none" stroke="#2b1a08" stroke-width="2.2"/>';
    range(12).forEach(function (i) {
      var a = i * 30;
      o += '<line x1="' + (sdx + 38 * Math.sin(a * Math.PI / 180)) + '" y1="' + (sdy - 38 * Math.cos(a * Math.PI / 180)) + '" x2="' + (sdx + 31 * Math.sin(a * Math.PI / 180)) + '" y2="' + (sdy - 31 * Math.cos(a * Math.PI / 180)) + '" stroke="#2b1a08" stroke-width="2"/>';
    });
    o += '<line x1="' + sdx + '" y1="' + sdy + '" x2="' + sdx + '" y2="' + (sdy - 29) + '" stroke="#9c2a14" stroke-width="2.4" transform="rotate(' + (t * 12) + " " + sdx + " " + sdy + ')"/>';
    o += '<circle cx="' + sdx + '" cy="' + sdy + '" r="3.5" fill="#2b1a08"/>';
    // hand
    var ang = -135 + 90 * s;
    var hand = '<polygon points="' + [cx - 5, cy + 40, cx + 5, cy + 40, cx + 3, cy - 150, cx - 3, cy - 150].join(",") + '" fill="#2b1a08"/>' +
      '<polygon points="' + [cx, cy - 200, cx - 13, cy - 162, cx, cy - 148, cx + 13, cy - 162].join(",") + '" fill="#9c2a14" stroke="#2b1a08" stroke-width="1.5"/>' +
      '<circle cx="' + cx + '" cy="' + (cy + 40) + '" r="10" fill="#2b1a08"/>';
    o += '<g transform="translate(5 8) rotate(' + ang + " " + cx + " " + cy + ')" opacity=".25">' + hand.replace(/#9c2a14/g, "#000").replace(/#2b1a08/g, "#000") + "</g>";
    o += '<g transform="rotate(' + ang + " " + cx + " " + cy + ')">' + hand + "</g>";
    o += '<circle cx="' + cx + '" cy="' + cy + '" r="17" fill="url(#brass)" stroke="#2a1c06" stroke-width="2"/><circle cx="' + cx + '" cy="' + cy + '" r="5" fill="#2b1a08"/>';
    // value window (auto-widens for long Bengali unit strings like "২০.৫ কোটি বছর আগে")
    var vt = valueText(d, valueAt(d, s), true);
    var vFs = vt.length > 13 ? 21 : 27;
    var boxW = Math.min(340, Math.max(200, vt.length * (vFs * 0.68) + 44));
    o += '<rect x="' + (cx - boxW / 2) + '" y="' + (cy + 36) + '" width="' + boxW + '" height="50" rx="8" fill="#1b1208" stroke="' + br + '" stroke-width="3"/>';
    o += '<text x="' + cx + '" y="' + (cy + 69) + '" text-anchor="middle" font-size="' + vFs + '" font-weight="700" fill="#f4e6bf" font-family="' + cfg.font + '">' + vt + "</text>";
    // glass glare
    o += '<ellipse cx="' + (cx - 70) + '" cy="' + (cy - 120) + '" rx="120" ry="52" fill="#fff" opacity=".07" transform="rotate(-30 ' + (cx - 70) + " " + (cy - 120) + ')"/>';
    return o;
  }

  /* ---------- full frame ---------- */
  function render(sub, f, cfg, data) {
    cfg = cfg || defaultCfg; data = data || defaultData;
    var d = data[sub], tot = total(cfg), s = stage(f, cfg), br = cfg.brass;
    var fade = Math.min(smooth(0, 10, f), 1 - smooth(tot - 10, tot, f));
    var o = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + VW + " " + VH + '" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">';
    o += "<defs>";
    o += '<radialGradient id="bg" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#16232d"/><stop offset="1" stop-color="#04080b"/></radialGradient>';
    o += '<linearGradient id="brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + mix(br, "#ffffff", 0.5) + '"/><stop offset=".45" stop-color="' + br + '"/><stop offset="1" stop-color="' + mix(br, "#000000", 0.55) + '"/></linearGradient>';
    o += '<radialGradient id="face" cx="45%" cy="40%" r="70%"><stop offset="0" stop-color="#f6ecd0"/><stop offset="1" stop-color="#d9c79a"/></radialGradient>';
    o += '<radialGradient id="pbg" cx="50%" cy="50%" r="75%"><stop offset="0" stop-color="#14222c"/><stop offset="1" stop-color="#070d12"/></radialGradient>';
    o += '<clipPath id="planeClip"><polygon points="' + pts(CORN) + '"/></clipPath>';
    o += "</defs>";
    o += '<rect width="' + VW + '" height="' + VH + '" fill="url(#bg)"/>';
    o += '<g opacity="' + fade + '">';
    // title
    o += '<text x="60" y="92" font-size="58" font-weight="700" fill="#f4e6bf" font-family="' + cfg.font + '">' + d.title + "</text>";
    o += '<text x="62" y="138" font-size="28" fill="' + br + '" font-family="' + cfg.font + '">' + valueText(d, d.values[0], true) + "  →  " + valueText(d, d.values[3], true).replace(/^আজ$/, "আজ") + "</text>";
    // scene panel
    var th = 26;
    var L = [P(-250, 250, 0), P(250, 250, 0), P(250, 250, -th), P(-250, 250, -th)];
    var Rr = [P(250, -250, 0), P(250, 250, 0), P(250, 250, -th), P(250, -250, -th)];
    o += '<g transform="translate(40 170)">';
    o += '<rect width="1000" height="600" rx="14" fill="url(#pbg)" stroke="' + br + '" stroke-width="4"/>';
    o += poly(L, "#1b2a33", 'stroke="#05090c" stroke-width="1.5"') + poly(Rr, "#101c24", 'stroke="#05090c" stroke-width="1.5"');
    o += '<g clip-path="url(#planeClip)">' + SCENES[sub](s, f) + "</g>";
    o += '<polygon points="' + pts(CORN) + '" fill="none" stroke="' + br + '" stroke-opacity=".7" stroke-width="2"/>';
    [[18, 18], [982, 18], [18, 582], [982, 582]].forEach(function (p) { o += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="url(#brass)" stroke="#2a1c06"/>'; });
    o += "</g>";
    // era caption
    var idx = Math.round(clamp(s, 0, 3)), op = 1 - smooth(0.2, 0.5, Math.abs(s - idx));
    o += '<g opacity="' + op + '"><text x="540" y="822" text-anchor="middle" font-size="46" font-weight="700" fill="#f4e6bf" font-family="' + cfg.font + '">' + d.eras[idx].name + "</text>";
    o += '<text x="540" y="864" text-anchor="middle" font-size="26" fill="' + mix(br, "#ffffff", 0.35) + '" font-family="' + cfg.font + '">' + d.eras[idx].caption + "</text></g>";
    o += dial(s, f, d, cfg);
    o += "</g></svg>";
    return o;
  }

  return { render: render, total: total, stage: stage, defaultData: defaultData, defaultCfg: defaultCfg, subjects: ["delta", "drift", "city"] };
})();

export default ChronoCore;
