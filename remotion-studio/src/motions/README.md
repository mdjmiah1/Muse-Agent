# Reusable Remotion Motion Components

প্রতিটি `.tsx` file একটি আলাদা, frame-based motion component। Agent-এর কাজের সঙ্গে মেলে এমন component import করে useCurrentFrame-driven composition-এ বসাও; timing `durationInFrames` দিয়ে নিয়ন্ত্রণ করো।

| Component | Use |
|---|---|
| `KineticTypographyMotion` | শব্দে/ধাপে Typography reveal। |
| `TextRevealMotion` | Clip mask দিয়ে বাম থেকে ডানে text reveal। |
| `LogoRevealMotion` | Spring scale ও glow দিয়ে logo/wordmark reveal। |
| `NumberCounterMotion` | নির্দিষ্ট সময়ের মধ্যে সংখ্যা count-up। |
| `WhiteboardStrokeMotion` | SVG path বা underline ধাপে আঁকা। |
| `GraphDrawMotion` | Axis ও graph line reveal। |
| `MapRouteDrawMotion` | Schematic map-এ route line draw। |
| `MapLibreRouteMotion` | MapLibre basemap-এ Turf great-circle route ও camera follow; map style/tile connection লাগে। |
| `WatercolorMap` | Watercolor raster tile map-এ animated route; Cooper Hewitt-hosted Stamen tiles ও on-map attribution ব্যবহার করে। |

`MapLibreRouteMotion`-এ `routeCoordinates` ও `routeStops` দিলে নির্দিষ্ট corridor এবং waypoint দেখানো যায়; না দিলে start/end-এর মধ্যে great-circle route আঁকে।
| `ShapeMorphMotion` | Rounded shape থেকে circle এবং ফেরত morph। |
| `ParticleBurstMotion` | Deterministic particle burst effect। |
| `LightBulbSvgMotion` | Decode-safe, editable SVG light bulb pulse; Emoji library demo fallback। |
| `DiagramBuildMotion` | Node ও connector ক্রমানুসারে তৈরি। |
| `PointerHighlightMotion` | Bengali equation-এর item ধরে visible cursor ও focus highlight; `items` prop দিয়ে target label/position বদলানো যায়। |
| `StepRevealMotion` | Worked example/solution line-by-line reveal। |

`index.ts` থেকে named component ও props type import করা যায়। Demo implementation source নয়; demo দেখতে `src/motion-demos/README.md` পড়ো।

## Animated Emoji

Composition-এ `@remotion/animated-emoji`-র `<AnimatedEmoji emoji="smile" />` component ব্যবহার করা যায়। Package dependency আছে, কিন্তু package-এ emoji video file আসে না। `AnimatedEmojiDemo`-র জন্য `public/smile-0.5x.webm` রাখা আছে; অন্য emoji দরকার হলে upstream repository-র `public/` থেকে দরকারি `<name>-<scale>x.webm` Remotion project-এর `public/`-এ copy করো এবং file path/source/license-কে [asset license register](../../../../../licenses.md)-এ নথিবদ্ধ করো। Emoji artwork CC BY 4.0 licensed এবং published video-তে attribution দিতে হবে। Setup ও code example: [Remotion project README](../../README.md#animated-emoji); [official docs](https://www.remotion.dev/docs/animated-emoji/).
