import React from "react";
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";

const NAVY = "#0a1f4d";
const NAVY_DEEP = "#06122e";
const GOLD = "#f6c026";

const shell: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  background: `radial-gradient(circle at 50% 0%, #12306f, ${NAVY_DEEP} 70%)`,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  fontFamily: "'Hind Siliguri', 'Noto Sans Bengali', sans-serif",
  color: "#fff",
  textAlign: "center",
};

export const SceneHook: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame, fps, config: {damping: 16}});
  const s2 = spring({frame: frame - 12, fps, config: {damping: 16}});
  return (
    <AbsoluteFill style={{background: NAVY_DEEP}}>
      <div style={shell}>
        <div
          style={{
            fontFamily: "'Liberation Sans', 'DejaVu Sans', sans-serif",
            fontWeight: 800,
            fontStyle: "italic",
            fontSize: 54,
            color: GOLD,
            opacity: s,
            transform: `translateY(${(1 - s) * 30}px)`,
          }}
        >
          DeshExam
        </div>
        <div
          style={{
            fontWeight: 700,
            fontSize: 84,
            lineHeight: 1.4,
            marginTop: 28,
            opacity: s2,
            transform: `translateY(${(1 - s2) * 30}px)`,
          }}
        >
          ত্বক কোথায় পাতলা,
          <br />
          কোথায় পুরু?
        </div>
        <div
          style={{
            marginTop: 30,
            background: GOLD,
            color: "#0b1b3b",
            fontWeight: 700,
            fontSize: 38,
            padding: "12px 36px",
            borderRadius: 40,
            opacity: s2,
          }}
        >
          ৩টা প্রশ্নের স্যাম্পল • Class 5 পরিবেশ বিজ্ঞান
        </div>
        <div style={{marginTop: 26, fontSize: 32, color: "#cbd5e1"}}>
          তুমি কটা পারবে?
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const SceneOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame, fps, config: {damping: 16}});
  const s2 = spring({frame: frame - 12, fps, config: {damping: 16}});
  return (
    <AbsoluteFill style={{background: NAVY_DEEP}}>
      <div style={shell}>
        <div
          style={{
            fontWeight: 700,
            fontSize: 80,
            lineHeight: 1.4,
            opacity: s,
            transform: `translateY(${(1 - s) * 30}px)`,
          }}
        >
          তিনটার মধ্যে
          <br />
          কটা ঠিক হলো?
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 40,
            color: GOLD,
            fontWeight: 700,
            opacity: s2,
          }}
        >
          কমেন্টে জানাও!
        </div>
        <div style={{marginTop: 22, fontSize: 32, color: "#cbd5e1", opacity: s2}}>
          পুরো দশটা প্রশ্ন দেখতে সাবস্ক্রাইব করো
        </div>
        <div
          style={{
            marginTop: 30,
            fontFamily: "'Liberation Sans', 'DejaVu Sans', sans-serif",
            fontWeight: 700,
            fontSize: 34,
            color: "#fff",
            opacity: interpolate(s2, [0, 1], [0, 1]),
          }}
        >
          Desh<span style={{color: GOLD}}>Exam</span> • LEARN • PRACTICE • SUCCEED
        </div>
      </div>
    </AbsoluteFill>
  );
};
