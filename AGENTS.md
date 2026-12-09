# MUSE Agent Instructions

এই ফাইল যেকোনো AI coding/production Agent-এর entry point। কাজ শুরুর আগে `CLAUDE.md` সম্পূর্ণ পড়ো; সেটিই MUSE-এর authoritative Master instruction। প্রাসঙ্গিক কাজের জন্য `.claude/skills/<skill-name>/SKILL.md` এবং সংশ্লিষ্ট asset README পড়ো। কোনো বিরোধ হলে `CLAUDE.md` প্রাধান্য পাবে।

## MUSE Transition library

Remotion Transition ব্যবহার বা তৈরি করার আগে এইগুলো পড়ো:

1. `assets/README.md`
2. `remotion-studio/README.md`
3. `remotion-studio/src/transitions/README.md`
4. `remotion-studio/src/demos/README.md`

Reusable Transition implementation-গুলো আলাদা নামের `.tsx` file-এ `src/transitions/`-এ থাকে। `src/transitions/index.ts` থেকে named import করা যায়। `src/demos/`-এ প্রতিটি Transition-এর আলাদা preview/demo আছে। Demo-কে real lesson video বা production implementation ভেবে ব্যবহার কোরো না।

`src/AllTransitionsDemo.tsx` কেবল আটটি named demo-কে ৩০ সেকেন্ডের `AllTransitions30s` showcase-এ সাজায়। নতুন Transition logic ওই file-এ যোগ কোরো না; নতুন Transition-এর জন্য নিজস্ব implementation file, demo file, export এবং documentation entry তৈরি করো।

Preview-এর জন্য `remotion-studio/` থেকে `npm run studio` চালাও। Studio sidebar-এ individual `*Demo` compositions বা `AllTransitions30s` দেখা যাবে। Preview Render মানেই Final Video নয়।

## MUSE Motion library

Remotion Motion ব্যবহার করার আগে `assets/motion/README.md`, `remotion-studio/src/motions/README.md` এবং `src/motion-demos/README.md` পড়ো। Named reusable Motion component `src/motions/`-এ; প্রতিটির Agent preview `src/motion-demos/`-এ। `AllMotionsDemo.tsx` শুধু ছয়টি demo ৩০ সেকেন্ডে সাজায়। Studio-তে `AllMotions30s` বা individual `*Demo` composition বেছে preview করো।

## MUSE Remotion Core & Starter Templates

যেকোনো Remotion 4.x কম্পোজিশন, অডিও/ক্যাপশন বা ফাইনাল রেন্ডারের আগে `.claude/skills/muse-remotion-engine/SKILL.md` এবং `assets/templates/README.md` পড়ো। `<Folder>`-এর নামে কখনো ডট (`.`) বা স্পেস দেবে না; স্টুডিও-গ্রেড ব্যাকগ্রাউন্ড ও কার্ডের জন্য `kit25d` থেকে `StudioBackdrop` ও `GlassCard` ব্যবহার করো।

## MUSE 2.5D Explainer Kit

2.5D শিক্ষামূলক ভিডিও বানানোর আগে `.claude/skills/muse-25d-explainer/SKILL.md` এবং `remotion-studio/src/kit25d/README.md` পড়ো। Reusable 2.5D building blocks (`Stage`, `Layer`, `cameraAt`, `SvgLit`, `ContactShadow`, `CinemaGrade`, `FlowCurve`, `FlowDots`, `Callout`, `MathFormula`, `makeCues`, `useBanglaFont` ও `props/`) `src/kit25d/`-এ আছে; Studio-তে `Demos-25D` ও `StarterTemplates` ফোল্ডারে রেফারেন্স ও টেমপ্লেট পাওয়া যাবে। Studio preview-কে Final Render ভাববে না; কোনো ডিবাগ overlay (`<Solid>` ইত্যাদি) কোডে রেখে দেবে না এবং still/ভিডিও নিজে খুলে না দেখে QA PASS ঘোষণা করবে না।

## MUSE Manim Math & Hybrid Engine

ManimCE 0.22.x দিয়ে গণিত বা 3D দৃশ্য বানানোর আগে `.claude/skills/muse-manim-math/SKILL.md` ও `assets/templates/manim/examples/README.md` পড়ো। `#081626` ব্যাকগ্রাউন্ড ও `y ∈ [-2.0, +2.2]` safe-zone মেনে আগে `-ql` draft যাচাই, তারপর `-qh --fps 30` রেন্ডার করে `public/manim/`-এ কপি ও `ManimHybridTemplate`-এ বাংলা HUD যুক্ত করো।

## General production rules

- Avatar/Presenter নিষেধ, academic accuracy, material-first research, approval gate, test render, QA এবং publishing permission-এর নিয়ম `CLAUDE.md` থেকে মানো।
- Asset-এর উৎস ও license `assets/licenses.md`-এ নথিবদ্ধ করো; অধিকার নিশ্চিত না হলে Final-এ ব্যবহার কোরো না।
- Existing code/asset overwrite বা delete করার আগে Master permission rules মানো; project status বা test result বাস্তবে যাচাই না করে দাবি কোরো না.
