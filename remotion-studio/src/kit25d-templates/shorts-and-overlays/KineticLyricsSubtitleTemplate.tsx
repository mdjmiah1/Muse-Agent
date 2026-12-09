import React from "react";
import {AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, type CalculateMetadataFunction} from "remotion";
import {useBanglaFont} from "../../kit25d";
import KinCore from "./kineticCore";

/**
 * KineticLyricsSubtitleTemplate: শব্দে শব্দে নাচা বাংলা সাবটাইটেল / লিরিক্স
 *
 * variant (৩৭টা স্টাইল) =
 *   "pop" | "karaoke" | "slide" | "wave" | "impact" | "highlight"
 *   | "typewriter" | "drop" | "glitch" | "neon" | "blurFocus" | "flip3d"
 *   | "spotlight" | "stack" | "underlineDraw" | "elastic" | "bubble" | "strokePop"
 *   | "letterPop" | "scatterAssemble" | "inkBleed" | "zoomThrough" | "shakeBass" | "magnetic"
 *   | "cardDeal" | "splitSlice" | "gradientFlow" | "fire" | "chrome3d" | "paperCut" | "retroVHS"
 *   | "comicBurst" | "stamp" | "emojiSticker" | "wipeReveal" | "newsTicker" | "ribbon"
 *   | "all" (সবগুলো পরপর)
 * lines   = [{text: "আজকের দিনটা *নতুন* করে শুরু করি"}, ...]
 *   - *শব্দ* লিখলে সেই শব্দ জোর পায় (emphColor)
 *   - start/end (ফ্রেম) না দিলে লাইনগুলো নিজে থেকে পরপর সাজে
 *   - শব্দের টাইমিং অক্ষরসংখ্যা অনুপাতে ভাগ হয়
 * bg = "transparent" দিলে ভিডিওর ওপর ওভারলে হিসেবে বসানো যায়।
 * ৯:১৬ রিলসে বসালে fontSize বাড়িয়ে ৮-১০ করুন (মান কনটেইনার প্রস্থের %)।
 * Install:  npm i @remotion/google-fonts
 */


export type Variant =
  | "pop" | "karaoke" | "slide" | "wave" | "impact" | "highlight"
  | "typewriter" | "drop" | "glitch" | "neon" | "blurFocus" | "flip3d"
  | "spotlight" | "stack" | "underlineDraw" | "elastic" | "bubble" | "strokePop"
  | "letterPop" | "scatterAssemble" | "inkBleed" | "zoomThrough" | "shakeBass" | "magnetic"
  | "cardDeal" | "splitSlice" | "gradientFlow" | "fire" | "chrome3d" | "paperCut" | "retroVHS"
  | "comicBurst" | "stamp" | "emojiSticker" | "wipeReveal" | "newsTicker" | "ribbon";
export type LineDef = {text: string; start?: number; end?: number};
export type KineticProps = {
  variant: Variant | "all";
  lines: LineDef[];
  fontSize: number;
  yPos: number;          // ০ = উপরে, ১ = নিচে
  accentColor: string;
  emphColor: string;
  textColor: string;
  bg: string;            // CSS background বা "transparent"
  blobs: boolean;
  outline: boolean;
  framesPerWord: number;
  holdFrames: number;
  emojis: Record<string, string>; // emojiSticker: শব্দ → ইমোজি, যেমন {"আগুন": "🔥"}
  tickerLabel: string;            // newsTicker-এর বাঁ পাশের ব্যাজ
};

export const defaultProps: KineticProps = {
  variant: "all",
  lines: KinCore.demo,
  fontSize: 6.2,
  yPos: 0.5,
  accentColor: "#ffd23f",
  emphColor: "#ff4d6d",
  textColor: "#ffffff",
  bg: KinCore.defaultCfg.bg,
  blobs: true,
  outline: true,
  framesPerWord: 11,
  holdFrames: 18,
  emojis: KinCore.defaultCfg.emojis,
  tickerLabel: "সংবাদ",
};

const cfgOf = (p: KineticProps, fps: number, showTag: boolean, fontFamily = "TiroBangla") => ({
  ...KinCore.defaultCfg,
  fps,
  fontSize: p.fontSize,
  yPos: p.yPos,
  accent: p.accentColor,
  emph: p.emphColor,
  text: p.textColor,
  bg: p.bg,
  blobs: p.blobs,
  outline: p.outline,
  fpw: p.framesPerWord,
  hold: p.holdFrames,
  emojis: p.emojis,
  tickerLabel: p.tickerLabel,
  showTag,
  font: `${fontFamily}, Noto Sans Bengali, sans-serif`,
});

const Stage: React.FC<{variant: Variant; props: KineticProps; showTag: boolean}> = ({variant, props, showTag}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const fontFamily = useBanglaFont();
  const html = KinCore.render(variant, frame, cfgOf(props, fps, showTag, fontFamily), props.lines);
  return (
    <AbsoluteFill>
      <div style={{width: "100%", height: "100%"}} dangerouslySetInnerHTML={{__html: html}} />
    </AbsoluteFill>
  );
};

export const KineticLyricsSubtitleTemplate: React.FC<Partial<KineticProps>> = (incoming) => {
  const props = {...defaultProps, ...incoming};
  const {fps} = useVideoConfig();
  const list: Variant[] = props.variant === "all" ? (KinCore.variants as Variant[]) : [props.variant];
  const per = KinCore.total(cfgOf(props, fps, false), props.lines);
  return (
    <AbsoluteFill style={{backgroundColor: props.bg === "transparent" ? "transparent" : "#0a0e1c"}}>
      {list.map((v, i) => (
        <Sequence key={v} from={i * per} durationInFrames={per}>
          <Stage variant={v} props={props} showTag={props.variant === "all"} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const calculateKineticMetadata: CalculateMetadataFunction<Partial<KineticProps>> = ({props}) => {
  const fps = 30;
  const merged = {...defaultProps, ...props};
  const per = KinCore.total(cfgOf(merged, fps, false), merged.lines ?? defaultProps.lines);
  return {durationInFrames: (merged.variant === "all" ? KinCore.variants.length : 1) * per};
};

/*
// Root.tsx: ১৬:৯ ভিডিও
<Composition id="KineticSubtitle" component={KineticLyricsSubtitleTemplate}
  width={1920} height={1080} fps={30} durationInFrames={1}
  defaultProps={defaultProps} calculateMetadata={calculateKineticMetadata} />

// রিলস/শর্টস (৯:১৬), ভিডিওর ওপর ওভারলে
<Composition id="KineticReel" component={KineticLyricsSubtitleTemplate}
  width={1080} height={1920} fps={30} durationInFrames={1}
  defaultProps={{...defaultProps, variant: "pop", bg: "transparent", fontSize: 9.5, yPos: 0.72}}
  calculateMetadata={calculateKineticMetadata} />
*/
