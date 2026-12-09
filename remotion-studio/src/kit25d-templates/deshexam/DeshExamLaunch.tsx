import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";

// NOTE (v2 build 2026-11-20): the launch file originally loaded Hind Siliguri
// via @remotion/google-fonts, but fonts.gstatic.com is blocked by the egress
// proxy in headless Chrome (ERR_SSL_PROTOCOL_ERROR) so the render timed out
// on delayRender font handles (same wall as the quiz template — see v1
// build-log rule 1). Fallback to system-installed Noto Sans Bengali, exactly
// as src/DeshExamQuiz.tsx does. Layout, sizes and branding unchanged.
const fontFamily = "'Noto Sans Bengali', sans-serif";
const GOLD = "#FFC62A";

// ---- Data (edit here) ----
const info = [
  ["❓", "মোট প্রশ্ন", "৫১টি"], ["⏱️", "সময়", "৪৫ মিনিট"],
  ["⛔", "নেগেটিভ মার্কিং", "-০.২৫"], ["📶", "মোট স্তর", "সহজ - মাঝারি"],
];
const features = [["🎯", "সঠিক প্রস্তুতি"], ["📊", "শক্তি মূল্যায়ন"], ["💡", "উন্নতির পরিকল্পনা"]];

const maskL: React.CSSProperties = { WebkitMaskImage: "linear-gradient(to right,#000 80%,transparent),linear-gradient(to bottom,#000 85%,transparent)", WebkitMaskComposite: "source-in" };
const maskR: React.CSSProperties = { WebkitMaskImage: "linear-gradient(to left,#000 75%,transparent),linear-gradient(to bottom,#000 85%,transparent)", WebkitMaskComposite: "source-in" };
const useIn = (delay: number, dx = 0, dy = 40) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [delay, delay + 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  return { opacity: p, transform: `translate(${(1 - p) * dx}px, ${(1 - p) * dy}px)` } as React.CSSProperties;
};

const Box: React.FC<{ s: React.CSSProperties; d?: number; dx?: number; dy?: number; children?: React.ReactNode }> = ({ s, d = 0, dx = 0, dy = 40, children }) => (
  <div style={{ position: "absolute", ...s, ...useIn(d, dx, dy) }}>{children}</div>
);

const pill: React.CSSProperties = {
  background: "linear-gradient(#ffe27a,#f2a900)", color: "#1a1200", textAlign: "center", fontWeight: 700, whiteSpace: "nowrap",
};
const panel: React.CSSProperties = {
  background: "rgba(13,35,85,0.75)", border: "2px solid rgba(80,130,255,0.4)", borderRadius: 26,
};
const ph: React.CSSProperties = {
  display: "grid", placeItems: "center", borderRadius: 20,
  background: "linear-gradient(135deg,rgba(40,90,190,.55),rgba(10,30,80,.2))",
};
const center: React.CSSProperties = { left: 520, width: 880, textAlign: "center", fontWeight: 700, whiteSpace: "nowrap" };
const maskBooks: React.CSSProperties = { WebkitMaskImage: "linear-gradient(to right,#000 72%,transparent),linear-gradient(to top,#000 75%,transparent)", WebkitMaskComposite: "source-in" };
const Row: React.FC<{ i: string; l: string; v?: string; last?: boolean }> = ({ i, l, v, last }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 10, height: 80, fontSize: 30, whiteSpace: "nowrap", borderBottom: last ? "none" : "1px solid rgba(255,255,255,.14)" }}>
    <span style={{ width: 46, fontSize: 34, flexShrink: 0, textAlign: "center" }}>{i}</span>
    <span>{l}</span>
    {v && <span style={{ marginLeft: "auto", fontWeight: 700, color: GOLD, fontSize: v.length > 8 ? 26 : 30, whiteSpace: "nowrap" }}>{v}</span>}
  </div>
);

export const DeshExamLaunch: React.FC = () => {
  const f = useCurrentFrame();
  const pulse = f > 100 ? 1 + 0.025 * Math.sin((f - 100) / 5) : 1;
  return (
    <AbsoluteFill style={{ fontFamily, color: "#fff", background: "radial-gradient(circle at 50% 40%,#16449c 0%,#0a2257 50%,#071535 100%)" }}>
      {/* Header */}
      <Box s={{ top: 0, left: 0, width: 1920, height: 130, background: "rgba(5,15,42,.92)", borderBottom: `3px solid ${GOLD}`, display: "flex", alignItems: "center", padding: "0 60px", boxSizing: "border-box" }} dy={-80}>
        {/* v5 (2026-11-20): user's real brand logo replaces the generic "DE" monogram in the header slot (100x100). */}
        <Img src={staticFile("deshexam/brand-logo.png")} style={{ width: 100, height: 100, objectFit: "contain", flexShrink: 0 }} />
        <div style={{ marginLeft: 24 }}>
          <div style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.1 }}>Desh<span style={{ color: GOLD }}>Exam</span></div>
          <div style={{ fontSize: 20, letterSpacing: 3 }}>LEARN • PRACTICE • SUCCEED</div>
        </div>
        <div style={{ width: 3, height: 80, background: GOLD, margin: "0 50px" }} />
        <div style={{ fontSize: 44, fontWeight: 600, flex: 1 }}>সঠিক প্রস্তুতি, সফলতার পথে</div>
        <div style={{ display: "flex", alignItems: "center", fontSize: 28, fontWeight: 700, lineHeight: 1.25 }}>
          <span style={{ background: "#e41818", borderRadius: 14, padding: "8px 18px", marginRight: 16, fontSize: 34 }}>▶</span>
          <div>Subscribe<br />DeshExam</div>
        </div>
      </Box>

      <Sequence from={82} durationInFrames={35}>
        <Audio src={staticFile("sfx/pop_soft.wav")} volume={0.28} />
      </Sequence>
      {/* Left */}
      <Box s={{ top: 132, left: 0 }} d={8} dx={-120} dy={0}><Img src={staticFile("deshexam/student.jpg")} style={{ width: 551, display: "block", ...maskL }} /></Box>
      <Box s={{ ...panel, top: 570, left: 30, width: 440, height: 270, padding: "15px 30px", boxSizing: "border-box" }} d={14} dx={-120} dy={0}>
        {features.map(([i, l], k) => <Row key={l} i={i} l={l} last={k === features.length - 1} />)}
      </Box>
      <Box s={{ top: 872, left: 0, zIndex: 3 }} d={20} dx={-120} dy={0}><Img src={staticFile("deshexam/books.jpg")} style={{ width: 333, display: "block", ...maskBooks }} /></Box>

      {/* Right */}
      <Box s={{ top: 132, left: 1338 }} d={8} dx={120} dy={0}><Img src={staticFile("deshexam/bldg.jpg")} style={{ width: 582, display: "block", ...maskR }} /></Box>
      <Box s={{ ...pill, top: 535, left: 1445, zIndex: 2, width: 380, height: 70, borderRadius: 35, fontSize: 38, lineHeight: "70px" }} d={14} dx={120} dy={0}>📋 পরীক্ষার তথ্য</Box>
      <Box s={{ ...panel, top: 585, left: 1390, width: 495, height: 340, padding: "10px 26px", boxSizing: "border-box" }} d={20} dx={120} dy={0}>
        {info.map(([i, l, v], k) => <Row key={l} i={i} l={l} v={v} last={k === info.length - 1} />)}
      </Box>

      {/* Center */}
      <Box s={{ top: 166, left: 792 }} d={15} dx={0} dy={40}><Img src={staticFile("deshexam/emb.png")} style={{ width: 339, display: "block" }} /></Box>
      <Box s={{ top: 293, left: 597 }} d={25} dx={0} dy={40}><Img src={staticFile("deshexam/logo.png")} style={{ width: 735, display: "block" }} /></Box>
      <Box s={{ ...pill, top: 425, left: 680, width: 560, height: 90, borderRadius: 45, fontSize: 64, lineHeight: "90px", fontStyle: "italic" }} d={40}>Mock Test</Box>
      <Box s={{ ...center, top: 535, height: 120, fontSize: 88, lineHeight: "120px" }} d={50}>স্টার ট্যালেন্ট পরীক্ষা</Box>
      <Box s={{ ...pill, top: 665, left: 760, width: 400, height: 80, borderRadius: 14, fontSize: 54, lineHeight: "80px" }} d={60}>দ্বিতীয় শ্রেণী</Box>
      <Box s={{ ...center, top: 765, height: 50, fontSize: 32, lineHeight: "50px", fontWeight: 400 }} d={72} dy={0}>
        <span style={{ color: GOLD }}>—</span>&nbsp; নিজেকে যাচাই করুন, এগিয়ে যান আরও দূরে... &nbsp;<span style={{ color: GOLD }}>—</span>
      </Box>
      <Box s={{ top: 835, left: 600, width: 720, height: 110 }} d={82}>
        <div style={{ ...pill, width: 720, height: 110, borderRadius: 55, fontSize: 58, lineHeight: "110px", boxShadow: "0 0 40px rgba(255,198,42,.6)", transform: `scale(${pulse})` }}>▶ টেস্ট শুরু করো »</div>
      </Box>

      {/* Footer */}
      <Box s={{ top: 980, left: 0, width: 1920, height: 100, background: "#050f2a", borderTop: `3px solid ${GOLD}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 60px", boxSizing: "border-box", fontSize: 34 }} d={6}>
        <span style={{ width: 420 }} /><span>🏆 সফলতার জন্য আজই শুরু হোক আপনার প্রস্তুতি...</span><span>🌐 deshexam.app</span>
      </Box>
    </AbsoluteFill>
  );
};
