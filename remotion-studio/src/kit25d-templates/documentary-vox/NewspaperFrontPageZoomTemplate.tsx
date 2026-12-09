import React from "react";
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from "remotion";
import {useBanglaFont} from "../../kit25d";
import NewsCore from "./newspaperCore";

/**
 * NewspaperFrontPageZoomTemplate: ঐতিহাসিক সংবাদপত্র প্রথম পাতা ও কলাম জুম
 * দৈর্ঘ্য: 360 frames (১২ সেকেন্ড @ 30fps)
 *
 *   0–45f    পাতা scale(0.6) rotate(-8deg) → scale(1) rotate(-1deg), ডেস্কে পড়ে   (card_flip.wav)
 *   60–240f  cameraAt(): টার্গেট কলামে 1.65x জুম + হলুদ হাইলাইটার সুইপ            (chalk_write.wav)
 *   250–360f নিচে আধুনিক বাংলা সারাংশ-পিল + সোর্স
 *
 * ফাইল বসান: remotion-studio/src/kit25d-templates/documentary-vox/
 *   (এই .tsx আর newspaperCore.ts একই ফোল্ডারে থাকবে)
 * নোট: kit25d-এর <Stage>, cameraAt(), HighlighterSweep আমি দেখতে পাইনি, তাই একই নামের লোকাল সংস্করণ
 *   newspaperCore.ts-এ আছে (cameraAt, highlighterFill)। চাইলে kit-এর কম্পোনেন্ট দিয়ে বদলে নিন।
 * Install:  npm i @remotion/google-fonts
 */

export const NEWSPAPER_FRONT_PAGE_ZOOM_DURATION = 360;

// public/ ফোল্ডারের ভেতরের পথ, দরকারমতো বদলান
const SFX_CARD_FLIP = "sfx/card_flip.wav";
const SFX_CHALK_WRITE = "sfx/chalk_write.wav";

export type NewspaperColumn = {headingBn: string; bodyBn: string; isTarget?: boolean};

export type NewspaperFrontPageZoomProps = {
  mastheadBn: string;      // 'দৈনিক যুগান্তর • আর্কাইভ সংস্করণ'
  issueDateBn: string;
  priceTagBn: string;
  mainHeadlineBn: string;
  subHeadlineBn: string;
  columns: NewspaperColumn[]; // ৩ কলাম; যেটায় isTarget, সেটায় জুম ও হাইলাইটার
  enableSfx?: boolean;
  // নিচের দুটো স্পেকে ছিল না, তাই ঐচ্ছিক: না দিলে টার্গেট কলামের শিরোনাম ও masthead+তারিখ বসে
  summaryBn?: string;
  sourceBn?: string;
};

export const defaultProps: NewspaperFrontPageZoomProps = {
  ...NewsCore.defaultProps,
};

export const NewspaperFrontPageZoomTemplate: React.FC<Partial<NewspaperFrontPageZoomProps>> = (incoming) => {
  const props = {...defaultProps, ...incoming} as NewspaperFrontPageZoomProps;
  const frame = useCurrentFrame();
  const banglaFont = useBanglaFont();
  const html = NewsCore.render(frame, props, {
    serif: `${banglaFont}, Noto Serif Bengali, serif`,
    sans: `${banglaFont}, Noto Sans Bengali, sans-serif`,
  });
  const sfx = props.enableSfx ?? true;
  return (
    <AbsoluteFill style={{backgroundColor: "#2a180d"}}>
      <div style={{width: "100%", height: "100%"}} dangerouslySetInnerHTML={{__html: html}} />
      {sfx && (
        <>
          <Sequence from={NewsCore.SFX.flip} durationInFrames={45}>
            <Audio src={staticFile(SFX_CARD_FLIP)} volume={0.8} />
          </Sequence>
          <Sequence from={NewsCore.SFX.chalk} durationInFrames={120}>
            <Audio src={staticFile(SFX_CHALK_WRITE)} volume={0.6} />
          </Sequence>
        </>
      )}
    </AbsoluteFill>
  );
};

/*
// Root.tsx
<Composition
  id="NewspaperFrontPageZoom"
  component={NewspaperFrontPageZoomTemplate}
  width={1920}
  height={1080}
  fps={30}
  durationInFrames={NEWSPAPER_FRONT_PAGE_ZOOM_DURATION}
  defaultProps={defaultProps}
/>
*/
