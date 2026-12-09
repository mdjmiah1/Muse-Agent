// @ts-nocheck
/* Kinetic subtitle: টাইমিং, ৩৭টা শব্দ-অ্যানিমেশন স্টাইল ও HTML রেন্ডারার */
var KinCore = (function () {
  /* ---------- helpers ---------- */
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function smooth(a, b, x) { var k = clamp((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); }
  function easeOutCubic(x) { x = clamp(x, 0, 1); return 1 - Math.pow(1 - x, 3); }
  function easeOutBack(x) { x = clamp(x, 0, 1); var c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); }
  function rnd(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function n2(x) { return (Math.round(x * 100) / 100); }
  function glen(s) { return Math.max(2, Array.from(s).length); }

  var VARIANTS = ["pop", "karaoke", "slide", "wave", "impact", "highlight", "typewriter", "drop", "glitch", "neon", "blurFocus", "flip3d", "spotlight", "stack", "underlineDraw", "elastic", "bubble", "strokePop", "letterPop", "scatterAssemble", "inkBleed", "zoomThrough", "shakeBass", "magnetic", "cardDeal", "splitSlice", "gradientFlow", "fire", "chrome3d", "paperCut", "retroVHS", "comicBurst", "stamp", "emojiSticker", "wipeReveal", "newsTicker", "ribbon"];
  var VARIANT_NAMES = { pop: "পপ", karaoke: "ক্যারাওকে", slide: "স্লাইড-আপ", wave: "ঢেউ", impact: "ইমপ্যাক্ট", highlight: "মার্কার", typewriter: "টাইপরাইটার", drop: "ঝপাস", glitch: "গ্লিচ", neon: "নিয়ন", blurFocus: "ফোকাস", flip3d: "ফ্লিপ ৩ডি", spotlight: "স্পটলাইট", stack: "স্ট্যাক", underlineDraw: "দাগ-টানা", elastic: "রাবার", bubble: "চ্যাট-বাবল", strokePop: "স্ট্রোক-পপ", letterPop: "অক্ষর-পপ", scatterAssemble: "ছড়িয়ে-জোড়া", inkBleed: "কালি-ছড়ানো", zoomThrough: "জুম-থ্রু", shakeBass: "বেস-কাঁপুনি", magnetic: "চুম্বক", cardDeal: "তাস-ছোঁড়া", splitSlice: "কাটা-জোড়া", gradientFlow: "রঙের-স্রোত", fire: "আগুন", chrome3d: "ক্রোম ৩ডি", paperCut: "কাগজ-কাটা", retroVHS: "রেট্রো VHS", comicBurst: "কমিক-বিস্ফোরণ", stamp: "সিল-মোহর", emojiSticker: "ইমোজি-স্টিকার", wipeReveal: "উইপ-রিভিল", newsTicker: "নিউজ-পট্টি", ribbon: "ফিতা" };

  var DEMO = [
    { text: "আজকের দিনটা *নতুন* করে শুরু করি" },
    { text: "স্বপ্ন দেখো, *সাহস* রাখো, এগিয়ে চলো" }
  ];

  var defaultCfg = {
    fps: 30, lead: 10, enter: 6, fpw: 11, hold: 18, gap: 4, tail: 14,
    fontSize: 6.2,          // কনটেইনার প্রস্থের % (cqw)
    yPos: 0.5,              // ০ উপরে, ১ নিচে
    accent: "#ffd23f", emph: "#ff4d6d", text: "#ffffff", dim: "rgba(255,255,255,.32)",
    bg: "radial-gradient(ellipse at 50% 40%, #1b2440 0%, #0a0e1c 70%)", // "transparent" দিলে ভিডিওর ওপর ওভারলে
    blobs: true, outline: true, showTag: false,
    tickerLabel: "সংবাদ",
    emojis: { "আগুন": "🔥", "সাহস": "💪", "স্বপ্ন": "✨", "নতুন": "🌟", "ভালোবাসা": "❤️", "জয়": "🏆", "সংবিধান": "📜", "ভারত": "🇮🇳", "শুরু": "🚀", "দিন": "☀️", "রাত": "🌙", "গান": "🎵", "মন": "💭", "হাসি": "😊", "বিজয়": "🏆", "শক্তি": "⚡", "আলো": "💡", "টাকা": "💰", "বন্ধু": "🤝" },
    font: "Hind Siliguri, Noto Sans Bengali, sans-serif"
  };

  /* ---------- parsing & layout ---------- */
  function parseWords(text) {
    var on = false, out = [];
    String(text).split(/\s+/).filter(Boolean).forEach(function (tok) {
      var startsStar = tok.charAt(0) === "*", endsStar = tok.charAt(tok.length - 1) === "*" && tok.length > 1;
      if (startsStar) on = true;
      var clean = tok.replace(/^\*+/, "").replace(/\*+$/, "");
      if (clean) out.push({ text: clean, emph: on });
      if (endsStar) on = false;
    });
    return out;
  }
  function parseLines(str) {
    return String(str).split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean).map(function (s) { return { text: s }; });
  }
  function layout(lines, cfg) {
    var cursor = cfg.lead, out = [];
    lines.forEach(function (ln) {
      var words = parseWords(ln.text);
      if (!words.length) return;
      var n = words.length;
      var start = ln.start != null ? ln.start : cursor;
      var end = ln.end != null ? ln.end : start + cfg.enter + n * cfg.fpw + cfg.hold;
      var w0 = start + cfg.enter, w1 = Math.max(w0 + n * 3, end - cfg.hold);
      var wt = words.map(function (w) { return glen(w.text); }), sum = wt.reduce(function (a, b) { return a + b; }, 0), acc = 0;
      words.forEach(function (w, i) {
        w.ws = w0 + (acc / sum) * (w1 - w0); acc += wt[i];
        w.we = w0 + (acc / sum) * (w1 - w0);
      });
      out.push({ start: start, end: end, words: words, text: ln.text });
      cursor = end + cfg.gap;
    });
    var total = (out.length ? out[out.length - 1].end : cfg.lead) + cfg.tail;
    return { lines: out, total: total };
  }
  function total(cfg, lines) { return Math.ceil(layout(lines, cfg).total); }

  /* ---------- word renderers ---------- */
  function span(w, css) { return '<span style="display:inline-block;' + css + '">' + esc(w.text) + "</span>"; }
  var SHADOW = "filter:drop-shadow(0 .06em .07em rgba(0,0,0,.55));";

  var STYLES = {
    pop: function (L, f, c) {
      return L.words.map(function (w) {
        var t = f - w.ws;
        if (t < 0) return span(w, "opacity:0;transform:scale(.3)");
        var k = Math.min(1, t / 9), sc = (0.35 + 0.65 * easeOutBack(k)) * (w.emph ? 1.15 : 1);
        var act = f < w.we, col = w.emph ? c.emph : (act ? c.accent : c.text), y = (1 - easeOutCubic(k)) * 0.25;
        return span(w, "color:" + col + ";transform:translateY(" + n2(y) + "em) scale(" + n2(sc) + ");" + SHADOW);
      }).join("");
    },
    karaoke: function (L, f, c) {
      return L.words.map(function (w) {
        var p = clamp((f - w.ws) / Math.max(1, w.we - w.ws), 0, 1), act = f >= w.ws && f < w.we, fill = w.emph ? c.emph : c.accent;
        var css = "color:transparent;background:linear-gradient(90deg," + fill + " " + n2(p * 100) + "%," + c.dim + " " + n2(p * 100) + "%);-webkit-background-clip:text;background-clip:text;" +
          (act ? "transform:translateY(-.07em) scale(1.07);" : "") + (w.emph ? "font-weight:700;" : "") + SHADOW;
        return span(w, css);
      }).join("");
    },
    slide: function (L, f, c) {
      return L.words.map(function (w) {
        var t = f - w.ws, k = clamp(t / 10, 0, 1), y = (1 - easeOutCubic(k)) * 115;
        var col = w.emph ? c.emph : c.text;
        return '<span style="display:inline-block;overflow:hidden;padding:.3em .05em;margin:-.3em -.05em"><span style="display:inline-block;opacity:' + (t < 0 ? 0 : 1) + ";transform:translateY(" + n2(y) + "%);color:" + col + ";" + SHADOW + '">' + esc(w.text) + "</span></span>";
      }).join("");
    },
    wave: function (L, f, c) {
      var pos = -1;
      L.words.forEach(function (w, i) { if (f >= w.ws) pos = i + clamp((f - w.ws) / Math.max(1, w.we - w.ws), 0, 1); });
      return L.words.map(function (w, i) {
        var d = i + 0.5 - pos, g = pos < 0 ? 0 : Math.exp(-d * d / 1.6), past = pos >= 0 && i + 1 <= pos;
        var col = w.emph ? c.emph : (g > 0.5 ? c.accent : c.text), op = pos < 0 ? 0.55 : (past || g > 0.2 ? 1 : 0.55);
        return span(w, "opacity:" + n2(op) + ";color:" + col + ";transform:translateY(" + n2(-0.28 * g) + "em) scale(" + n2(1 + 0.14 * g) + ");" + SHADOW);
      }).join("");
    },
    highlight: function (L, f, c) {
      return L.words.map(function (w) {
        var t = f - w.ws, p = t < 0 ? 0 : easeOutCubic(t / 7), act = f < w.we;
        var stay = w.emph ? 1 : (act ? 1 : 1 - smooth(w.we, w.we + 8, f));
        var boxOp = p * stay, boxCol = w.emph ? c.emph : c.accent, on = boxOp > 0.5;
        return '<span style="display:inline-block;position:relative;isolation:isolate;color:' + (on ? "#111" : c.text) + ";" + (on ? "" : SHADOW) + '">' +
          '<i style="position:absolute;z-index:-1;left:-.14em;right:-.14em;top:.06em;bottom:.04em;border-radius:.22em;background:' + boxCol + ";opacity:" + n2(boxOp) + ";transform:scaleX(" + n2(p) + ');transform-origin:left"></i>' + esc(w.text) + "</span>";
      }).join("");
    }
  };

  function impactBlock(L, f, c) {
    var a = -1;
    L.words.forEach(function (w, i) { if (f >= w.ws) a = i; });
    var main = "";
    if (a >= 0) {
      var w = L.words[a], t = f - w.ws, sc = 1 + 1.4 * (1 - easeOutBack(clamp(t / 7, 0, 1)));
      var rot = (rnd(a + L.start) - 0.5) * 8, dx = t < 5 ? Math.sin(t * 3) * (5 - t) * 0.12 : 0;
      var col = w.emph ? c.emph : c.accent;
      main = '<div style="display:inline-block;font-size:1.9em;line-height:1.1;padding:.06em .3em .12em;border-radius:.22em;background:' + col + ";color:#111;transform:translateX(" + n2(dx) + "em) rotate(" + n2(rot) + "deg) scale(" + n2(sc) + ");filter:drop-shadow(0 .08em .12em rgba(0,0,0,.5))\">" + esc(w.text) + "</div>";
    }
    var ctx = L.words.map(function (w, i) { return '<span style="color:' + (i === a ? c.accent : c.dim) + ';display:inline-block;margin:0 .15em">' + esc(w.text) + "</span>"; }).join("");
    return '<div style="display:flex;flex-direction:column;align-items:center;gap:.5em"><div style="min-height:2.4em;display:flex;align-items:center">' + main + '</div><div style="font-size:.42em;text-align:center;opacity:.9">' + ctx + "</div></div>";
  }


  /* ---------- extra styles ---------- */
  var NS = "-webkit-text-stroke:0;";
  function playhead(L, f) {
    var pos = -1;
    L.words.forEach(function (w, i) { if (f >= w.ws) pos = i + clamp((f - w.ws) / Math.max(1, w.we - w.ws), 0, 1); });
    return pos;
  }
  STYLES.typewriter = function (L, f, c) {
    return L.words.map(function (w) {
      var len = glen(w.text), dur = Math.max(1, w.we - w.ws), t = f - w.ws;
      var p = t < 0 ? 0 : Math.min(1, Math.ceil(clamp(t / dur, 0, 1) * len) / len), act = t >= 0 && f < w.we;
      var caret = act && Math.floor(f / 4) % 2 === 0 ? '<i style="position:absolute;top:.12em;bottom:.08em;left:' + n2(p * 100) + '%;width:.06em;margin-left:.05em;background:' + c.accent + '"></i>' : "";
      return '<span style="display:inline-block;position:relative;color:' + (w.emph ? c.emph : c.text) + ";" + SHADOW + '"><span style="display:inline-block;clip-path:inset(-.3em ' + n2((1 - p) * 100) + '% -.3em 0)">' + esc(w.text) + "</span>" + caret + "</span>";
    }).join("");
  };
  STYLES.drop = function (L, f, c) {
    return L.words.map(function (w) {
      var t = f - w.ws; if (t < 0) return span(w, "opacity:0");
      var y, sx = 1, sy = 1;
      if (t < 6) y = -2.4 * (1 - (t / 6) * (t / 6));
      else { var k = t - 6; y = -0.3 * Math.abs(Math.sin(k * 0.55)) * Math.exp(-k * 0.2); if (k < 3) { sy = 1 - 0.22 * (1 - k / 3); sx = 1 + 0.12 * (1 - k / 3); } }
      return span(w, "color:" + (w.emph ? c.emph : c.text) + ";transform:translateY(" + n2(y) + "em) scale(" + n2(sx) + "," + n2(sy) + ");transform-origin:50% 100%;" + SHADOW);
    }).join("");
  };
  STYLES.glitch = function (L, f, c) {
    return L.words.map(function (w, i) {
      var t = f - w.ws; if (t < 0) return span(w, "opacity:0");
      var fl = rnd(f * 3 + i) > 0.94, hot = t < 8 || fl;
      var dx = t < 8 ? (1 - t / 8) * 0.14 + rnd(f + i) * 0.05 : (fl ? 0.08 : 0.015);
      var jit = hot ? (rnd(f * 7 + i) - 0.5) * 0.08 : 0, skew = hot ? (rnd(f * 5 + i) - 0.5) * 14 : 0, tx = esc(w.text);
      return '<span style="display:inline-block;position:relative;transform:translate(' + n2(jit) + "em,0) skewX(" + n2(skew) + 'deg)">' +
        '<span style="color:#ff2a55;position:absolute;left:0;top:0;transform:translateX(' + n2(-dx) + 'em);mix-blend-mode:screen;opacity:.85">' + tx + "</span>" +
        '<span style="color:#22e6ff;position:absolute;left:0;top:0;transform:translateX(' + n2(dx) + 'em);mix-blend-mode:screen;opacity:.85">' + tx + "</span>" +
        '<span style="position:relative;color:' + (w.emph ? c.emph : c.text) + ';mix-blend-mode:screen">' + tx + "</span></span>";
    }).join("");
  };
  STYLES.neon = function (L, f, c) {
    return L.words.map(function (w, i) {
      var t = f - w.ws, col = w.emph ? c.emph : c.accent;
      if (t < 0) return span(w, NS + "color:rgba(255,255,255,.12);");
      var fl = (t < 8 && rnd(f + i * 7) > 0.5) || rnd(Math.floor(f / 2) + i) > 0.93;
      return span(w, NS + "color:#fff;opacity:" + (fl ? 0.55 : 1) + ";text-shadow:0 0 .06em #fff,0 0 .18em " + col + ",0 0 .4em " + col + ",0 0 .85em " + col + ";");
    }).join("");
  };
  STYLES.blurFocus = function (L, f, c) {
    return L.words.map(function (w) {
      var t = f - w.ws; if (t < 0) return span(w, "opacity:0");
      var k = easeOutCubic(t / 14);
      return span(w, "opacity:" + n2(k) + ";filter:blur(" + n2((1 - k) * 0.32) + "em)" + (k >= 1 ? " drop-shadow(0 .06em .07em rgba(0,0,0,.55))" : "") + ";transform:scale(" + n2(1.45 - 0.45 * k) + ");color:" + (w.emph ? c.emph : c.text));
    }).join("");
  };
  STYLES.flip3d = function (L, f, c) {
    return L.words.map(function (w) {
      var t = f - w.ws; if (t < 0) return span(w, "opacity:0");
      var k = easeOutBack(t / 12);
      return '<span style="display:inline-block;perspective:30em"><span style="display:inline-block;transform-origin:50% 100%;backface-visibility:hidden;transform:rotateX(' + n2((1 - k) * -100) + "deg);opacity:" + n2(Math.min(1, t / 3)) + ";color:" + (w.emph ? c.emph : c.text) + ";" + SHADOW + '">' + esc(w.text) + "</span></span>";
    }).join("");
  };
  STYLES.spotlight = function (L, f, c) {
    var pos = playhead(L, f);
    return L.words.map(function (w, i) {
      var d = i + 0.5 - pos, g = pos < 0 ? 0 : Math.exp(-d * d / 0.5), past = pos >= 0 && i + 1 <= pos;
      var op = pos < 0 ? 0.2 : (g > 0.05 ? 0.18 + 0.82 * g : (past ? 0.42 : 0.18));
      var col = g > 0.5 ? (w.emph ? c.emph : c.accent) : c.text;
      return span(w, "opacity:" + n2(op) + ";color:" + col + ";transform:scale(" + n2(0.92 + 0.3 * g) + ");filter:" + (g > 0.1 ? "drop-shadow(0 0 " + n2(0.45 * g) + "em " + c.accent + ")" : "none"));
    }).join("");
  };
  STYLES.elastic = function (L, f, c) {
    return L.words.map(function (w) {
      var t = f - w.ws; if (t < 0) return span(w, "opacity:0");
      var e = Math.exp(-0.2 * t), cs = Math.cos(0.75 * t), sx = 1 + 0.55 * e * cs, sy = 1 - 0.45 * e * cs, y = (1 - easeOutCubic(t / 8)) * 0.3;
      return span(w, "opacity:" + n2(Math.min(1, t / 2)) + ";color:" + (w.emph ? c.emph : c.text) + ";transform:translateY(" + n2(y) + "em) scale(" + n2(sx) + "," + n2(sy) + ");" + SHADOW);
    }).join("");
  };
  STYLES.strokePop = function (L, f, c) {
    return L.words.map(function (w, i) {
      var t = f - w.ws; if (t < 0) return span(w, "opacity:0");
      var k = easeOutBack(t / 8), sc = (0.5 + 0.5 * k) * (w.emph ? 1.2 : 1), rot = (rnd(i + L.start) - 0.5) * 6 * (1 - clamp(t / 10, 0, 1)), act = f < w.we;
      var col = w.emph ? c.emph : (act ? c.accent : "#ffffff");
      return span(w, "color:" + col + ";-webkit-text-stroke:.16em #000;paint-order:stroke fill;transform:rotate(" + n2(rot) + "deg) scale(" + n2(sc) + ");filter:drop-shadow(0 .07em 0 rgba(0,0,0,.9));");
    }).join("");
  };
  STYLES.underlineDraw = function (L, f, c) {
    return L.words.map(function (w) {
      var t = f - w.ws, op = t < 0 ? 0 : Math.min(1, t / 4), p = clamp((f - w.ws) / Math.max(1, w.we - w.ws), 0, 1);
      var ul = w.emph ? c.emph : c.accent, h = w.emph ? 0.14 : 0.08;
      return '<span style="display:inline-block;position:relative;opacity:' + n2(op) + ";color:" + (w.emph ? c.emph : c.text) + ";" + SHADOW + '"><i style="position:absolute;left:0;right:0;bottom:-.02em;height:' + h + "em;background:" + ul + ";border-radius:.1em;transform:scaleX(" + n2(p) + ") rotate(" + (w.emph ? -1.2 : 0) + 'deg);transform-origin:left"></i>' + esc(w.text) + "</span>";
    }).join("");
  };

  function stackBlock(L, f, c) {
    var a = -1;
    L.words.forEach(function (w, i) { if (f >= w.ws) a = i; });
    var rows = "", t = a >= 0 ? f - L.words[a].ws : 0, shift = a >= 0 ? (1 - easeOutCubic(t / 6)) * 0.55 : 0;
    for (var slot = 3; slot >= 0; slot--) {
      var i = a - slot;
      if (a < 0 || i < 0) { rows += '<div style="font-size:1.55em;line-height:1.02;visibility:hidden">&nbsp;</div>'; continue; }
      var w = L.words[i], age = slot, op = 1 - age * 0.25, sc = age === 0 ? 0.6 + 0.4 * easeOutBack(t / 7) : 1 - age * 0.06;
      var col = age === 0 ? (w.emph ? c.emph : c.accent) : c.text;
      rows += '<div style="font-size:1.55em;line-height:1.02;opacity:' + n2(op) + ";transform:scale(" + n2(sc) + ");color:" + col + ';-webkit-text-stroke:.1em #000;paint-order:stroke fill;filter:drop-shadow(0 .06em 0 rgba(0,0,0,.85))">' + esc(w.text) + "</div>";
    }
    return '<div style="display:flex;flex-direction:column;align-items:center;transform:translateY(' + n2(shift) + 'em)">' + rows + "</div>";
  }
  function bubbleBlock(L, f, c) {
    var k = easeOutBack((f - L.start) / 8);
    var words = L.words.map(function (w) {
      var tt = f - w.ws;
      return '<span style="display:inline-block;opacity:' + (tt < 0 ? 0 : 1) + ";transform:translateY(" + n2(tt < 0 ? 0.3 : (1 - easeOutCubic(tt / 6)) * 0.3) + "em);color:" + (w.emph ? c.emph : "#14182a") + ';margin:0 .14em">' + esc(w.text) + "</span>";
    }).join("");
    return '<div style="display:inline-block;position:relative;max-width:88%;background:#fff;border-radius:.9em;padding:.4em .7em .5em;font-size:.82em;line-height:1.35;transform:scale(' + n2(0.6 + 0.4 * k) + ');transform-origin:50% 100%;box-shadow:0 .2em .5em rgba(0,0,0,.35);-webkit-text-stroke:0">' + words +
      '<i style="position:absolute;left:1.2em;bottom:-.38em;width:.7em;height:.7em;background:#fff;transform:rotate(45deg);border-radius:.12em"></i></div>';
  }

  /* ---------- more styles (batch 3) ---------- */
  function clusters(str) { return String(str).match(/(?:\p{L}[\u200c\u200d]?\u09CD)*\p{L}\p{M}*|\p{M}+|./gsu) || [str]; }
  function starClip(n, r1, r2) {
    var pts = [];
    for (var i = 0; i < n * 2; i++) { var a = i * Math.PI / n, r = i % 2 ? r2 : r1; pts.push(n2(50 + r * Math.cos(a)) + "% " + n2(50 + r * Math.sin(a)) + "%"); }
    return "polygon(" + pts.join(",") + ")";
  }
  var STAR = starClip(12, 50, 36);
  var VAL = "display:inline-block;";

  STYLES.letterPop = function (L, f, c) {
    return L.words.map(function (w) {
      var cl = clusters(w.text), step = clamp((w.we - w.ws) / cl.length, 1.5, 4), col = w.emph ? c.emph : c.text;
      var inner = cl.map(function (g, i) {
        var t = f - (w.ws + i * step);
        if (t < 0) return '<span style="' + VAL + 'opacity:0">' + esc(g) + "</span>";
        return '<span style="' + VAL + "transform:translateY(" + n2((1 - easeOutCubic(t / 7)) * 0.45) + "em) scale(" + n2(0.4 + 0.6 * easeOutBack(t / 7)) + ");color:" + (t < 5 ? c.accent : col) + '">' + esc(g) + "</span>";
      }).join("");
      return '<span style="' + VAL + "white-space:nowrap;" + SHADOW + '">' + inner + "</span>";
    }).join("");
  };
  STYLES.scatterAssemble = function (L, f, c) {
    return L.words.map(function (w) {
      var cl = clusters(w.text), k = easeOutCubic((f - w.ws) / 14), t = f - w.ws, col = w.emph ? c.emph : c.text;
      if (t < 0) return span(w, "opacity:0");
      var inner = cl.map(function (g, i) {
        var h = Math.floor(w.ws) * 3 + i, dx = (rnd(h) - 0.5) * 6, dy = (rnd(h + 50) - 0.5) * 4, rot = (rnd(h + 90) - 0.5) * 200;
        return '<span style="' + VAL + "opacity:" + n2(Math.min(1, t / 3)) + ";transform:translate(" + n2(dx * (1 - k)) + "em," + n2(dy * (1 - k)) + "em) rotate(" + n2(rot * (1 - k)) + 'deg)">' + esc(g) + "</span>";
      }).join("");
      return '<span style="' + VAL + "white-space:nowrap;color:" + col + ";" + SHADOW + '">' + inner + "</span>";
    }).join("");
  };
  STYLES.inkBleed = function (L, f, c) {
    return L.words.map(function (w) {
      var t = f - w.ws; if (t < 0) return span(w, "opacity:0");
      var k = easeOutCubic(t / 16);
      return span(w, "opacity:" + n2(Math.min(1, t / 4)) + ";letter-spacing:" + n2((1 - k) * 0.14) + "em;transform:scale(" + n2(1.18 - 0.18 * k) + ");filter:blur(" + n2((1 - k) * 0.28) + "em)" + (k >= 1 ? " drop-shadow(0 .06em .07em rgba(0,0,0,.55))" : "") + ";color:" + (w.emph ? c.emph : c.text) + ";text-shadow:0 0 " + n2((1 - k) * 0.5) + "em " + c.accent);
    }).join("");
  };
  STYLES.shakeBass = function (L, f, c) {
    return L.words.map(function (w, i) {
      var t = f - w.ws; if (t < 0) return span(w, "opacity:.22");
      var amp = Math.exp(-t * 0.35) * (w.emph ? 0.12 : 0.05), dx = (rnd(f * 3 + i) - 0.5) * amp * 2, dy = (rnd(f * 5 + i) - 0.5) * amp * 2;
      return span(w, "color:" + (t < 3 ? c.accent : (w.emph ? c.emph : c.text)) + ";transform:translate(" + n2(dx) + "em," + n2(dy) + "em) scale(" + n2(1 + amp * 1.6) + ");" + SHADOW);
    }).join("");
  };
  STYLES.magnetic = function (L, f, c) {
    return L.words.map(function (w, i) {
      var t = f - w.ws; if (t < 0) return span(w, "opacity:0");
      var h = Math.floor(w.ws) + i * 11, k = easeOutBack(t / 14), r = 1 - k;
      return span(w, "opacity:" + n2(Math.min(1, t / 3)) + ";color:" + (w.emph ? c.emph : c.text) + ";transform:translate(" + n2((rnd(h) - 0.5) * 7 * r) + "em," + n2((rnd(h + 9) - 0.5) * 4 * r) + "em) rotate(" + n2((rnd(h + 3) - 0.5) * 90 * r) + "deg);" + SHADOW);
    }).join("");
  };
  STYLES.cardDeal = function (L, f, c) {
    return L.words.map(function (w, i) {
      var t = f - w.ws; if (t < 0) return span(w, "opacity:0");
      var k = easeOutBack(t / 12), r = 1 - k, tilt = (rnd(Math.floor(w.ws) + i) - 0.5) * 6;
      return span(w, "opacity:" + n2(Math.min(1, t / 2)) + ";background:#fff;color:" + (w.emph ? c.emph : "#14182a") + ";padding:.06em .32em .12em;border-radius:.2em;box-shadow:0 .1em .3em rgba(0,0,0,.45);-webkit-text-stroke:0;transform:translate(" + n2(6 * r) + "em," + n2(5 * r) + "em) rotate(" + n2(tilt + 40 * r) + "deg)");
    }).join("");
  };
  STYLES.splitSlice = function (L, f, c) {
    return L.words.map(function (w) {
      var t = f - w.ws; if (t < 0) return span(w, "opacity:0");
      var k = easeOutCubic(t / 10), col = w.emph ? c.emph : c.text, tx = esc(w.text), base = "position:absolute;left:0;top:0;color:" + col + ";";
      return '<span style="' + VAL + 'position:relative"><span style="opacity:0">' + tx + "</span>" +
        '<span style="' + base + "clip-path:inset(-.3em 0 50% 0);transform:translateX(" + n2(-1.2 * (1 - k)) + 'em)">' + tx + "</span>" +
        '<span style="' + base + "clip-path:inset(50% 0 -.3em 0);transform:translateX(" + n2(1.2 * (1 - k)) + 'em)">' + tx + "</span>" +
        (t < 7 ? '<i style="position:absolute;left:-.1em;right:-.1em;top:50%;height:.03em;background:#fff;opacity:' + n2(1 - t / 7) + '"></i>' : "") + "</span>";
    }).join("");
  };
  STYLES.gradientFlow = function (L, f, c) {
    return L.words.map(function (w, i) {
      var t = f - w.ws; if (t < 0) return span(w, "opacity:0");
      var sc = 0.5 + 0.5 * easeOutBack(t / 9);
      return span(w, "color:transparent;background:linear-gradient(90deg,#ff4d6d,#ffd23f,#4ad0ff,#7b5cff,#ff4d6d);background-size:300% 100%;background-position:" + n2((f * 3 + i * 40) % 300) + "% 0;-webkit-background-clip:text;background-clip:text;transform:scale(" + n2(sc) + ");" + SHADOW);
    }).join("");
  };
  STYLES.fire = function (L, f, c) {
    return L.words.map(function (w, i) {
      var t = f - w.ws; if (t < 0) return span(w, "opacity:.12");
      var sparks = "";
      for (var j = 0; j < 5; j++) {
        var life = (f * 0.1 + rnd(j + i * 9)) % 1;
        sparks += '<i style="position:absolute;left:' + n2(10 + rnd(j + 3 + i) * 80) + "%;top:" + n2(-life * 0.9 * 100) + "%;width:" + n2(0.07 * (1 - life)) + "em;height:" + n2(0.07 * (1 - life)) + 'em;border-radius:50%;background:#ffb02e;opacity:' + n2(1 - life) + '"></i>';
      }
      return '<span style="' + VAL + "position:relative;transform:scaleY(" + n2(1 + 0.035 * Math.sin(f * 0.7 + i)) + ');transform-origin:50% 100%"><span style="' + VAL + "color:transparent;background:linear-gradient(0deg,#ff2a00 0%,#ff8a00 45%,#ffe14a 100%);-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 -.04em .1em #ff6a00) drop-shadow(0 -.1em .3em #ff3d00)" + '">' + esc(w.text) + "</span>" + sparks + "</span>";
    }).join("");
  };
  STYLES.chrome3d = function (L, f, c) {
    return L.words.map(function (w) {
      var t = f - w.ws; if (t < 0) return span(w, "opacity:0");
      var k = easeOutBack(t / 9), d = 0.08 * clamp(k, 0, 1.1), sh = [];
      for (var i = 1; i <= 8; i++) { var o = d * i / 8, v = Math.round(176 - i * 15); sh.push(n2(o) + "em " + n2(o) + "em 0 rgb(" + v + "," + (v + 8) + "," + (v + 24) + ")"); }
      sh.push(n2(d * 1.4) + "em " + n2(d * 1.6) + "em .12em rgba(0,0,0,.6)");
      return span(w, NS + "color:" + (w.emph ? "#ffd7de" : "#f1f5ff") + ";text-shadow:" + sh.join(",") + ";transform:scale(" + n2(1.25 - 0.25 * clamp(k, 0, 1)) + ") translate(" + n2(-d / 2) + "em," + n2(-d / 2) + "em)");
    }).join("");
  };
  STYLES.paperCut = function (L, f, c) {
    return L.words.map(function (w, i) {
      var t = f - w.ws; if (t < 0) return span(w, "opacity:0");
      var k = easeOutCubic(t / 9), tilt = (rnd(Math.floor(w.ws) + i) - 0.5) * 5, b = w.emph ? c.emph : c.accent;
      return span(w, NS + "background:#fffaf0;color:#1a1a2e;padding:.04em .3em .1em;border-radius:.12em;transform:rotate(" + n2(tilt * k) + "deg) scale(" + n2(0.8 + 0.2 * k) + ");box-shadow:" + n2(0.06 * k) + "em " + n2(0.07 * k) + "em 0 " + b + "," + n2(0.12 * k) + "em " + n2(0.14 * k) + "em 0 #4ad0ff," + n2(0.2 * k) + "em " + n2(0.26 * k) + "em .1em rgba(0,0,0,.4)");
    }).join("");
  };
  STYLES.comicBurst = function (L, f, c) {
    return L.words.map(function (w, i) {
      var t = f - w.ws; if (t < 0) return span(w, "opacity:0");
      var k = easeOutBack(t / 8), act = f < w.we, col = w.emph ? c.emph : c.accent, burst = "";
      if (w.emph || act) {
        var sc = (w.emph ? 1 : 0.8) * k, rot = f * 0.6 * (i % 2 ? 1 : -1);
        burst = '<i style="position:absolute;left:-40%;right:-40%;top:-70%;bottom:-70%;z-index:-1;transform:rotate(' + n2(rot) + "deg) scale(" + n2(sc * 1.08) + ');clip-path:' + STAR + ';background:#000"></i>' +
          '<i style="position:absolute;left:-40%;right:-40%;top:-70%;bottom:-70%;z-index:-1;transform:rotate(' + n2(rot) + "deg) scale(" + n2(sc) + ');clip-path:' + STAR + ";background:" + col + '"></i>';
      }
      return '<span style="' + VAL + "position:relative;isolation:isolate;margin:0 .15em;color:#fff;-webkit-text-stroke:.1em #000;paint-order:stroke fill;transform:scale(" + n2(0.6 + 0.4 * k) + ");filter:drop-shadow(0 .05em 0 rgba(0,0,0,.85))" + '">' + burst + esc(w.text) + "</span>";
    }).join("");
  };
  STYLES.stamp = function (L, f, c) {
    return L.words.map(function (w, i) {
      var t = f - w.ws; if (t < 0) return span(w, "opacity:0");
      var k = easeOutCubic(t / 4), sc = 1 + 1.4 * (1 - k), rot = (rnd(Math.floor(w.ws) + i) - 0.5) * 12, col = w.emph ? c.emph : c.accent, dx = t >= 4 && t < 8 ? Math.sin(t * 5) * 0.02 : 0;
      return span(w, NS + "opacity:" + n2(0.4 + 0.55 * k) + ";color:" + col + ";border:.07em solid " + col + ";border-radius:.18em;padding:0 .26em .06em;background:rgba(255,255,255,.06);letter-spacing:.03em;transform:translateX(" + n2(dx) + "em) rotate(" + n2(rot) + "deg) scale(" + n2(sc) + ");filter:drop-shadow(0 .04em .08em rgba(0,0,0,.6))");
    }).join("");
  };
  STYLES.emojiSticker = function (L, f, c) {
    var map = c.emojis || {};
    return L.words.map(function (w, i) {
      var t = f - w.ws; if (t < 0) return span(w, "opacity:0");
      var k = easeOutBack(t / 8), key = w.text.replace(/[,।.!?;:"'‘’“”\-—]/g, ""), em = map[key] || (w.emph ? "✨" : ""), st = "";
      if (em) {
        var tk = easeOutBack((t - 3) / 9), wob = Math.sin(f * 0.18 + i) * 6;
        st = '<span style="position:absolute;right:-.55em;top:-.85em;font-size:.85em;transform:scale(' + n2(Math.max(0, tk)) + ") rotate(" + n2(14 + wob) + 'deg);-webkit-text-stroke:0;filter:drop-shadow(.04em 0 0 #fff) drop-shadow(-.04em 0 0 #fff) drop-shadow(0 .04em 0 #fff) drop-shadow(0 -.04em 0 #fff)">' + em + "</span>";
      }
      return '<span style="' + VAL + "position:relative;margin:0 .1em;color:" + (w.emph ? c.emph : c.text) + ";transform:scale(" + n2(0.4 + 0.6 * k) + ");" + SHADOW + '">' + esc(w.text) + st + "</span>";
    }).join("");
  };
  STYLES.wipeReveal = function (L, f, c) {
    return L.words.map(function (w) {
      var t = f - w.ws; if (t < 0) return span(w, "opacity:0");
      var p = (function (x) { x = clamp(x, 0, 1); return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; })(t / 10);
      return '<span style="' + VAL + "position:relative;color:" + (w.emph ? c.emph : c.text) + ";" + SHADOW + '"><span style="' + VAL + "clip-path:inset(-.3em " + n2((1 - p) * 100) + '% -.3em 0)">' + esc(w.text) + "</span>" +
        (p < 1 ? '<i style="position:absolute;top:.04em;bottom:.02em;left:' + n2(p * 100) + "%;width:.12em;background:" + c.accent + ';border-radius:.05em"></i>' : "") + "</span>";
    }).join("");
  };

  function zoomBlock(L, f, c) {
    var a = -1;
    L.words.forEach(function (w, i) { if (f >= w.ws) a = i; });
    var o = "";
    for (var j = Math.max(0, a - 1); j <= a && j >= 0; j++) {
      var w = L.words[j], col = w.emph ? c.emph : (j === a ? c.accent : c.text), s, op, bl = 0;
      if (j === a) { var t = f - w.ws; s = 0.2 + 0.8 * easeOutCubic(t / 9); op = Math.min(1, t / 3); }
      else { var u = clamp((f - L.words[j + 1].ws) / 12, 0, 1); s = 1 + 3.5 * u * u; op = 1 - u; bl = u * 0.15; }
      o += '<div style="position:absolute;left:0;right:0;top:50%;line-height:1;font-size:1.9em;color:' + col + ";opacity:" + n2(op) + ";filter:blur(" + n2(bl) + "em);transform:translateY(-50%) scale(" + n2(s) + ')">' + esc(w.text) + "</div>";
    }
    return '<div style="position:relative;height:2.6em">' + o + "</div>";
  }
  function vhsBlock(L, f, c) {
    var g = rnd(Math.floor(f / 3)) > 0.9, dx = g ? (rnd(f) - 0.5) * 0.25 : 0;
    var words = L.words.map(function (w, i) {
      var t = f - w.ws; if (t < 0) return span(w, "opacity:0");
      var fl = t < 5 && rnd(f + i) > 0.5;
      return span(w, "opacity:" + (fl ? 0.4 : 1) + ";color:" + (w.emph ? "#ffd2dc" : "#fff") + ";text-shadow:.045em 0 0 rgba(255,0,60,.85),-.045em 0 0 rgba(0,255,255,.85),0 0 .2em rgba(255,255,255,.35)");
    }).join("");
    return '<div style="position:relative;display:inline-block;padding:.1em .3em;filter:saturate(1.4) contrast(1.1);transform:translateX(' + n2(dx) + 'em)">' +
      '<div style="position:absolute;left:.3em;top:-1.1em;font-size:.32em;font-family:monospace;color:#fff;letter-spacing:.1em;opacity:.9;-webkit-text-stroke:0">PLAY ▶</div>' +
      '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:.08em .3em">' + words + "</div>" +
      '<div style="position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,.28) 0 .03em,transparent .03em .07em);pointer-events:none"></div></div>';
  }
  function tickerBlock(L, f, c) {
    var k = easeOutCubic((f - L.start) / 8);
    var words = L.words.map(function (w) {
      var tt = f - w.ws;
      return '<span style="display:inline-block;opacity:' + (tt < 0 ? 0 : 1) + ";color:" + (w.emph ? c.accent : "#fff") + ";margin:0 .12em;transform:translateX(" + n2(tt < 0 ? 0.5 : (1 - easeOutCubic(tt / 6)) * 0.5) + 'em)">' + esc(w.text) + "</span>";
    }).join("");
    return '<div style="display:flex;align-items:stretch;text-align:left;font-size:.62em;transform:translateY(' + n2((1 - k) * 1.2) + 'em);box-shadow:0 .2em .6em rgba(0,0,0,.45);-webkit-text-stroke:0"><div style="background:' + c.emph + ';color:#fff;padding:.35em .8em;font-weight:700;letter-spacing:.04em;white-space:nowrap">' + esc(c.tickerLabel || "সংবাদ") +
      '</div><div style="flex:1;background:rgba(10,20,50,.94);border-top:.1em solid ' + c.accent + ';padding:.35em .8em;line-height:1.35">' + words + "</div></div>";
  }
  function ribbonBlock(L, f, c) {
    var k = easeOutBack((f - L.start) / 9);
    var words = L.words.map(function (w) {
      var tt = f - w.ws;
      return '<span style="display:inline-block;opacity:' + (tt < 0 ? 0 : 1) + ";color:" + (w.emph ? "#fff" : "#1a1030") + ";transform:translateY(" + n2(tt < 0 ? 0.3 : (1 - easeOutCubic(tt / 6)) * 0.3) + 'em)">' + esc(w.text) + "</span>";
    }).join("");
    var clip = "polygon(0 0,100% 0,calc(100% - .55em) 50%,100% 100%,0 100%,.55em 50%)";
    return '<div style="position:relative;display:inline-block;padding:.22em 1.3em .3em;font-size:.88em;-webkit-text-stroke:0;transform:scaleX(' + n2(clamp(k, 0, 1.05)) + ')">' +
      '<i style="position:absolute;inset:.12em -.06em -.12em .06em;background:rgba(0,0,0,.4);clip-path:' + clip + '"></i>' +
      '<i style="position:absolute;inset:0;background:' + c.accent + ";clip-path:" + clip + '"></i>' +
      '<div style="position:relative;display:flex;flex-wrap:wrap;justify-content:center;gap:.05em .3em;filter:none">' + words + "</div></div>";
  }

  var CUSTOM = { impact: impactBlock, stack: stackBlock, bubble: bubbleBlock, zoomThrough: zoomBlock, retroVHS: vhsBlock, newsTicker: tickerBlock, ribbon: ribbonBlock };

  /* ---------- full frame ---------- */
  function render(variant, f, cfg, lines) {
    cfg = cfg || defaultCfg; lines = lines || DEMO;
    var lay = layout(lines, cfg), c = cfg;
    var o = '<div style="position:absolute;inset:0;container-type:size;overflow:hidden;background:' + c.bg + ';font-family:' + c.font + '">';
    if (c.blobs && c.bg !== "transparent") {
      o += '<div style="position:absolute;width:55cqmin;height:55cqmin;border-radius:50%;left:' + n2(15 + 10 * Math.sin(f * 0.02)) + '%;top:' + n2(10 + 8 * Math.cos(f * 0.017)) + '%;background:' + c.accent + ';opacity:.10;filter:blur(8cqmin)"></div>';
      o += '<div style="position:absolute;width:50cqmin;height:50cqmin;border-radius:50%;right:' + n2(10 + 10 * Math.cos(f * 0.016)) + '%;bottom:' + n2(8 + 8 * Math.sin(f * 0.021)) + '%;background:' + c.emph + ';opacity:.10;filter:blur(8cqmin)"></div>';
    }
    var L = null;
    for (var i = 0; i < lay.lines.length; i++) { if (f >= lay.lines[i].start && f < lay.lines[i].end) { L = lay.lines[i]; break; } }
    if (L) {
      var op = Math.min(smooth(L.start, L.start + 4, f), 1 - smooth(L.end - 5, L.end, f));
      var exit = (1 - (1 - smooth(L.end - 5, L.end, f))) * -0.35;
      var inner = CUSTOM[variant] ? CUSTOM[variant](L, f, c) : '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:.08em .3em">' + STYLES[variant](L, f, c) + "</div>";
      o += '<div style="position:absolute;left:6%;right:6%;top:' + n2(c.yPos * 100) + '%;transform:translateY(calc(-50% + ' + n2(exit) + 'em));opacity:' + n2(op) +
        ";text-align:center;font-weight:700;line-height:1.3;font-size:" + c.fontSize + "cqw;" + (c.outline ? "-webkit-text-stroke:.012em rgba(0,0,0,.35);" : "") + '">' + inner + "</div>";
    }
    if (c.showTag) o += '<div style="position:absolute;left:4%;top:3.5%;font-size:2.2cqw;color:' + c.accent + ';font-weight:700;letter-spacing:.06em">' + esc(VARIANT_NAMES[variant] + " · " + variant) + "</div>";
    o += "</div>";
    return o;
  }

  return { render: render, total: total, layout: layout, parseLines: parseLines, defaultCfg: defaultCfg, demo: DEMO, variants: VARIANTS, names: VARIANT_NAMES };
})();

export default KinCore;
