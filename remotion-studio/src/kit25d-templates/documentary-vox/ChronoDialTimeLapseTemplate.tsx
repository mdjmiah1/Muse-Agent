import React from "react";
import {AbsoluteFill, Sequence, useCurrentFrame, type CalculateMetadataFunction} from "remotion";
import {useBanglaFont} from "../../kit25d";
import ChronoCore from "./chronoDialCore";

/**
 * ChronoDialTimeLapseTemplate (যুগের চাকা, NatGeo স্টাইল)
 * ভিন্টেজ ক্রোনোমিটার ডায়াল ঘুরলে ২.৫ডি দৃশ্য ৪টি যুগে রূপান্তরিত হয়।
 *
 * subject = "delta" (ব-দ্বীপ) | "drift" (মহাদেশীয় সঞ্চালন) | "city" (শহরের বিবর্তন) | "all"
 * Install:  npm i @remotion/google-fonts
 */


export type SubjectKey = "delta" | "drift" | "city";
export type EraDef = {name: string; caption: string};
export type SubjectData = {
  title: string;
  mode: "ago" | "year";      // ago: "২৫ কোটি বছর আগে → আজ", year: "১৭৫৭ → ১৯৪৭"
  unit: string;              // যেমন "কোটি বছর আগে"
  todayText: string;         // মান ০ হলে যা দেখাবে
  values: [number, number, number, number]; // চার যুগের মান
  eras: [EraDef, EraDef, EraDef, EraDef];
};

export type ChronoDialProps = {
  subject: SubjectKey | "all";
  holdFrames: number;    // প্রতিটি যুগে কতক্ষণ থামবে
  transFrames: number;   // এক যুগ থেকে আরেক যুগে যেতে কত ফ্রেম
  brassColor: string;    // ডায়ালের পিতলের রং
  data: Record<SubjectKey, SubjectData>;
};

export const defaultProps: ChronoDialProps = {
  subject: "all",
  holdFrames: 50,
  transFrames: 45,
  brassColor: "#c8a24a",
  data: ChronoCore.defaultData as unknown as Record<SubjectKey, SubjectData>,
};

const cfgOf = (p: ChronoDialProps, fontFamily = "TiroBangla") => ({
  ...ChronoCore.defaultCfg,
  hold: p.holdFrames,
  trans: p.transFrames,
  brass: p.brassColor,
  font: `${fontFamily}, Noto Sans Bengali, sans-serif`,
});

const Stage: React.FC<{subject: SubjectKey; props: ChronoDialProps}> = ({subject, props}) => {
  const frame = useCurrentFrame();
  const fontFamily = useBanglaFont();
  const svg = ChronoCore.render(subject, frame, cfgOf(props, fontFamily), props.data);
  return (
    <AbsoluteFill>
      <div style={{width: "100%", height: "100%"}} dangerouslySetInnerHTML={{__html: svg}} />
    </AbsoluteFill>
  );
};

export const ChronoDialTimeLapseTemplate: React.FC<Partial<ChronoDialProps>> = (incoming) => {
  const props = {...defaultProps, ...incoming};
  const list: SubjectKey[] = props.subject === "all" ? ["delta", "drift", "city"] : [props.subject];
  const per = ChronoCore.total(cfgOf(props));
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

export const calculateChronoMetadata: CalculateMetadataFunction<Partial<ChronoDialProps>> = ({
  props,
}) => {
  const merged = {...defaultProps, ...props};
  return {
    durationInFrames: (merged.subject === "all" ? 3 : 1) * ChronoCore.total(cfgOf(merged)),
  };
};

/*
// Root.tsx
<Composition
  id="ChronoDial"
  component={ChronoDialTimeLapseTemplate}
  width={1920}
  height={1080}
  fps={30}
  durationInFrames={1}
  defaultProps={defaultProps}
  calculateMetadata={calculateChronoMetadata}
/>
*/
