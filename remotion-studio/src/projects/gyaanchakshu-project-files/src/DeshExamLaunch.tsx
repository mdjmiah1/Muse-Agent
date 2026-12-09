import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";

// NOTE (v2 build 2026-11-20): the launch file originally loaded Hind Siliguri
// via @remotion/google-fonts, but fonts.gstatic.com is blocked by the egress
// proxy in headless Chrome (ERR_SSL_PROTOCOL_ERROR) so the render timed out
// on delayRender font handles (same wall as the quiz template — see v1
// build-log rule 1). Fallback to system-installed Noto Sans Bengali, exactly
// as src/DeshExamQuiz.tsx does. Layout, sizes and branding unchanged.
const fontFamily = "'Noto Sans Bengali', sans-serif";
const GOLD = "#FFC62A";

// Gyaanchakshu SHORT LAUNCH (2026-11-30): 90 frames (~3s at 30fps), down
// from the old 240f / 8s launch. Same navy/gold style and brand logo, but
// concise: title + subtitle + question count + domain only. The old side
// photo panels (student.jpg / books.jpg / bldg.jpg) and emb.png / logo.png
// are dropped — those files are not in public/assets anyway.
// Coordinator: wire this as 90 frames in Composition.tsx (INTRO_FRAMES = 90).
// Launch voice line (must fit 3s):
// "জ্ঞানচক্ষু মক টেস্ট, ক্লাস টেন বাংলা, পঞ্চাশটি প্রশ্ন — শুরু করো!"
export const LAUNCH_FRAMES = 90;

const useIn = (delay: number, dx = 0, dy = 40) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [delay, delay + 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  return { opacity: p, transform: `translate(${(1 - p) * dx}px, ${(1 - p) * dy}px)` } as React.CSSProperties;
};

const Box: React.FC<{ s: React.CSSProperties; d?: number; dx?: number; dy?: number; children?: React.ReactNode }> = ({ s, d = 0, dx = 0, dy = 40, children }) => (
  <div style={{ position: "absolute", ...s, ...useIn(d, dx, dy) }}>{children}</div>
);

const pill: React.CSSProperties = {
  background: "linear-gradient(#ffe27a,#f2a900)", color: "#1a1200", textAlign: "center", fontWeight: 700, whiteSpace: "nowrap",
};
const center: React.CSSProperties = { left: 520, width: 880, textAlign: "center", fontWeight: 700, whiteSpace: "nowrap" };

export const DeshExamLaunch: React.FC = () => {
  const f = useCurrentFrame();
  const pulse = f > 60 ? 1 + 0.025 * Math.sin((f - 60) / 5) : 1;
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

      {/* Center — concise title block */}
      <Box s={{ top: 210, left: 810, width: 300, height: 200, display: "flex", alignItems: "center", justifyContent: "center" }} d={6} dy={40}>
        <svg width="260" height="180" viewBox="0 0 120 100">
          <path d="M60 22 C46 10 24 10 10 18 V82 C24 74 46 74 60 86 C74 74 96 74 110 82 V18 C96 10 74 10 60 22 Z" fill={GOLD} stroke="#fff3c2" strokeWidth="3" />
          <path d="M60 22 V86" stroke="#0a1f4d" strokeWidth="3" />
          <path d="M20 32 C32 26 46 26 54 30 M20 46 C32 40 46 40 54 44 M20 60 C32 54 46 54 54 58" fill="none" stroke="#0a1f4d" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M100 32 C88 26 74 26 66 30 M100 46 C88 40 74 40 66 44" fill="none" stroke="#0a1f4d" strokeWidth="2.5" strokeLinecap="round" />
          <g transform="rotate(38 88 30)">
            <path d="M88 6 C100 14 102 30 88 44 C76 32 76 16 88 6 Z" fill="#ffffff" stroke="#0a1f4d" strokeWidth="2.5" />
            <path d="M88 44 L82 58" stroke="#0a1f4d" strokeWidth="3" strokeLinecap="round" />
          </g>
        </svg>
      </Box>
      <Box s={{ ...center, top: 420, height: 130, fontSize: 96, lineHeight: "130px" }} d={14}>জ্ঞানচক্ষু মক টেস্ট</Box>
      <Box s={{ ...center, top: 550, height: 70, fontSize: 52, lineHeight: "70px", fontWeight: 600 }} d={22}>দশম শ্রেণি বাংলা</Box>
      <Box s={{ ...pill, top: 640, left: 710, width: 500, height: 90, borderRadius: 45, fontSize: 56, lineHeight: "90px" }} d={30}>৫০টি প্রশ্ন • ৫০ মিনিট</Box>
      <Box s={{ top: 770, left: 600, width: 720, height: 110 }} d={38}>
        <div style={{ ...pill, width: 720, height: 110, borderRadius: 55, fontSize: 58, lineHeight: "110px", boxShadow: "0 0 40px rgba(255,198,42,.6)", transform: `scale(${pulse})` }}>▶ টেস্ট শুরু করো »</div>
      </Box>

      {/* Footer */}
      <Box s={{ top: 980, left: 0, width: 1920, height: 100, background: "#050f2a", borderTop: `3px solid ${GOLD}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 60px", boxSizing: "border-box", fontSize: 34 }} d={4}>
        <span style={{ width: 420 }} /><span>🏆 সফলতার জন্য আজই শুরু হোক আপনার প্রস্তুতি...</span><span>🌐 deshexam.app</span>
      </Box>
    </AbsoluteFill>
  );
};
