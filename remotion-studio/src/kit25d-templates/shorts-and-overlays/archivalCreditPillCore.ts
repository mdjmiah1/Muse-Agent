// @ts-nocheck
/* ArchivalCreditPill: পিলের লেআউট, আইকন (ক্যামেরা/পিন/ল্যাব/বই), স্লাইড-ইন ও ফেড-আউট */
var PillCore = (function () {
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function easeOutCubic(x) { x = clamp(x, 0, 1); return 1 - Math.pow(1 - x, 3); }
  function easeInCubic(x) { x = clamp(x, 0, 1); return x * x * x; }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function n2(x) { return Math.round(x * 100) / 100; }

  var DURATION = 120, IN_FRAMES = 15, OUT_FRAMES = 15;
  var defaultProps = {
    corner: "bottom-left",
    kind: "archive",
    primaryTextBn: "আর্কাইভ: দৈনিক যুগান্তর, ১৯৪৭",
    secondaryTextBn: "ডিজিটাল সংগ্রহ"
  };
  var defaultCfg = { font: "Hind Siliguri, Noto Sans Bengali, sans-serif" };

  // রং: আইকন-বৃত্ত, পালস-ডট
  var KINDS = {
    archive: { color: "#ffb84a", dot: "#3ddc84" },
    location: { color: "#ff5d73", dot: "#2fe6ff" },
    simulation: { color: "#8b7bff", dot: "#2fe6ff" },
    source: { color: "#4ab3ff", dot: "#3ddc84" }
  };
  // 24x24, stroke আইকন
  var ICONS = {
    archive: '<path d="M4 8.5A1.5 1.5 0 0 1 5.5 7H8l1.2-2h5.6L16 7h2.5A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"/><circle cx="12" cy="12.5" r="3.4"/>',
    location: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
    simulation: '<path d="M9.5 3.5h5M10.5 3.5v5.2L5.2 18a1.8 1.8 0 0 0 1.6 2.7h10.4a1.8 1.8 0 0 0 1.6-2.7l-5.3-9.3V3.5"/><path d="M7.6 14.5h8.8"/>',
    source: '<path d="M12 6.5C10.2 5.2 7.8 4.6 4.5 4.8v12.4c3.3-.2 5.7.4 7.5 1.7 1.8-1.3 4.2-1.9 7.5-1.7V4.8c-3.3-.2-5.7.4-7.5 1.7z"/><path d="M12 6.5v12.4"/>'
  };

  function pillAt(f) {
    var inK = easeOutCubic(f / IN_FRAMES);
    var outK = easeInCubic((f - (DURATION - OUT_FRAMES)) / OUT_FRAMES);
    return { slide: 1 - inK, opacity: clamp(inK * (1 - outK) * 1.0, 0, 1), outK: outK };
  }

  function render(f, props, cfg) {
    var p = {}, k;
    for (k in defaultProps) p[k] = defaultProps[k];
    for (k in (props || {})) if (props[k] != null) p[k] = props[k];
    cfg = cfg || defaultCfg;
    var kind = KINDS[p.kind] ? p.kind : "archive", K = KINDS[kind];
    var right = p.corner.indexOf("right") >= 0, bottom = p.corner.indexOf("bottom") >= 0;
    var a = pillAt(f);
    var dir = right ? 1 : -1;
    var tx = dir * (a.slide * 12) + dir * a.outK * 1.2;   // cqw: স্লাইড-ইন, শেষে সামান্য সরে ফেড
    var ty = (bottom ? 1 : -1) * a.slide * 1.2;
    var pulse = (f % 40) / 40;
    var o = '<div style="position:absolute;inset:0;container-type:size;overflow:hidden;font-family:' + cfg.font + '">';
    o += '<div style="position:absolute;' + (right ? "right" : "left") + ":3.1cqw;" + (bottom ? "bottom" : "top") + ":" + (bottom ? "5.2" : "4.2") + "cqw;opacity:" + n2(a.opacity) + ";transform:translate(" + n2(tx) + "cqw," + n2(ty) + 'cqw)">';
    o += '<div style="display:flex;align-items:center;gap:1.1cqw;flex-direction:' + (right ? "row-reverse" : "row") + ';padding:.7cqw 2cqw .7cqw .7cqw;border-radius:99cqw;background:linear-gradient(180deg,rgba(24,30,48,.92),rgba(10,14,26,.92));border:.1cqw solid rgba(255,255,255,.2);box-shadow:0 .5cqw 1.6cqw rgba(0,0,0,.45),inset 0 .1cqw 0 rgba(255,255,255,.12);' + (right ? "padding:.7cqw .7cqw .7cqw 2cqw;" : "") + '">';
    // আইকন-বৃত্ত
    o += '<div style="flex:none;width:3.6cqw;height:3.6cqw;border-radius:50%;background:' + K.color + ';display:flex;align-items:center;justify-content:center;box-shadow:0 0 1.4cqw ' + K.color + '66"><svg viewBox="0 0 24 24" style="width:2.1cqw;height:2.1cqw" fill="none" stroke="#14141e" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + ICONS[kind] + "</svg></div>";
    // টেক্সট
    o += '<div style="display:flex;flex-direction:column;gap:.15cqw;' + (right ? "align-items:flex-end;text-align:right;" : "") + 'max-width:42cqw"><div style="font-size:1.7cqw;font-weight:700;color:#fff;line-height:1.3">' + esc(p.primaryTextBn) + "</div>" +
      (p.secondaryTextBn ? '<div style="font-size:1.2cqw;font-weight:500;color:rgba(255,255,255,.72);line-height:1.3">' + esc(p.secondaryTextBn) + "</div>" : "") + "</div>";
    // পালস ডট
    o += '<div style="position:relative;flex:none;width:1.5cqw;height:1.5cqw;margin:0 .1cqw"><i style="position:absolute;inset:0;border-radius:50%;background:' + K.dot + ";transform:scale(" + n2(1 + pulse * 2.3) + ");opacity:" + n2(0.55 * (1 - pulse)) + '"></i><i style="position:absolute;inset:.2cqw;border-radius:50%;background:' + K.dot + ";box-shadow:0 0 .8cqw " + K.dot + '"></i></div>';
    o += "</div></div></div>";
    return o;
  }
  return { render: render, DURATION: DURATION, defaultProps: defaultProps, defaultCfg: defaultCfg, kinds: ["archive", "location", "simulation", "source"], corners: ["top-left", "top-right", "bottom-left", "bottom-right"] };
})();

export default PillCore;
