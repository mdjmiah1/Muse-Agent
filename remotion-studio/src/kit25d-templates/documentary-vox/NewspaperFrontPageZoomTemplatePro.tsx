import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { useBanglaFont } from "../../kit25d";
import NewsCore from "./newspaperCore";

/**
 * NewspaperFrontPageZoomTemplatePro: ঐতিহাসিক সংবাদপত্র প্রথম পাতা ও কলাম জুম
 * দৈর্ঘ্য: 360 frames (১২ সেকেন্ড @ 30fps)
 */
export const NEWSPAPER_FRONT_PAGE_ZOOM_PRO_DURATION = 360;

const SFX_CARD_FLIP = "sfx/card_flip.wav";
const SFX_CHALK_WRITE = "sfx/chalk_write.wav";

export type NewspaperColumnPro = { headingBn: string; bodyBn: string; isTarget?: boolean };

export type NewspaperFrontPageZoomProProps = {
  mastheadBn: string;
  issueDateBn: string;
  priceTagBn: string;
  mainHeadlineBn: string;
  subHeadlineBn: string;
  columns: NewspaperColumnPro[];
  enableSfx?: boolean;
  summaryBn?: string;
  sourceBn?: string;
};

export const newspaperFrontPageZoomProDefaultProps: NewspaperFrontPageZoomProProps = {
  ...(NewsCore.defaultProps as NewspaperFrontPageZoomProProps),
};

export const NewspaperFrontPageZoomTemplatePro: React.FC<
  Partial<NewspaperFrontPageZoomProProps>
> = (incoming) => {
  const props = {
    ...newspaperFrontPageZoomProDefaultProps,
    ...incoming,
  } as NewspaperFrontPageZoomProProps;
  const frame = useCurrentFrame();
  const banglaFont = useBanglaFont();
  const html = NewsCore.render(frame, props, {
    serif: `${banglaFont}, Noto Serif Bengali, serif`,
    sans: `${banglaFont}, Noto Sans Bengali, sans-serif`,
  });
  const sfx = props.enableSfx ?? true;
  return (
    <AbsoluteFill style={{ backgroundColor: "#2a180d" }}>
      <div style={{ width: "100%", height: "100%" }} dangerouslySetInnerHTML={{ __html: html }} />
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