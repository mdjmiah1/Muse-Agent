# Remotion Transition Preview

এখানে Remotion/React-এ লেখা frame-based Transition এবং Studio preview আছে:

- `src/transitions/CrossfadeTransition.tsx` — দুইটি full-frame Scene cross-dissolve করে।
- `src/transitions/SlideTransition.tsx` — outgoing Scene বামে যায়, incoming Scene ডান দিক থেকে আসে।
- `src/transitions/` — প্রতিটি Transition implementation-এর নিজস্ব নামের `.tsx` file আছে।
- `src/demos/` — `CutDemo.tsx`, `CrossfadeDemo.tsx`, `FadeThroughDemo.tsx`, `SlideDemo.tsx`, `MorphDemo.tsx`, `CameraMoveDemo.tsx`, `WhiteboardClearDemo.tsx`, `DiagramToDiagramDemo.tsx`; প্রতিটি demo আলাদা preview composition।
- `src/motions/` — Typography, Text Reveal, Logo Reveal, Number Counter, Whiteboard Stroke, Graph Draw, Map Route Draw, Shape Morph, Particle Burst, Diagram Build, Pointer Highlight ও Step Reveal-এর named reusable motion component।
- `src/motion-demos/` — প্রতিটি Motion-এর named Studio demo composition।
- `src/motion-demos/maps/` — schematic route, MapLibre route, watercolor map এবং Kolkata–Darjeeling-এর সব map preview demo।
- `src/motion-demos/emoji/` — প্রতিটি selected animated emoji-র জন্য আলাদা named `.tsx` file ও Studio composition।
- `src/motion-demos/HtmlInCanvasDemo.tsx` — Remotion-এর built-in `<HtmlInCanvas>` দিয়ে HTML card-এ frame-synced CRT scanline effect।
- `src/motion-demos/VintageWaterCycleDemo.tsx` — নিজস্ব বাংলা জলচক্রের শিক্ষামূলক দৃশ্য; HTML-in-canvas-এ grain, warm leak ও vignette-সহ Vintage treatment।
- `src/motions/MapLibreRouteMotion.tsx` ও `src/motion-demos/maps/` — MapLibre GL এবং Turf দিয়ে map route preview, route reveal ও camera follow।
- `src/motion-demos/AnimatedEmojiLibraryDemo.tsx` — ১৫টি selected animated emoji ও ১টি SVG fallback-এর grid preview।
- `src/AllTransitionsDemo.tsx` — শুধু named demo-গুলোকে ৩০ সেকেন্ডের ধারাবাহিক preview-তে সাজায়। Transition implementation এখানে রাখা হয়নি।
- `src/AllMotionsDemo.tsx` — উনিশটি named Motion demo-কে ৩০ সেকেন্ডের preview-তে সাজায়।
- `src/Root.tsx` — প্রতিটি আলাদা demo এবং `AllTransitions30s` composition Remotion Studio-তে নিবন্ধন করে।

AI Agent নির্দেশনা: [src/transitions/README.md](src/transitions/README.md) এবং [src/demos/README.md](src/demos/README.md) আগে পড়ুন।

## Preview

Node.js ও npm লাগবে। এই folder-এ terminal খুলে:

```powershell
npm install
npm run studio
```

Remotion Studio browser-এ খুলবে; `AllTransitions30s` বা `AllMotions30s` বেছে Play চাপুন বা timeline scrub করুন। দুটিই 30 fps-এ ঠিক 900 frame (30 seconds); প্রথমটিতে আটটি Transition, দ্বিতীয়টিতে বারোটি Motion ধারাবাহিকভাবে দেখায়। আলাদা item দেখতে Studio-তে তার নামের `...Demo` composition বেছে নিন। Preview খোলা মানেই Final Render নয়।

## Animated Emoji

`@remotion/animated-emoji` package install করা আছে এবং Remotion-এর বাকি package-এর সঙ্গে একই exact version-এ pin করা। Agent চাইলে Remotion composition-এ এভাবে ব্যবহার করতে পারে:

```tsx
import {AnimatedEmoji} from '@remotion/animated-emoji';

export const EmojiExample: React.FC = () => (
  <div style={{width: 180, height: 180}}>
    <AnimatedEmoji emoji="smile" scale="0.5" />
  </div>
);
```

ব্যবহারের নিয়ম:

1. `emoji`-তে Remotion-এর [সমর্থিত emoji name](https://www.remotion.dev/docs/animated-emoji/animated-emoji) দাও।
2. Package-এর সঙ্গে video asset স্বয়ংক্রিয়ভাবে আসে না। ব্যবহৃত emoji ও resolution-এর `.webm` file upstream [animated-emoji repository](https://github.com/remotion-dev/animated-emoji)-র `public/` থেকে Remotion project-এর `public/` folder-এ কপি করো। `scale="0.5"` হলে `smile-0.5x.webm`-এর মতো নাম লাগবে। অন্য format দরকার হলে `calculateSrc` prop দিয়ে asset path/format নির্ধারণ করা যায়।
3. Copy করা প্রতিটি emoji asset-এর path, source, license ও attribution `../../../licenses.md`-এ নথিবদ্ধ করো। Demo-র জন্য ১৫টি selected `0.5x` video asset `public/`-এ আছে। Light bulb-টি custom SVG, তাই এটি video decoder-এর উপর নির্ভর করে না। অন্য emoji ব্যবহার করলে তার file-ও আলাদাভাবে copy করে register করো।
4. Emoji artwork CC BY 4.0-তে; প্রকাশিত ভিডিওর credits-এ `Google Fonts Animated Emoji, CC BY 4.0` attribution এবং license link রাখো। Package code নিজে MIT licensed.

Component, prop ও available emoji-র তালিকা Remotion-এর [official documentation](https://www.remotion.dev/docs/animated-emoji/) থেকে দেখো।

## HTML-in-canvas

`HtmlInCanvasDemo` Remotion-এর built-in `<HtmlInCanvas>` ব্যবহার করে; আলাদা package install লাগে না। এটি HTML card-কে canvas-এ আঁকে, তারপর frame অনুযায়ী scanline, scan beam ও vignette যোগ করে। Chrome 149+ এবং Canvas Draw Element browser support দরকার; support না থাকলে demo HTML fallback ও compatibility message দেখায়. Remotion API-টি experimental, তাই Chrome update-এর সঙ্গে behavior বদলাতে পারে. [Official HTML-in-canvas guide](https://www.remotion.dev/docs/html-in-canvas).

এই workspace-এ pinned Remotion dependency install করা আছে। `AllTransitions30s`-এ আটটি Transition এবং `AllMotions30s`-এ আঠারোটি Motion demo আছে; দুটিই ৩০ fps-এ ৯০০ frame। Remotion package-গুলো একই exact version `4.0.546`-এ pin করা আছে।

## MapLibre maps

`maplibre-gl` এবং `@turf/turf` exact version-এ install করা। WebGL worker local `public/maps/`-এ, সঙ্গে MapLibre BSD license রাখা হয়েছে; demo style ও vector map tiles `https://demotiles.maplibre.org/` থেকে load হয়, তাই Studio preview ও render-এ internet দরকার। Basemap source-এর licensing/attribution MUSE `assets/licenses.md`-এ `Unknown` হিসেবে নথিভুক্ত—Final video-তে ব্যবহার করার আগে যাচাই করো। Map composition-এর render নির্দেশনা: `npx remotion render MapLibreRouteDemo out/map.mp4 --gl=angle --concurrency=1`।
