import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";
import {useBanglaFont} from "../../kit25d";
import PillCore from "./archivalCreditPillCore";

/**
 * ArchivalCreditPillOverlay: আর্কাইভ সূত্র ও লোকেশন পিল ওভারলে
 * 1920 × 1080, transparent, 120 frames (৪ সেকেন্ড @ 30fps)
 *
 *   0–15f    কোণের দিক থেকে স্মুথ স্লাইড-ইন
 *   15–105f  হোল্ড (সবুজ/সায়ান পালস ডট চলতে থাকে)
 *   105–120f ফেড-আউট
 *
 * kind → আইকন: archive = ক্যামেরা, location = পিন, simulation = ল্যাব ফ্লাস্ক, source = বই
 * ফাইল বসান: remotion-studio/src/kit25d-templates/shorts-and-overlays/
 *   (এই .tsx আর archivalCreditPillCore.ts একই ফোল্ডারে থাকবে)
 * ট্রান্সপারেন্ট রেন্ডার: npx remotion render ArchivalCreditPill out.mov --codec=prores --prores-profile=4444
 *   অথবা --codec=vp8/vp9 --image-format=png ... (আলফা চ্যানেল সহ)
 * Install:  npm i @remotion/google-fonts
 */


export const ARCHIVAL_CREDIT_PILL_DURATION = 120;

export type ArchivalCreditPillProps = {
  corner: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  kind: "archive" | "location" | "simulation" | "source";
  primaryTextBn: string;
  secondaryTextBn?: string;
};

export const defaultProps: ArchivalCreditPillProps = {
  ...(PillCore.defaultProps as ArchivalCreditPillProps),
};

export const ArchivalCreditPillOverlay: React.FC<Partial<ArchivalCreditPillProps>> = (incoming) => {
  const props = {...defaultProps, ...incoming} as ArchivalCreditPillProps;
  const frame = useCurrentFrame();
  const fontFamily = useBanglaFont();
  const html = PillCore.render(frame, props, {font: `${fontFamily}, Noto Sans Bengali, sans-serif`});
  return (
    <AbsoluteFill style={{backgroundColor: "transparent"}}>
      <div style={{width: "100%", height: "100%"}} dangerouslySetInnerHTML={{__html: html}} />
    </AbsoluteFill>
  );
};

/*
// Root.tsx
<Composition
  id="ArchivalCreditPill"
  component={ArchivalCreditPillOverlay}
  width={1920}
  height={1080}
  fps={30}
  durationInFrames={ARCHIVAL_CREDIT_PILL_DURATION}
  defaultProps={defaultProps}
/>
*/
