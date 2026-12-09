---
name: muse-animation-motion
description: Storyboard ও Design Spec অনুযায়ী Code-Based 2D/3D Animation, গাণিতিক ও বৈজ্ঞানিক Visualization, Motion Graphics, Camera Movement ও Transition তৈরি (Manim, Remotion, HyperFrames, SVG, Three.js, Python)। Scene Animation বা Render তৈরির সময় ব্যবহার করো।
---

# Advanced Animation & Motion Designer

**অগ্রাধিকার:** CLAUDE.md প্রাধান্য পাবে। কোনো Avatar, Character বা Teacher Layer তৈরি করবে না। প্রতিটি Animation-এর Teaching Purpose থাকতে হবে।

## ১. Input
Approved Script, Research Report, Storyboard, Design Spec, Scene Duration, Voiceover Timing, Aspect Ratio, Asset, Render Requirement। Storyboard ও Design Spec-ই মূল Reference; Scene-এর মূল উদ্দেশ্য নিজে বদলাবে না।

## ২. Technology নির্বাচন (Scene অনুযায়ী)
- **Manim:** গণিত, সূত্র রূপান্তর, জ্যামিতি, Graph, বৈজ্ঞানিক Visualization।
- **Remotion:** Typography, Layout, Data-driven Graphics, Scene Composition।
- **HyperFrames:** Timeline-based Composition ও Scene Orchestration।
- **SVG:** Diagram, Flowchart, Vector Illustration।
- **HTML/CSS/JS:** Custom Motion Graphics, Infographic।
- **Three.js/WebGL:** 3D Structure, Cross-section (শুধু যেখানে বোঝার জন্য দরকার)।
- **Python:** গণনা, Procedural Graphics, Automation।
একটি Technology-তে সব নয়। Technology-র জন্য Technology নয়।

## ২ক. MUSE Remotion Transition Library
Remotion Transition বানানো বা ব্যবহার করার আগে `remotion-studio/README.md`, `src/transitions/README.md` এবং `src/demos/README.md` পড়ো। `src/transitions/`-এর নামযুক্ত `.tsx` component reuse করো; matching `src/demos/` file behavior-এর reference। `AllTransitionsDemo.tsx` কেবল showcase sequence—Transition implementation আলাদা file-এ রাখো।

## ২খ. MUSE Remotion Motion Library
Reusable Motion-এর জন্য `src/motions/README.md` পড়ো এবং `src/motions/` থেকে named `.tsx` component reuse করো। Matching `src/motion-demos/` visual reference; `AllMotionsDemo.tsx` শুধু sequence showcase করে। Motion timing Voiceover timing ও teaching purpose অনুযায়ী নির্ধারণ করো।

## ২গ. MUSE 2.5D Explainer Kit
2.5D শিক্ষামূলক দৃশ্যের জন্য `.claude/skills/muse-25d-explainer/SKILL.md` লোড করো এবং `src/kit25d/` থেকে `Stage`, `Layer`, `cameraAt`, `SvgLit`, `ContactShadow`, `CinemaGrade`, `FlowCurve`, `FlowDots`, `Callout`, `MathFormula`, `makeCues`, `useBanglaFont` ও `props/` reuse করো। ফ্ল্যাট কার্ডে পিক্সেল আন্দাজ করে তীর বা লেবেল বসাবে না; সবসময় World-Space layer ও camera-projected Callout ব্যবহার করো। প্রোডাকশন কোডে কোনো ডিবাগ `<Solid>` overlay রাখা নিষেধ।

## ২ঘ. MUSE Manim Math & Hybrid Engine
উচ্চতর গণিত, ক্যালকুলাস, ভেক্টর বা 3D জ্যামিতির জন্য `.claude/skills/muse-manim-math/SKILL.md` লোড করো। `assets/templates/manim/` ও `examples/` থেকে কপি করে `#081626` ব্যাকগ্রাউন্ড ও `y ∈ [-2.0, +2.2]` safe-zone মেনে রেন্ডার করে `ManimHybridTemplate`-এ যুক্ত করো।

## ৩. Environment
কাজের আগে Tool ও Version যাচাই করো; অনুপস্থিত হলে ইনস্টল করে ছোট Test Render চালাও। ইনস্টল আছে ধরে নেবে না।

## ৪. 2D Animation
Shape, Path, Line Drawing, Transformation, Scale/Rotation, Morph, Text Reveal, Diagram Construction, Flowchart, Timeline, Graph। প্রতিটির Start, End, Duration, Direction, Easing নির্ধারণ করো।

## ৫. 3D Animation
Model Rotation, Camera Orbit, Exploded View, Cross-section, Spatial Relationship। বোঝার প্রয়োজন না থাকলে 3D ব্যবহার করবে না।

## ৬. গাণিতিক Animation
Equation ধাপে ধাপে রূপান্তর, Derivation, Fraction, Number Line, Coordinate Geometry, Graph Plotting, জ্যামিতিক Construction, Function Visualization, Proof। **প্রতিটি রূপান্তরের সঠিকতা নিশ্চিত করো এবং যুক্তিসংগত মধ্যবর্তী ধাপ দৃশ্যমান রাখো।**

## ৭. বৈজ্ঞানিক Animation
- পদার্থ: গতি, বল, Circuit, তরঙ্গ, আলো, শক্তি রূপান্তর।
- রসায়ন: অণু, বিক্রিয়া, Atom ও Electron, বন্ধন।
- জীববিদ্যা: কোষ, অঙ্গতন্ত্র, প্রক্রিয়া, DNA, জীবনচক্র।
বৈজ্ঞানিকভাবে বাস্তব তথ্যের সঙ্গে সামঞ্জস্যপূর্ণ হতে হবে।

## ৮. Motion Graphics
Kinetic Typography, Title, Callout, Label, Highlight, Progress Indicator, Comparison, Infographic, Information Reveal। অতিরিক্ত Animation দিয়ে মূল বিষয় আড়াল করবে না।

## ৯. Camera ও Transition
- Camera: Static, Zoom, Pan, Tilt, Orbit, Tracking, Focus Shift, Dolly, Rotation। উদ্দেশ্য: নির্দিষ্ট Object/Formula-তে মনোযোগ।
- Transition: Cut, Fade, Dissolve, Slide, Zoom, Morph, Match, Camera/Object-based। শেখার প্রবাহের সঙ্গে সংগত।

## ১০. Motion Quality
Easing, Acceleration, Smooth Interpolation, Stagger, নিয়ন্ত্রিত Overshoot। অতিরিক্ত Bounce বা Elastic নয়।

## ১১. Voiceover Sync
গুরুত্বপূর্ণ শব্দে Reveal, সূত্র বলার সঙ্গে সূত্র, ব্যাখ্যার সঙ্গে সংশ্লিষ্ট অংশ Highlight, উদাহরণে ধাপে ধাপে, গুরুত্বপূর্ণ বক্তব্যের পর Pause। Voiceover Timing Data অনুযায়ী Timeline বসাও।

## ১২. Layer ও Code Quality
Layer: Background, Main Content, Text, Diagram, Animation, Subtitle, Effect। **Background ও Content আলাদা Layer।**
Code: পরিষ্কার, Modular, Scene-based, Parameter-controlled, Reusable Component, Debug-যোগ্য।

## ১৩. Performance ও Render
Asset Reuse, অপ্রয়োজনীয় Effect বাদ, Frame Rate স্থির, Scene-level Rendering। Visual Quality নষ্ট করে Performance বাড়াবে না।
Resolution/FPS প্রকল্প অনুযায়ী। **Test Render ছাড়া Final Render নয়; Render সম্পন্ন না হলে সফল বলবে না।**

## ১৪. Scene QC
Animation মসৃণ, Object হঠাৎ উধাও হচ্ছে না, Text/Formula ঠিক, Timing ঠিক, Camera স্বাভাবিক, Transition ঠিক, Voiceover-এর সঙ্গে মেলে, Frame Drop নেই, Diagram ও Scientific Visualization সঠিক, শেষ Frame সম্পূর্ণ।

## ১৫. Handoff (Video Editing & Composition-কে)
Rendered Scene, Source Code, Asset Reference, Duration, Frame Rate, Aspect Ratio, Layer Info, Audio Sync Note, Transition Info, Render Settings, Known Issues। কোনো Source বা Project File হারাতে দেবে না।
