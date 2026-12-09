# MUSE 2.5D Explainer Kit (`src/kit25d/`)

Remotion-এ 2.5D শিক্ষামূলক ভিডিও তৈরির reusable building blocks। ব্যবহারের আগে `.claude/skills/muse-25d-explainer/SKILL.md` পড়ো।

## Modules

| File | Exports | দায়িত্ব |
|---|---|---|
| `camera.tsx` | `Stage`, `Layer`, `ScreenLayer`, `At`, `cameraAt`, `project`, `depthScale`, `FOCAL` | ৫-স্তর Z-depth প্যারালাক্স, ডলি/জুম/প্যান/রোল ক্যামেরা, DoF blur ও atmospheric haze |
| `lighting.tsx` | `SvgLit`, `litFill`, `shade`, `elevation`, `ContactShadow`, `CinemaGrade`, `useSvgId`, `LIGHT` | একক top-left key light, গ্রেডিয়েন্ট শেডিং, contact shadow, unique SVG ID ও cinema finish (grain/vignette/bloom) |
| `flow.tsx` | `FlowCurve`, `FlowDots`, `quadPoint`, `quadTangent` | World-space Bézier তীর ও চলমান কণা (অণু, আলো, তড়িৎপ্রবাহ) |
| `callout.tsx` | `Callout` | Auto-clamping camera-projected leader-line লেবেল — স্ক্রিনের বাইরে কখনো কাটে না |
| `easing.ts` | `EASE`, `DUR`, `dur`, `prog`, `window01`, `pop`, `safeInterpolate` | একক motion language, timing helpers ও crash-proof `safeInterpolate` |
| `motion.ts` | `idle`, `enterStyle`, `exitStyle`, `stagger` | সূক্ষ্ম জীবন্ত নড়াচড়া (sway/breathe) ও standard entrance/exit |
| `timeline.ts` | `makeCues`, `CueSheet` | `07_AUDIO/timing.json` থেকে frame হিসাব (hardcoded frame নয়) |
| `font.ts` | `useBanglaFont`, `BANGLA_FONT` | বাংলা ফন্ট লোড; ব্যর্থ হলে চুপচাপ fallback নয়, `cancelRender` করে |
| `props/` | `VolumetricCloud`, `RealisticTree`, `PineTree`, `Apple`, `GlidingBirds`, `SmallHouse`, `SmallFactory`, `MathFormula`, `Frac`, `DrawPath`, `TallyCountGroup`, `TitleBadge`, `StepProgressBar`, `RiggedBunny` | Reusable 2.5D props, KaTeX LaTeX formula (`MathFormula`), math whiteboard helpers, frosted HUD ও rigged character (`useSvgId` যুক্ত) |

## Reference Demos

- `Kit25DDemo` (`src/kit25d-demos/Kit25DDemo.tsx`) — 1920×1080, 30 fps, 8s (Plant, deep roots & trees parallax push-in)
- `WaterCycle25DDemo` (`src/kit25d-demos/WaterCycle25DDemo.tsx`) — 1920×1080, 30 fps, 15s (জলচক্র: বাষ্পীভবন → ঘনীভবন → বৃষ্টিপাত → সংগ্রহ)
- `Volcano25DDemo` (`src/kit25d-demos/Volcano25DDemo.tsx`) — 1920×1080, 30 fps, 14s (আগ্নেয়গিরি ও পৃথিবীর স্তর)
- `HumanHeart25DDemo` (`src/kit25d-demos/HumanHeart25DDemo.tsx`) — 1920×1080, 30 fps, 14s (মানব হৃৎপিণ্ড ও রক্ত সঞ্চালন)
- `ElectricCircuit25DDemo` (`src/kit25d-demos/ElectricCircuit25DDemo.tsx`) — 1920×1080, 30 fps, 14s (তড়িৎ বর্তনী ও ইলেকট্রন প্রবাহ)
- `PrismLight25DDemo` (`src/kit25d-demos/PrismLight25DDemo.tsx`) — 1920×1080, 30 fps, 14s (প্রিজমে আলোর বিচ্ছুরণ)
- `SolarEclipse25DDemo` (`src/kit25d-demos/SolarEclipse25DDemo.tsx`) — 1920×1080, 30 fps, 14s (সৌরজগৎ ও সূর্যগ্রহণ)
- `PlantCellZoom25DDemo` (`src/kit25d-demos/PlantCellZoom25DDemo.tsx`) — 1920×1080, 30 fps, 14s (উদ্ভিদ কোষ ও ক্লোরোপ্লাস্ট জুম)
- `SolarPanel25DDemo` (`src/kit25d-demos/SolarPanel25DDemo.tsx`) — 1920×1080, 30 fps, 15s (সোলার প্যানেল কীভাবে কাজ করে)
- `AtmosphereLayers25DDemo` (`src/kit25d-demos/AtmosphereLayers25DDemo.tsx`) — 1920×1080, 30 fps, 60s (বায়ুমণ্ডলের ৫টি স্তর — রকেট প্যান শর্ট ডেমো)
- `Pythagoras25DDemo` (`src/kit25d-demos/Pythagoras25DDemo.tsx`) — 1920×1080, 30 fps, 16s (পিথাগোরাসের উপপাদ্য — a² + b² = c² ভিজ্যুয়াল প্রমাণ)
- `ManimHybridMathDemo` (`src/kit25d-demos/ManimHybridMathDemo.tsx`) — 1920×1080, 30 fps, 12s (Manim + Remotion Hybrid ক্যালকুলাস ইন্টিগ্রেশন)
- `Class10TrigSolve25DDemo` (`src/kit25d-demos/Class10TrigSolve25DDemo.tsx`) — 1920×1080, 30 fps, 20s (দশম শ্রেণির ত্রিকোণমিতি — মিনারের উচ্চতা সম্পূর্ণ সমাধান)
- `JogAnkoManimHybridDemo` (`src/kit25d-demos/JogAnkoManimHybridDemo.tsx`) — 1920×1080, 30 fps, 12s (Manim + Remotion Hybrid — হাতে রেখে যোগ ২৭ + ১৫ = ৪২)
- `TuktukJog25DDemo` (`src/kit25d-demos/TuktukJog25DDemo.tsx`) — 1920×1080, 30 fps, 12s (2.5D Rigged Character গল্পে যোগ — ২ + ২ = ৪)

এগুলো কেবল Agent reference ও Studio preview; সরাসরি lesson video হিসেবে ব্যবহার কোরো না।
