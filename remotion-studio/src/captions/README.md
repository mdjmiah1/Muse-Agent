# Reusable Caption Library (`src/captions/`)

Shared, multi-style caption components for all MUSE Remotion videos.

## Available Styles
1. **`TornPaperCaption`** — Jagged torn-paper parchment strip with spring pop-in, alternating organic tilt, and red/custom highlight words (Story & Emotional Shorts).
2. **`KaraokePopCaption`** — Word-by-word active yellow pill pop-in with bold cinematic text shadow (Viral Shorts & Reels).
3. **`VoxYellowBarCaption`** — Dark editorial plate with signature vertical Vox yellow accent bar and animated yellow highlighter sweep on `highlight: true` phrases (Documentary & Explainer).

## Preview in Studio
Open **`Library → StarterTemplates → Shorts-And-Overlays → CaptionStylesDemo`** (`http://localhost:3000/CaptionStylesDemo`).

## Usage
```tsx
import { KaraokePopCaption, VoxYellowBarCaption, TornPaperCaption, type CaptionChunk } from "../../captions";

const MY_CAPTIONS: CaptionChunk[] = [
  { startSec: 0, endSec: 2.4, parts: [{ text: "সবাই বলে গাধাটা " }, { text: "চালাক ছিল", highlight: true }] },
];

<KaraokePopCaption captions={MY_CAPTIONS} />
<VoxYellowBarCaption captions={MY_CAPTIONS} />
<TornPaperCaption captions={MY_CAPTIONS} />
```
