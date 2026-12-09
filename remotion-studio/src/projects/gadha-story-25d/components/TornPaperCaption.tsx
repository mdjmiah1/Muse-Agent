import React from "react";
import { TornPaperCaption as SharedTornPaperCaption } from "../../../captions";
import { FULL_CAPTIONS } from "../captions";

export const TornPaperCaption: React.FC = () => (
  <SharedTornPaperCaption captions={FULL_CAPTIONS} />
);
