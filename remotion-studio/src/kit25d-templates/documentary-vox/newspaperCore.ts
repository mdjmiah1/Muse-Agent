// @ts-nocheck
/* NewspaperFrontPageZoom: পাতার লেআউট, cameraAt(), হাইলাইটার সুইপ ও সারাংশ-পিলের লজিক */
var NewsCore = (function () {
  /* ---------- helpers ---------- */
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function smooth(a, b, x) { var k = clamp((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); }
  function easeOutCubic(x) { x = clamp(x, 0, 1); return 1 - Math.pow(1 - x, 3); }
  function easeInOut(x) { x = clamp(x, 0, 1); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function easeOutBack(x, c1) { x = clamp(x, 0, 1); c1 = c1 == null ? 1.70158 : c1; var c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); }
  function rnd(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function n2(x) { return Math.round(x * 100) / 100; }
  function glen(s) { return Array.from(String(s)).length; }

  /* ---------- timeline (30fps, 360 frames) ---------- */
  var DURATION = 360;
  var T = { entryEnd: 45, camStart: 60, camIn: 110, sweepStart: 110, sweepEnd: 230, camEnd: 240, outroStart: 250, outroEnd: 360 };
  var SFX = { flip: 0, chalk: 110 };

  /* ---------- page geometry (cqh units) ---------- */
  var PW = 73.4, PH = 94;
  var COLS = { left: 2.4, width: 68.6, gap: 1.6, top: 33.6, height: 38.4 };
  var COLW = (COLS.width - 2 * COLS.gap) / 3;

  var defaultProps = {
    mastheadBn: "দৈনিক যুগান্তর • আর্কাইভ সংস্করণ",
    issueDateBn: "১৬ আগস্ট ১৯৪৭, শনিবার",
    priceTagBn: "মূল্য এক আনা",
    mainHeadlineBn: "ভারত স্বাধীন",
    subHeadlineBn: "মধ্যরাতে গণপরিষদে ঘোষিত নতুন যুগের সূচনা, দেশজুড়ে উৎসব",
    columns: [
      { headingBn: "রাজধানীর খবর", bodyBn: "নতুন দিল্লিতে গণপরিষদের বিশেষ অধিবেশন বসে মধ্যরাতের ঠিক আগে। সদস্যরা দাঁড়িয়ে নতুন দেশের পথচলার শপথ নেন। শহরজুড়ে মানুষ জড়ো হয়ে অপেক্ষা করেন ঘোষণার। রাস্তার মোড়ে মোড়ে লোকের ভিড়, হাতে হাতে পতাকা। প্রবীণেরা পুরনো দিনের কথা স্মরণ করে চোখ মোছেন, শিশুরা ছুটে বেড়ায় আনন্দে। রাত গভীর হলেও কেউ ঘরে ফেরেননি।" },
      { headingBn: "মধ্যরাতের ভাষণ", bodyBn: "ভাষণে জওহরলাল নেহরু বলেন, বহু বছর আগে আমরা নিয়তির সঙ্গে এক অঙ্গীকার করেছিলাম, আজ সেই প্রতিজ্ঞা পূরণের সময় এসেছে। মধ্যরাতের ঘণ্টা বাজলে যখন পৃথিবী ঘুমিয়ে, ভারত জেগে উঠবে জীবন ও স্বাধীনতায়। এমন মুহূর্ত ইতিহাসে আসে কদাচিৎ, যখন পুরনো থেকে নতুনে পা বাড়ানো হয়, যখন একটি যুগের অবসান ঘটে এবং বহুদিনের দমিত এক জাতির আত্মা খুঁজে পায় তার ভাষা।", isTarget: true },
      { headingBn: "কলকাতার পথে পথে", bodyBn: "কলকাতার রাস্তায় রাস্তায় মানুষ জাতীয় পতাকা হাতে নেমে আসেন। বাড়ি বাড়ি আলো জ্বলে, শঙ্খ ও উলুধ্বনিতে মুখর হয় পাড়া। দীর্ঘ সংগ্রামের স্মৃতিতে অনেকের চোখে জল। ট্রামলাইনের ধারে ধারে মিষ্টির দোকানে ভিড়, চায়ের আসরে আসরে আলোচনা চলে নতুন দিনের স্বপ্ন নিয়ে। শহর যেন সারা রাত জেগে থাকে।" }
    ],
    summaryBn: "মধ্যরাতে নেহরুর ভাষণে স্বাধীন ভারতের নতুন অধ্যায়ের ঘোষণা",
    sourceBn: "সূত্র: দৈনিক যুগান্তর, আর্কাইভ সংস্করণ",
    enableSfx: true
  };
  var defaultCfg = {
    serif: "Noto Serif Bengali, Hind Siliguri, serif",
    sans: "Hind Siliguri, Noto Sans Bengali, sans-serif"
  };

  /* ---------- Stage / camera / highlighter (kit25d-এর বদলে লোকাল সংস্করণ) ---------- */
  function targetOf(p) {
    var i = -1;
    (p.columns || []).forEach(function (c, k) { if (c.isTarget && i < 0) i = k; });
    return i < 0 ? 1 : i;
  }
  function targetPoint(idx) {
    var cx = COLS.left + idx * (COLW + COLS.gap) + COLW / 2;
    var cy = COLS.top + 17;
    return { px: cx / PW, py: cy / PH };
  }
  // cameraAt(frame): { s: scale, tx, ty (cqh), rot, rx, ry, focus }
  function cameraAt(f, tgt) {
    var zin = easeInOut((f - T.camStart) / (T.camIn - T.camStart));
    var zout = easeInOut((f - T.camEnd) / 44);
    var drift = smooth(T.camIn, T.camEnd, f);
    var s = 1 + 0.65 * zin + 0.07 * drift - 0.2 * zout;
    var w = zin * (1 - 0.5 * zout);
    return {
      s: s,
      tx: -(tgt.px - 0.5) * PW * s * w,
      ty: -(tgt.py - 0.5) * PH * s * w - 7 * zout,
      rot: 1 * zin, rx: 5 * (1 - zin) + 2 * zin, ry: (smooth(T.camStart, 250, f) - 0.5) * 3 * zin,
      zin: zin, zout: zout
    };
  }
  function sweepProgress(f) { return easeInOut((f - T.sweepStart) / (T.sweepEnd - T.sweepStart)) * 0.2 + clamp((f - T.sweepStart) / (T.sweepEnd - T.sweepStart), 0, 1) * 0.8; }
  // highlighterFill(progress, i, n): ০..১
  function highlighterFill(k, i, n) { return clamp(k * n - i, 0, 1); }
  var MARK = "linear-gradient(180deg,transparent 12%,rgba(255,222,36,.92) 12% 92%,transparent 92%) no-repeat";
  function hlWords(text, k, start, n) {
    var words = String(text).split(/\s+/).filter(Boolean);
    return words.map(function (w, j) {
      var fill = highlighterFill(k, start + j, n);
      return '<span style="background:' + MARK + ";background-size:" + n2(fill * 100) + '% 100%">' + esc(w) + " </span>";
    }).join("");
  }

  /* ---------- textures ---------- */
  function svgUrl(svg) { return "url(data:image/svg+xml," + encodeURIComponent(svg).replace(/'/g, "%27").replace(/\(/g, "%28").replace(/\)/g, "%29") + ")"; }
  var GRAIN = svgUrl("<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' seed='4'/><feColorMatrix values='0 0 0 0 .32  0 0 0 0 .22  0 0 0 0 .1  0 0 0 .38 0'/></filter><rect width='220' height='220' filter='url(#n)'/></svg>");
  var WOOD = svgUrl("<svg xmlns='http://www.w3.org/2000/svg' width='1000' height='600'><filter id='w'><feTurbulence type='fractalNoise' baseFrequency='.002 .08' numOctaves='3' seed='9'/><feColorMatrix values='0 0 0 0 .34  0 0 0 0 .19  0 0 0 0 .09  0 0 0 .75 -.22'/></filter><rect width='1000' height='600' filter='url(#w)'/></svg>");

  /* ---------- page ---------- */
  function fauxBars(top, seed) {
    var o = "";
    for (var i = 0; i < 7; i++) {
      for (var c = 0; c < 3; c++) {
        var w = 55 + rnd(seed + i * 3 + c) * 45;
        o += '<div style="position:absolute;left:' + n2(COLS.left + c * (COLW + COLS.gap)) + "cqh;top:" + n2(top + i * 1.5) + "cqh;width:" + n2(COLW * w / 100) + 'cqh;height:.55cqh;background:rgba(43,34,24,.3);border-radius:.2cqh"></div>';
      }
    }
    return o;
  }
  function pageHtml(f, p, cfg, k, tIdx, dim) {
    var ink = "#2b2218", o = "";
    var mfs = clamp(66 / (glen(p.mastheadBn) * 0.58), 2.4, 5.2);
    var hfs = clamp(62 / (glen(p.mainHeadlineBn) * 0.62), 3.6, 8.5);
    o += '<div style="position:relative;width:' + PW + "cqh;height:" + PH + "cqh;background:#e8d9b0 " + GRAIN + ';color:' + ink + ";font-family:" + cfg.serif + ';overflow:hidden;text-shadow:0 0 .12cqh rgba(43,34,24,.35)">';
    // aging overlays
    o += '<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(255,244,210,.0) 40%,rgba(120,80,30,.38) 100%),radial-gradient(circle at 18% 82%,rgba(130,80,30,.22) 0,transparent 16%),radial-gradient(circle at 84% 12%,rgba(130,80,30,.18) 0,transparent 14%)"></div>';
    o += '<div style="position:absolute;inset:0;background:linear-gradient(90deg,transparent 49.6%,rgba(60,35,10,.16) 50%,rgba(255,250,230,.4) 50.35%,transparent 50.9%),linear-gradient(0deg,transparent 49.7%,rgba(60,35,10,.12) 50%,rgba(255,250,230,.3) 50.3%,transparent 50.8%)"></div>';
    // masthead
    o += '<div style="position:absolute;left:' + COLS.left + "cqh;width:" + COLS.width + "cqh;top:2.2cqh;height:9.6cqh;display:flex;align-items:center;justify-content:center;border-bottom:.35cqh solid " + ink + '"><div style="font-size:' + n2(mfs) + 'cqh;font-weight:700;letter-spacing:.02em;text-align:center;white-space:nowrap">' + esc(p.mastheadBn) + "</div></div>";
    // info bar
    o += '<div style="position:absolute;left:' + COLS.left + "cqh;width:" + COLS.width + 'cqh;top:11.9cqh;height:3.2cqh;display:flex;align-items:center;justify-content:space-between;font-size:1.3cqh;font-weight:500;border-bottom:.2cqh solid ' + ink + '"><span>' + esc(p.issueDateBn) + "</span><span>✦</span><span>" + esc(p.priceTagBn) + "</span></div>";
    // headline
    o += '<div style="position:absolute;left:' + COLS.left + "cqh;width:" + COLS.width + 'cqh;top:15.6cqh;height:16.6cqh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center"><div style="font-size:' + n2(hfs) + 'cqh;font-weight:700;line-height:1.1">' + esc(p.mainHeadlineBn) + '</div><div style="font-size:1.85cqh;font-style:italic;margin-top:1cqh;line-height:1.35;max-width:90%">' + esc(p.subHeadlineBn) + "</div></div>";
    o += '<div style="position:absolute;left:' + COLS.left + "cqh;width:" + COLS.width + 'cqh;top:32.6cqh;height:.2cqh;background:' + ink + '"></div>';
    // columns
    var tgt = p.columns[tIdx] || p.columns[0] || {};
    var headWords = String(tgt.headingBn || "").split(/\s+/).filter(Boolean).length, bodyWords = String(tgt.bodyBn || "").split(/\s+/).filter(Boolean).length, N = Math.max(1, headWords + bodyWords);
    for (var i = 0; i < 3; i++) {
      var col = p.columns[i] || { headingBn: "", bodyBn: "" }, isT = i === tIdx;
      var op = isT ? 1 : 1 - 0.42 * dim;
      var left = COLS.left + i * (COLW + COLS.gap);
      var head = isT ? hlWords(col.headingBn, k, 0, N) : esc(col.headingBn);
      var body = isT ? hlWords(col.bodyBn, k, headWords, N) : esc(col.bodyBn);
      o += '<div style="position:absolute;left:' + n2(left) + "cqh;top:" + COLS.top + "cqh;width:" + n2(COLW) + "cqh;height:" + COLS.height + "cqh;overflow:hidden;opacity:" + n2(op) + ";" +
        (i < 2 ? "border-right:.12cqh solid rgba(43,34,24,.55);padding-right:" + n2(COLS.gap / 2) + "cqh;box-sizing:border-box;" : "") + '">' +
        '<div style="font-size:1.95cqh;font-weight:700;line-height:1.3;border-bottom:.15cqh solid ' + ink + ';padding-bottom:.5cqh;margin-bottom:.8cqh">' + head + "</div>" +
        '<div style="font-size:1.4cqh;line-height:1.62;text-align:justify">' + body + "</div></div>";
    }
    // faux text + ad box
    o += '<div style="position:absolute;left:' + COLS.left + "cqh;width:" + COLS.width + 'cqh;top:72.6cqh;height:.2cqh;background:' + ink + '"></div>';
    o += fauxBars(74.2, 11);
    o += '<div style="position:absolute;right:' + COLS.left + 'cqh;bottom:2.2cqh;width:20cqh;height:6.4cqh;border:.25cqh double ' + ink + ';display:flex;align-items:center;justify-content:center;font-size:1.3cqh;text-align:center;line-height:1.3;background:rgba(255,255,255,.12)">বিজ্ঞাপন<br>এখানে</div>';
    o += "</div>";
    return o;
  }

  /* ---------- full frame ---------- */
  function render(f, props, cfg) {
    var p = {}; var k0;
    for (k0 in defaultProps) p[k0] = defaultProps[k0];
    for (k0 in (props || {})) if (props[k0] != null) p[k0] = props[k0];
    cfg = cfg || defaultCfg;
    var tIdx = targetOf(p), tgt = targetPoint(tIdx), cam = cameraAt(f, tgt);
    var tcol = p.columns[tIdx] || {};
    var summary = p.summaryBn || tcol.headingBn || "", source = p.sourceBn || (p.mastheadBn + " • " + p.issueDateBn);

    // entry 0-45
    var e = clamp(f / T.entryEnd, 0, 1), eo = easeOutBack(e, 0.9), eRot = easeOutCubic(e);
    var land = f - T.entryEnd, wob = land > 0 && land < 18 ? Math.sin(land * 0.7) * Math.exp(-land * 0.2) * 0.5 : 0;
    var sc = lerp(0.6, 1, eo), rot = lerp(-8, -1, eRot), dy = lerp(-16, 0, eo) + wob;
    var shY = lerp(3.4, 0.9, easeOutCubic(e)), shB = lerp(4.2, 1.5, easeOutCubic(e));
    var opIn = smooth(0, 6, f);

    var k = sweepProgress(f), dim = cam.zin * (1 - 0.6 * cam.zout);
    var fadeOut = 1 - smooth(DURATION - 8, DURATION, f);

    var o = '<div style="position:absolute;inset:0;container-type:size;overflow:hidden;background:#241208 ' + WOOD + ';background-size:cover;font-family:' + cfg.sans + '">';
    // desk props
    o += '<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(255,200,120,.16),transparent 60%)"></div>';
    o += '<div style="position:absolute;left:7%;bottom:9%;width:11cqh;height:11cqh;border-radius:50%;border:1.1cqh solid rgba(30,14,6,.45);filter:blur(.25cqh);opacity:.7"></div>';
    o += '<div style="position:absolute;right:5%;top:14%;width:34cqh;height:1.8cqh;transform:rotate(-24deg);background:linear-gradient(90deg,#d8707a 0 5%,#c9c9d2 5% 9%,#f2b632 9% 90%,#e8c79a 90% 96%,#333 96%);border-radius:.4cqh;box-shadow:0 .8cqh 1.2cqh rgba(0,0,0,.45)"></div>';

    // stage
    o += '<div style="position:absolute;inset:0;perspective:140cqh;perspective-origin:50% 50%">';
    o += '<div style="position:absolute;left:50%;top:50%;width:0;height:0;transform-style:preserve-3d;transform:translate(' + n2(cam.tx) + "cqh," + n2(cam.ty) + "cqh) rotateX(" + n2(cam.rx) + "deg) rotateY(" + n2(cam.ry) + "deg) rotate(" + n2(cam.rot) + "deg) scale(" + n2(cam.s) + ')">';
    o += '<div style="position:absolute;left:' + n2(-PW / 2) + "cqh;top:" + n2(-PH / 2) + "cqh;opacity:" + n2(opIn) + ";transform:translateY(" + n2(dy) + "cqh) rotate(" + n2(rot) + "deg) scale(" + n2(sc) + ");filter:drop-shadow(0 " + n2(shY) + "cqh " + n2(shB) + 'cqh rgba(0,0,0,.6))">';
    o += pageHtml(f, p, cfg, k, tIdx, dim);
    o += "</div></div></div>";

    // vignette
    o += '<div style="position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 50%,transparent ' + n2(62 - 14 * dim) + "%,rgba(0,0,0," + n2(0.45 + 0.25 * dim) + ') 100%)"></div>';

    // summary pill (250-360)
    var pt = f - T.outroStart;
    if (pt >= 0) {
      var pk = easeOutBack(pt / 22), po = smooth(0, 8, pt), sk = easeOutCubic((pt - 14) / 14);
      o += '<div style="position:absolute;left:0;right:0;bottom:5.2cqh;display:flex;flex-direction:column;align-items:center;gap:1.1cqh;pointer-events:none">';
      o += '<div style="display:flex;align-items:center;gap:1.4cqh;max-width:86%;padding:1.2cqh 3cqh 1.3cqh 1.4cqh;border-radius:99cqh;background:rgba(14,18,32,.94);box-shadow:0 .8cqh 2.4cqh rgba(0,0,0,.55);color:#fff;opacity:' + n2(po) + ";transform:translateY(" + n2((1 - pk) * 9) + 'cqh)">' +
        '<span style="background:#ffde24;color:#16161e;font-weight:700;font-size:1.7cqh;padding:.5cqh 1.5cqh;border-radius:99cqh;white-space:nowrap">সারাংশ</span>' +
        '<span style="font-size:2.35cqh;font-weight:700;line-height:1.35">' + esc(summary) + "</span></div>";
      o += '<div style="font-size:1.7cqh;color:rgba(255,255,255,.88);background:rgba(14,18,32,.7);padding:.5cqh 1.8cqh;border-radius:99cqh;opacity:' + n2(sk) + ";transform:translateY(" + n2((1 - sk) * 3) + 'cqh)">' + esc(source) + "</div></div>";
    }
    // fade
    o += '<div style="position:absolute;inset:0;background:#000;opacity:' + n2(1 - fadeOut) + ';pointer-events:none"></div>';
    o += "</div>";
    return o;
  }

  return { render: render, defaultProps: defaultProps, defaultCfg: defaultCfg, DURATION: DURATION, SFX: SFX, T: T, cameraAt: cameraAt, highlighterFill: highlighterFill, targetOf: targetOf };
})();

export default NewsCore;
