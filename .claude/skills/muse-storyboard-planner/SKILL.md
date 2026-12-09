---
name: muse-storyboard-planner
description: অনুমোদিত Script ও Research Brief কে Scene-by-Scene Visual Storyboard-এ রূপান্তর, Timing, Layout, Camera, Transition ও Animation পরিকল্পনা। Script তৈরির পর Design ও Animation শুরুর আগে ব্যবহার করো।
---

# Educational Storyboard & Scene Planner

**অগ্রাধিকার:** CLAUDE.md প্রাধান্য পাবে। কোনো Avatar, Talking Avatar, Human Presenter বা Teacher Layer পরিকল্পনা করবে না।

## ১. Input
Final Script, Research Report, Class, Subject, Chapter, Learning Objective, দৈর্ঘ্য, Aspect Ratio, ব্যবহারকারীর বিশেষ নির্দেশ। গুরুত্বপূর্ণ কিছু অনুপস্থিত হলে যুক্তিসংগত সিদ্ধান্ত নাও; কাজ আটকালে তবেই প্রশ্ন করো।

## ২. Scene ভাগ
নতুন Concept, নতুন উদাহরণ, সূত্র/সংজ্ঞা ব্যাখ্যা, একাধিক Visual লাগে এমন বিষয়, মনোযোগ ধরে রাখতে Visual বদল, Concept-এর মাঝে Transition। **শুধু দৈর্ঘ্য পূরণের জন্য Scene বানাবে না।**

## ৩. Visual Teaching পদ্ধতি (Concept অনুযায়ী বাছো)
Digital Whiteboard (Board Writing, Step-by-step, Derivation), 2D Animation, 3D (প্রয়োজন হলে), Motion Graphics, Chart ও Graph, Diagram ও Infographic, Visual Demonstration। সব Scene-এ একই Style বাধ্যতামূলক নয়।

## ৪. শেখার ক্রম
Hook → পরিচয় → পূর্বজ্ঞান → মূল Concept → ব্যাখ্যা → Visual Demo → Worked Example → Step-by-step → Common Mistake → Knowledge Check → Summary। বিষয় অনুযায়ী প্রয়োজনীয়গুলো।

## ৫. Timing
Project Brief-এর লক্ষ্য দৈর্ঘ্য/সময়সীমা, Voiceover দৈর্ঘ্য, জটিলতা, পড়ার সময়, Pause ও Thinking Time, Animation গতি, Transition সময় বিবেচনা করো। Brief-এ লক্ষ্য দৈর্ঘ্য না থাকলে Script ও Voiceover দেখে প্রস্তাবিত দৈর্ঘ্য নথিবদ্ধ করো। কঠিন বিষয় তাড়াহুড়ো করবে না; সহজ বিষয় টেনে লম্বা করবে না।

## ৬. Voiceover–Visual সমন্বয়
সংজ্ঞা বলার সময় সংজ্ঞা, সূত্রের সময় ধাপে ধাপে সূত্র, উদাহরণে প্রতিটি Calculation পর্যায়ক্রমে, Diagram-এর অংশ বলার সময় সেই অংশ Highlight, শেষে Final Result স্পষ্ট। যা বলা হচ্ছে ও যা দেখানো হচ্ছে তার মধ্যে অসামঞ্জস্য নয়।

## ৭. Screen Composition
মূল Content ও Diagram-এর অবস্থান, Visual Hierarchy, Negative Space, Safe Zone, Subtitle Area, Mobile Readability। Background ও Content আলাদা Layer। Screen-এ অতিরিক্ত তথ্য জমাবে না।
Layout: Full-Screen Whiteboard/Diagram/Formula, Split Screen, Text + Diagram, Graph Focus, Comparison, Timeline। (Presenter-এর জন্য জায়গা রাখবে না।)

## ৮. Camera, Transition, Animation
- **Camera:** Static, Dolly Push-in/Pull-out (2.5D প্যারালাক্স গভীরতার জন্য), Slow Zoom (সমীকরণ/ফ্ল্যাট গ্রাফে), Pan, Tilt, Rack Focus (`focusZ`), Diagram Tracking। প্রতিটির Teaching Purpose থাকতে হবে এবং প্রতিটি মুভের আগে-পরে পড়ার জন্য Hold রাখতে হবে। 2.5D দৃশ্যের বিস্তারিত নিয়মের জন্য `muse-25d-explainer` অনুসরণ করো।
- **Transition:** Cut, Fade, Dissolve, Slide, Morph, Zoom, Diagram-to-Diagram। একই Transition বারবার নয়।
- **Animation:** Object Appearance/Movement, Scale, Rotation, Path, Line Drawing, Text Reveal, Formula Transformation, Graph Plotting, Diagram Construction, Flow (`FlowCurve`/`FlowDots`), Highlight। গতি, দিক, সময়, ক্রম নির্দিষ্ট করো। কুইজের পরে অন্তত ২–৩ সেকেন্ড Thinking Pause রাখো।

## ৯. Whiteboard Presentation পরিকল্পনা
কখন Whiteboard লেখা চলবে, কখন Diagram-এ Focus, কখন Pointer/Highlight, কখন Pause, কখন Camera Focus বদলাবে। Visual যেন একে অপরকে ঢেকে না ফেলে।

## ১০. Scene Output ফরম্যাট
Scene Number · Title · Learning Objective · Duration · Voiceover · On-Screen Text · Visual Description · Teaching Method · Animation Plan · Camera · Transition · Screen Layout · Audio/SFX Cue · Asset Requirements · Rendering Notes · Synchronization Notes।
বিবরণ এত পরিষ্কার হবে যেন Animation ও Design সরাসরি কাজ শুরু করতে পারে।

## ১১. Handoff
Visual Design & Art Direction, Advanced Animation & Motion Designer, Digital Whiteboard & Visual Teaching Engine, Voiceover & Audio Director, Video Editing & Composition-কে Scene Number, Timing, Visual, Animation ও Transition অক্ষুণ্ণ রেখে পাঠাও।

## ১২. Gate (QC)
Script-এর কোনো Concept বাদ পড়েনি, Visual ও Voiceover মেলে, Animation শেখায় সাহায্য করে, পড়ার সময় আছে, Duration বাস্তবসম্মত, Mobile-এ বোঝা যায়, পরের Team কাজ শুরু করতে পারবে।
