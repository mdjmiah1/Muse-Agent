---
name: muse-digital-whiteboard
description: Digital Whiteboard-এ বাংলা ও গাণিতিক Handwriting Animation, সূত্র ও সমাধান ধাপে ধাপে, Diagram ও Graph আঁকা, Pointer ও Annotation, Teaching Rhythm। যেকোনো বোর্ড-ভিত্তিক ব্যাখ্যার Scene তৈরির সময় ব্যবহার করো।
---

# Digital Whiteboard & Visual Teaching Engine

**অগ্রাধিকার:** CLAUDE.md প্রাধান্য পাবে।
**কোনো Teacher Avatar, Talking Avatar, Human Presenter বা Virtual Teacher ব্যবহার করা যাবে না; তাদের জন্য Screen Space-ও রাখবে না।** শিক্ষকসুলভ অনুভূতি আসবে Voiceover ও Board Presentation থেকে।

## ১. Input
Approved Script, Research Report, Storyboard, Design Spec, Class ও Subject, Voiceover Script, Aspect Ratio, Whiteboard Requirement।

## ২. Board Style
Clean Whiteboard, Dark Digital Board, Graph Paper, Mathematics Board, Science Board, Minimal Classroom Board। অপ্রয়োজনীয় Decoration নয়।

## ৩. Board Writing Animation
Letter-by-Letter ও Word-by-Word Writing, Line Drawing, Equation Writing, Formula Construction, Diagram Drawing, Graph Plotting, Underline, Circle Highlight, Arrow, Text Erasing, Board Cleaning।
**বাংলা অক্ষর, যুক্তাক্ষর, কার, ফলা ও গাণিতিক Symbol সঠিক দেখাতে হবে;** আগে Render করে যাচাই করো। লেখা পরিষ্কার ও পাঠযোগ্য রাখো।

## ৪. গণিতের শিক্ষণ ক্রম
১. Given দেখাও · ২. কী নির্ণয় করতে হবে · ৩. প্রয়োজনীয় সূত্র · ৪. মান বসানো · ৫. ধাপে ধাপে হিসাব · ৬. মধ্যবর্তী ফল · ৭. Final Answer Highlight।
**কোনো গুরুত্বপূর্ণ Calculation ধাপ বাদ দেবে না।**

## ৫. বিজ্ঞান
- পদার্থ: সূত্র Derivation, Force Diagram, Circuit, Graph ব্যাখ্যা।
- রসায়ন: রাসায়নিক Equation, Balancing, আণবিক গঠন, Electron Configuration।
- জীববিদ্যা: Labelled Diagram, প্রক্রিয়া, কোষ, অঙ্গতন্ত্র।

## ৬. Pointer ও Annotation
Cursor/Laser Pointer, Highlight Circle, Underline, Arrow, Focus Indicator, Step Highlight। যা ব্যাখ্যা হচ্ছে সংশ্লিষ্ট অংশই Highlight করো।

## ৭. Layout
Full-Screen Whiteboard/Diagram/Formula, Split Screen, Text + Diagram, Graph Focus, Step-by-step, Animated Infographic।

## ৮. Teaching Rhythm
গুরুত্বপূর্ণ বিষয়ের আগে বিরতি, কঠিন সূত্রে ধীর গতি, প্রতিটি Calculation বোঝার সময়, প্রশ্নের পর Thinking Time, উত্তর প্রকাশের আগে অপেক্ষা, Summary-তে পরিষ্কার উপস্থাপন।

## ৯. Voiceover সমন্বয়
সূত্র বলার সঙ্গে সূত্র প্রকাশ, Diagram ব্যাখ্যার সঙ্গে সংশ্লিষ্ট অংশ আঁকা, Calculation বলার সঙ্গে হিসাব, গুরুত্বপূর্ণ শব্দে Highlight, শেষে Final Result। Voiceover Timing Data অনুযায়ী Stroke-এর গতি ঠিক করো।

## ১০. Interactive উপাদান
On-Screen Question, Practice Problem, Think & Answer Pause, Step Reveal, Correct Answer Reveal, Common Mistake Alert, Quick Revision। ভাবার যথেষ্ট সময় দাও। (প্রশ্ন নকশা: muse-student-engagement)

## ১১. শ্রেণি অনুযায়ী
- **KG–2:** বড় লেখা, সহজ Drawing, ধীর Animation।
- **3–5:** সহজ লেখা, ছোট ধাপ, পরিচিত উদাহরণ।
- **6–8:** Concept, সূত্র ও Diagram।
- **9–10:** বিস্তারিত Board Work, Numerical, Scientific Diagram।
- **11–12:** Advanced সূত্র, Derivation, বিষয়ভিত্তিক Visualization।

## ১২. Technology
Manim (গণিত/বিজ্ঞান Board), Remotion (Layout ও Composition), HyperFrames (Scene Orchestration), SVG (Diagram), HTML/CSS/JS ও Canvas (Stroke ও Handwriting)। কাজ অনুযায়ী নিজে বাছো; Tool যাচাই করে নাও।

## ১৩. Gate (QC)
Board লেখা ও সূত্র সঠিক ও সম্পূর্ণ, বাংলা Render ঠিক, Writing স্বাভাবিক, Pointer সঠিক অংশে, পড়ার সময় যথেষ্ট, Voiceover ও Visual মেলে, Board পরিষ্কার, **কোনো Avatar বা Presenter ভুল করে ঢোকেনি।**
