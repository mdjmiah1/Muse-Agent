import React from "react";
import {AbsoluteFill, Sequence, useCurrentFrame, type CalculateMetadataFunction} from "remotion";
import {useBanglaFont} from "../../kit25d";
import PotCore from "./powersOfTenCore";

/**
 * PowersOfTenTunnelZoomTemplate (ম্যাক্রো থেকে মাইক্রো টানেল জুম, Kurzgesagt / Cosmic Eye স্টাইল)
 * ১০⁰ → ১০⁻³ → ১০⁻⁶ → ১০⁻⁹ মিটার: স্কেল-রিং ভেদ করে ক্যামেরা একটানা গভীরে ঢোকে।
 *
 * subject = "leaf" (পাতা→কোষ→ক্লোরোপ্লাস্ট→ক্লোরোফিল) | "body" (হাত→ত্বকের কোষ→নিউক্লিয়াস→ডিএনএ)
 *         | "drop" (পানির ফোঁটা→অণুজীব→ব্যাকটেরিয়া→পানির অণু) | "all"
 * Install:  npm i @remotion/google-fonts
 */


export type SubjectKey = "leaf" | "body" | "drop";
export type SubjectData = {
  title: string;
  exps: [number, number, number, number]; // স্কেল সূচক, যেমন [0, -3, -6, -9]
  levels: [{name: string; caption: string}, {name: string; caption: string}, {name: string; caption: string}, {name: string; caption: string}];
};
export type PowersOfTenProps = {
  subject: SubjectKey | "all";
  holdStart: number;   // শুরুতে কত ফ্রেম স্থির থাকবে
  zoomFrames: number;  // পুরো জুমের দৈর্ঘ্য
  holdEnd: number;     // শেষে কত ফ্রেম থামবে
  accentColor: string; // স্কেল-রিং ও HUD-এর রং
  data: Record<SubjectKey, SubjectData>;
};

export const defaultProps: PowersOfTenProps = {
  subject: "all",
  holdStart: 24,
  zoomFrames: 270,
  holdEnd: 36,
  accentColor: "#7be8ff",
  data: PotCore.defaultData as unknown as Record<SubjectKey, SubjectData>,
};

const cfgOf = (p: PowersOfTenProps, fontFamily = "TiroBangla") => ({
  ...PotCore.defaultCfg,
  holdStart: p.holdStart,
  zoomFrames: p.zoomFrames,
  holdEnd: p.holdEnd,
  accent: p.accentColor,
  font: `${fontFamily}, Noto Sans Bengali, sans-serif`,
});

const Stage: React.FC<{subject: SubjectKey; props: PowersOfTenProps}> = ({subject, props}) => {
  const frame = useCurrentFrame();
  const fontFamily = useBanglaFont();
  const svg = PotCore.render(subject, frame, cfgOf(props, fontFamily), props.data);
  return (
    <AbsoluteFill>
      <div style={{width: "100%", height: "100%"}} dangerouslySetInnerHTML={{__html: svg}} />
    </AbsoluteFill>
  );
};

export const PowersOfTenTunnelZoomTemplate: React.FC<Partial<PowersOfTenProps>> = (incoming) => {
  const props = {...defaultProps, ...incoming};
  const list: SubjectKey[] = props.subject === "all" ? ["leaf", "body", "drop"] : [props.subject];
  const per = PotCore.total(cfgOf(props));
  return (
    <AbsoluteFill style={{backgroundColor: "#04080b"}}>
      {list.map((s, i) => (
        <Sequence key={s} from={i * per} durationInFrames={per}>
          <Stage subject={s} props={props} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const calculatePowersOfTenMetadata: CalculateMetadataFunction<
  Partial<PowersOfTenProps>
> = ({props}) => {
  const merged = {...defaultProps, ...props};
  return {
    durationInFrames: (merged.subject === "all" ? 3 : 1) * PotCore.total(cfgOf(merged)),
  };
};

/*
// Root.tsx
<Composition
  id="PowersOfTen"
  component={PowersOfTenTunnelZoomTemplate}
  width={1920}
  height={1080}
  fps={30}
  durationInFrames={1}
  defaultProps={defaultProps}
  calculateMetadata={calculatePowersOfTenMetadata}
/>
*/
