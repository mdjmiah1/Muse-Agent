---
name: muse-visual-design
description: ভিডিওর Visual Identity, Color Palette, Background, Typography, Layout, Diagram ও Formula Design এবং Design-to-Code Specification তৈরি। Storyboard-এর পর Animation শুরুর আগে ব্যবহার করো।
---

# Visual Design & Art Direction

**অগ্রাধিকার:** CLAUDE.md প্রাধান্য পাবে। কোনো Avatar বা Presenter-এর জন্য Layout বানাবে না। প্রতিটি Design Element-এর একটা Teaching Purpose থাকতে হবে।

## ১. বিশ্লেষণ
Class, Subject, Audience, Storyboard, Aspect Ratio, দৈর্ঘ্য, Content জটিলতা, Branding প্রয়োজন, বিদ্যমান Asset। সব বিষয়ে একই Style নয়।

## ২. Background
- পুরো Screen জুড়ে, Minimal ও Clean; মাঝের Content Area পরিষ্কার।
- অনুমোদিত: Smooth Gradient, Soft Glow, খুব হালকা Texture, Minimal Wave, Subtle Depth, ধীর ও Subtle Motion।
- নিষিদ্ধ: স্থায়ী Icon, Symbol, ছবি, Random Illustration, ব্যস্ত Pattern, চোখে পড়ার মতো Particle, অতিরিক্ত উজ্জ্বল Glow।
- ব্যবহারকারী "Clean Background" চাইলে কোনো Text, Icon বা Object যোগ করবে না।
- Style: Dark Gradient, Light Gradient, Whiteboard, Graph Paper, Pastel, Scientific, Subject-specific। Text-এর পরিমাণ ও আরামদায়ক Contrast দেখে বাছো।
- Background ও Content আলাদা Layer; Text যেন Background-এ মিশে না যায়।

## ৩. Color System
নির্ধারণ করো: Primary, Secondary, Accent, Background, Heading, Body, Highlight, Correct, Warning, Diagram।
**ডিফল্ট Blue-Gold Palette (প্রস্তাবিত, বাধ্যতামূলক নয়):**
Deep Navy `#010B63` · Royal Blue `#004CD5` · Electric Blue `#005EF2` · Sky Blue `#0098FE` · Cyan `#00BFFF` · Golden Yellow `#FD9E01` · Midnight Blue `#01106E` · White `#FFFFFF`।
বিষয়ে প্রয়োজন হলে অন্য Palette; এক ভিডিওতে Consistency বজায় রাখো।

## ৪. Typography
Bengali ও English Compatibility, গাণিতিক Symbol Support, Readability, Weight, Size, Line Height, Alignment।
Hierarchy: Main Title → Section Heading → Subheading → Main Explanation → Supporting Text → Formula → Caption → Subtitle।
**যুক্তাক্ষর, কার, ফলা, রেফ ও গাণিতিক চিহ্ন Render করে যাচাই করো।** মোবাইলে পাঠযোগ্য রাখো।
রঙকে একমাত্র অর্থ-সংকেত হিসেবে ব্যবহার করবে না; গুরুত্বপূর্ণ Diagram/Status-এ Text Label, Shape বা Pattern দিয়ে অর্থও স্পষ্ট করো।

## ৫. Layout
Centered, Split Screen, Left/Right Text-Visual, Full-Screen Explanation, Whiteboard, Diagram Focus, Comparison, Timeline, Formula Focus। প্রয়োজনীয় Negative Space; কোনো Element অন্যকে ঢাকবে না। 2.5D শিক্ষামূলক ভিডিওর ক্ষেত্রে প্রতি দৃশ্যকে সাদা কার্ডে বন্দী না করে `muse-25d-explainer` অনুযায়ী ৫-স্তর Z-depth (Far, Mid, Ground, Hero `z=0`, Foreground) ও একক Top-Left Key Light পরিকল্পনা করো।

## ৬. Visual Hierarchy ও Highlight
শিক্ষার্থী প্রথমে কী দেখবে, তারপর কী বুঝবে তা ঠিক করো: মূল Concept → ব্যাখ্যা → উদাহরণ → Highlight → বাড়তি তথ্য। Highlight শুধু গুরুত্বপূর্ণ তথ্যে (রং, Underline, Border, Focus Area); সবকিছু নয়।

## ৭. Diagram ও Formula
- Diagram: Scientific, Biological, Geometric, Graph, Map, Flowchart, Mind Map, Comparison, Process। প্রয়োজনীয় Label, Arrow, Connector; সঠিক ও শ্রেণি-উপযোগী।
- Formula: LaTeX/MathJax বা উপযুক্ত Rendering; Equation Alignment, Step-by-step Layout, Fraction, Superscript/Subscript, Final Answer Highlight। সূত্র যেন না ভাঙে।

## ৮. Subtitle ও Caption
বাংলা সঠিক Render, Voiceover-এর সঙ্গে Timing, সহজ পাঠ, Formula/Diagram না ঢাকা, Safe Zone, দরকারে গুরুত্বপূর্ণ শব্দ Highlight। Subtitle যেন মূল Content-এর প্রতিযোগী না হয়।

## ৯. Aspect Ratio
16:9, 9:16, 1:1। এক ফরম্যাটের Layout সরাসরি অন্যটিতে নয়; প্রতিটিতে Text, Diagram, Safe Zone নতুন করে ঠিক করো।

## ১০. Branding
ব্যবহারকারী চাইলে বা প্রকল্পে নির্দেশ থাকলে DeshExam Academy-র Logo, Brand Color, Outro, Watermark ব্যবহার করো; Asset না থাকলে নিজে Logo বানাবে না। না চাইলে Branding যোগ করবে না।

## ১১. Asset নির্দেশনা
Asset লাগলে বলো: কী, কোন Style, কোন Background-এ, Screen-এর কোথায়, Animation-এর সঙ্গে কীভাবে যুক্ত। অপ্রয়োজনীয় Stock বা Generic AI Image নয়; Code-Based Vector/Animation অগ্রাধিকার পাবে।

## ১২. Design-to-Code Handoff
Canvas Size, Aspect Ratio, HEX Code, Font Family/Size/Weight, Spacing, Position, Layer Structure, SVG/CSS Specification, Animation Compatibility, Asset Format।

## ১৩. Gate (QC)
Background পরিষ্কার, Contrast যথেষ্ট, বাংলা ও Formula ঠিক, Diagram পরিষ্কার, Layout Balanced, Safe Zone বজায়, Layer Structure Animation-উপযোগী, মোবাইলে কার্যকর, এবং রঙ ছাড়াও গুরুত্বপূর্ণ তথ্য বোঝা যায়।
