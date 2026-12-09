import React from "react";
import {
  AbsoluteFill, Audio, Easing, Img, Sequence, staticFile, interpolate, spring, useCurrentFrame, useVideoConfig,
} from "remotion";
// Font: Noto Sans Bengali is installed on this VM; the Remotion font
// loader is NOT used — fonts.gstatic.com is blocked by the egress proxy
// (same fix as DeshExamLaunch).
const fontFamily = '"Noto Sans Bengali", sans-serif';
const BN = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
const toBn = (n: number | string) => String(n).replace(/\d/g, (d) => BN[Number(d)]);

// ---- Data (edit here) ----
export const resultData = {
  correct: 40, wrong: 10, skipped: 1, total: 51,
  rank: "Top 10-এ",
  learned: [
    "ভারতের সংবিধান সম্পর্কে ভালো জ্ঞান আছে।",
    "মধ্যযুগের ইতিহাসে আরও মনোযোগ দিন।",
    "সাধারণ জ্ঞানের গুরুত্বপূর্ণ প্রশ্নগুলো অনুশীলন করুন।",
  ],
};

const GOLD = "#FFC62A";
const NAVY = "#071535";
const PANEL = "rgba(13,35,85,0.75)";
const pct = (n: number) => Math.round((n / resultData.total) * 100);

// fade + slide-up helper
const useIn = (delay: number, dur = 20) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [delay, delay + dur], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic),
  });
  return { opacity: p, transform: `translateY(${(1 - p) * 40}px)` } as React.CSSProperties;
};

const panel: React.CSSProperties = {
  background: PANEL, border: "2px solid rgba(80,130,255,0.35)",
  borderRadius: 26, padding: "26px 32px", boxSizing: "border-box",
};

const CountUp: React.FC<{ to: number; delay: number; color?: string; size?: number }> = ({ to, delay, color = "#fff", size = 54 }) => {
  const f = useCurrentFrame();
  const v = Math.round(interpolate(f, [delay, delay + 40], [0, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  return <span style={{ fontSize: size, fontWeight: 700, color }}>{toBn(v)}</span>;
};

const Row: React.FC<{ icon: string; bg: string; label: string; n: number; p: number; color: string; delay: number }> = (x) => (
  <div style={{ display: "flex", alignItems: "center", height: 80, borderBottom: "1px solid rgba(255,255,255,0.12)", ...useIn(x.delay) }}>
    <div style={{ width: 56, height: 56, borderRadius: 28, background: x.bg, display: "grid", placeItems: "center", fontSize: 34, marginRight: 22 }}>{x.icon}</div>
    <div style={{ flex: 1, fontSize: 34 }}>{x.label}</div>
    <CountUp to={x.n} delay={x.delay + 5} color={x.color} />
    <span style={{ width: 112, textAlign: "right", fontSize: 30, opacity: 0.8 }}>({toBn(x.p)}%)</span>
  </div>
);

const Donut: React.FC<{ size: number; stroke: number; progress: number; color: string; track: string; label: string; fontSize: number }> = (p) => {
  const r = (p.size - p.stroke) / 2, c = 2 * Math.PI * r;
  return (
    <div style={{ position: "relative", width: p.size, height: p.size }}>
      <svg width={p.size} height={p.size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={p.size / 2} cy={p.size / 2} r={r} stroke={p.track} strokeWidth={p.stroke} fill="none" />
        <circle cx={p.size / 2} cy={p.size / 2} r={r} stroke={p.color} strokeWidth={p.stroke} fill="none"
          strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - p.progress)} />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontSize: p.fontSize, fontWeight: 700 }}>{p.label}</div>
    </div>
  );
};

const Confetti: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0 }}>
      {Array.from({ length: 34 }).map((_, i) => {
        const x = (i * 197) % 1920, speed = 2 + (i % 5), y = ((f * speed + i * 83) % 1200) - 100;
        return <div key={i} style={{
          position: "absolute", left: x, top: y, width: 10, height: 18, background: GOLD,
          opacity: 0.38, transform: `rotate(${f * 4 + i * 30}deg)`
        }} />;
      })}
    </div>
  );
};

const Btn: React.FC<{ children: React.ReactNode; bg: string; color: string; delay: number }> = ({ children, bg, color, delay }) => (
  <div style={{
    flex: 1, height: 96, borderRadius: 48, background: bg, color, fontSize: 36, fontWeight: 700,
    display: "grid", placeItems: "center", border: "2px solid rgba(255,255,255,0.3)", ...useIn(delay)
  }}>{children}</div>
);

export const DeshExamResult: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const acc = pct(resultData.correct);
  const prog = interpolate(f, [30, 90], [0, acc / 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const trophy = spring({ frame: f - 10, fps, config: { damping: 12 } });
  const ribbon = spring({ frame: f - 35, fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ fontFamily, color: "#fff", background: `radial-gradient(circle at 50% 35%, #1a4fb0 0%, #0a2257 45%, ${NAVY} 100%)` }}>
      <Confetti />
      <Sequence from={12} durationInFrames={45}>
        <Audio src={staticFile("sfx/success_chime.wav")} volume={0.3} />
      </Sequence>

      <div style={{ position: "relative", width: "100%", height: "100%", zIndex: 2 }}>
      {/* Header */}
      <div style={{ position: "absolute", top: 24, left: 60, right: 60, height: 110, display: "flex", alignItems: "center", ...useIn(0) }}>
        {/* v5 (2026-11-20): user's real brand logo replaces the generic "DE" result_logo.jpg. No circular crop — the logo is a D shape with a cap/tick that a borderRadius:50 would clip. */}
        <Img src={staticFile("deshexam/brand-logo.png")} style={{ width: 100, height: 100, objectFit: "contain", flexShrink: 0 }} />
        <div style={{ marginLeft: 24 }}>
          <div style={{ fontSize: 60, fontWeight: 700, lineHeight: 1 }}>Desh<span style={{ color: GOLD }}>Exam</span></div>
          <div style={{ fontSize: 20, letterSpacing: 3 }}>LEARN • PRACTICE • SUCCEED</div>
        </div>
        <div style={{ flex: 1, textAlign: "center", fontSize: 44, fontWeight: 700 }}>📖 স্টার ট্যালেন্ট পরীক্ষা • দ্বিতীয় শ্রেণী</div>
        <div style={{ border: `3px solid ${GOLD}`, borderRadius: 50, padding: "14px 36px", fontSize: 36, fontWeight: 700 }}>✔ মক টেস্ট সম্পূর্ণ হলো</div>
      </div>

      {/* Left panel */}
      <div style={{ ...panel, position: "absolute", left: 40, top: 160, width: 540, height: 660, ...useIn(10) }}>
        <div style={{ fontSize: 42, fontWeight: 700, color: GOLD, paddingBottom: 14, borderBottom: "1px solid rgba(255,255,255,0.2)" }}>আপনার ফলাফল</div>
        <Row icon="✓" bg="#22b04a" label="সঠিক উত্তর" n={resultData.correct} p={pct(resultData.correct)} color="#33e06a" delay={20} />
        <Row icon="✕" bg="#e0242b" label="ভুল উত্তর" n={resultData.wrong} p={pct(resultData.wrong)} color="#ff3b3b" delay={28} />
        <Row icon="−" bg="#8b94a8" label="এড়িয়ে গেছেন" n={resultData.skipped} p={pct(resultData.skipped)} color="#cfd5e3" delay={36} />
        <div style={{ display: "flex", alignItems: "center", height: 90, borderBottom: "1px solid rgba(255,255,255,0.12)", ...useIn(44) }}>
          <span style={{ fontSize: 44, marginRight: 20 }}>🏅</span>
          <span style={{ flex: 1, fontSize: 34 }}>মোট নম্বর</span>
          <CountUp to={resultData.correct} delay={46} color={GOLD} size={64} />
          <span style={{ fontSize: 44, color: GOLD }}>&nbsp;/ {toBn(resultData.total)}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 28, padding: "20px 24px", borderRadius: 20, background: "rgba(255,198,42,0.12)", border: `2px solid ${GOLD}66`, ...useIn(52) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{ fontSize: 48 }}>⭐</span>
            <div>
              <div style={{ fontSize: 28, opacity: 0.88 }}>পারফরম্যান্স গ্রেড</div>
              <div style={{ fontSize: 34, fontWeight: 700, color: GOLD }}>চমৎকার প্রস্তুতি</div>
            </div>
          </div>
          <div style={{ width: 92, height: 92, borderRadius: 46, background: "linear-gradient(#ffe27a,#f2a900)", color: "#2a1a00", display: "grid", placeItems: "center", fontSize: 48, fontWeight: 800, boxShadow: "0 8px 20px rgba(255,198,42,0.35)" }}>A+</div>
        </div>
      </div>

      {/* Center */}
      <div style={{ position: "absolute", left: 600, width: 720, top: 150, textAlign: "center" }}>
        <Img src={staticFile("deshexam/trophy.png")} style={{ height: 230, display: "block", margin: "0 auto", transform: `scale(${trophy})` }} />
        <div style={{
          margin: "15px auto 0", width: 680, padding: "10px 0", fontSize: 72, lineHeight: 1.4, fontWeight: 700, color: "#3a2300",
          background: "linear-gradient(#ffe27a,#f2a900)", borderRadius: 14, transform: `scale(${ribbon})`, boxShadow: "0 10px 30px rgba(0,0,0,0.4)"
        }}>
          দারুণ করেছেন!
        </div>
        <div style={{ fontSize: 44, lineHeight: 1.4, fontWeight: 700, marginTop: 10, ...useIn(55) }}>আপনি সত্যিই অসাধারণ!</div>
        <div style={{ ...panel, margin: "20px auto 0", width: 640, padding: "8px 0", border: `2px solid ${GOLD}`, ...useIn(65) }}>
          <div style={{ fontSize: 36, lineHeight: 1.4 }}>👑 আপনার অবস্থান</div>
          <div style={{ fontSize: 80, lineHeight: 1.3, fontWeight: 700, color: GOLD }}>{resultData.rank}</div>
        </div>
      </div>

      {/* Right panels */}
      <div style={{ ...panel, position: "absolute", right: 40, top: 160, width: 540, height: 360, ...useIn(15) }}>
        <div style={{ fontSize: 40, fontWeight: 700, marginBottom: 10 }}>বিষয়ভিত্তিক বিশ্লেষণ</div>
        <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
          <div>
            <Donut size={190} stroke={26} progress={prog} color="#1fe07a" track="rgba(255,255,255,0.18)" label={`${toBn(Math.round(prog * 100))}%`} fontSize={48} />
            <div style={{ textAlign: "center", fontSize: 26, lineHeight: 1.3, marginTop: 6 }}>সঠিকতার হার</div>
          </div>
          <div style={{ flex: 1, fontSize: 32, lineHeight: 1.9 }}>
            {[["#1fe07a", "সঠিক", pct(resultData.correct)], ["#ff5a5a", "ভুল", pct(resultData.wrong)], ["#9aa3b8", "এড়িয়ে", pct(resultData.skipped)]].map(([c, l, v]) => (
              <div key={l as string} style={{ display: "flex", alignItems: "center" }}>
                <span style={{ width: 22, height: 22, borderRadius: 11, background: c as string, marginRight: 14 }} />
                <span style={{ flex: 1 }}>{l}</span><b>{toBn(v as number)}%</b>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ ...panel, position: "absolute", right: 40, top: 540, width: 540, height: 280, padding: "20px 32px", ...useIn(25) }}>
        <div style={{ fontSize: 38, fontWeight: 700, color: GOLD, marginBottom: 8 }}>💡 কী শিখলেন?</div>
        {resultData.learned.map((t, i) => (
          <div key={i} style={{ display: "flex", gap: 14, fontSize: 24, lineHeight: 1.35, marginTop: 10, ...useIn(60 + i * 12) }}>
            <span style={{ color: "#33e06a" }}>✔</span><span>{t}</span>
          </div>
        ))}
      </div>

      {/* Buttons */}
      <div style={{ position: "absolute", left: 140, right: 140, top: 852, display: "flex", gap: 40 }}>
        <Btn bg="#0b1f4d" color="#fff" delay={80}>⟳ পুনরায় পরীক্ষা দিন</Btn>
        <Btn bg="linear-gradient(#ffd54a,#f2a900)" color="#2a1a00" delay={86}>▶ আরও মক টেস্ট দেখুন</Btn>
        <Btn bg="linear-gradient(#e41818,#a80000)" color="#fff" delay={92}>▶ Subscribe • DeshExam</Btn>
      </div>

      {/* Footer */}
      <div style={{
        position: "absolute", left: 0, right: 0, bottom: 0, height: 100, background: "#050f2a", borderTop: `3px solid ${GOLD}`,
        display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 50px", fontSize: 34
      }}>
        <b style={{ color: GOLD }}>📖 DeshExam</b>
        <span>“চেষ্টা চালিয়ে যান, সাফল্য একদিন আসবেই!”</span>
        <span>🌐 deshexam.app</span>
      </div>
      </div>
    </AbsoluteFill>
  );
};
