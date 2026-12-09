export type CaptionPart = {
  text: string;
  highlight?: boolean;
  color?: string;
};

export type CaptionChunk = {
  startSec: number;
  endSec: number;
  parts: CaptionPart[];
};
