# MUSE Asset Library

এই `assets/` ফোল্ডারটি MUSE ভিডিও প্রজেক্টে ব্যবহৃত বা বিবেচিত reusable/source asset-এর লাইব্রেরি। কোনো Asset ব্যবহার করার আগে Project-এর `CLAUDE.md` এবং এই README পড়ো। Master নির্দেশনা ও Skill-এর নিয়ম এখানে প্রাধান্য পাবে।

## Folder map

| Folder | কী রাখবে |
|---|---|
| `sfx/` | Sound effect audio files। |
| `bgm/` | Background music files। |
| `reference/` | Editing style ও pacing বোঝার reference video। এগুলো style reference; অনুমতি/লাইসেন্স ছাড়া ফুটেজ বা অডিও Final-এ কপি/ব্যবহার করা যাবে না। |
| `fonts/` | বাংলা ও অন্যান্য ব্যবহৃত font files; license/usage terms নথিবদ্ধ করো। |
| `images/` | অনুমোদিত logo, background image, icon ও raster image। SVG হলে `svg/` ব্যবহার করো। |
| `motion/` | Reusable motion graphic, Lottie `.json`, এবং ব্যবহারের অধিকার থাকা `.mp4`, `.webm`, `.mov` clip। |
| `animations/` | এই Project-এর জন্য তৈরি animation, Intro/Outro ও Transition। Reusable template হলে `templates/`-এ রাখো। |
| `svg/` | Diagram, chart, icon ও অন্যান্য vector artwork-এর `.svg` ফাইল। |
| `templates/` | Reusable Manim, Remotion, HyperFrames বা অনুরূপ production template। |

Project-এর নিজস্ব Transition রাখার জায়গা `animations/transition/<transition-name>/`। সব Transition-এর এক-পৃষ্ঠার auto-playing gallery `animations/transition/index.html`-এ। প্রতিটি Transition folder-এ editable source, auto-playing preview এবং ব্যবহার-নির্দেশনা রাখো। বর্তমান Transition: `crossfade/`, `fade/`, `slide/`, `morph/`, `camera_move/`, `whiteboard_clear/`, `diagram_to_diagram/`। `Cut` timeline-এ সরাসরি করা হয়, তাই এর জন্য আলাদা animation file লাগে না।

Remotion/TSX source ও Studio preview project `animations/transition/remotion-studio/`-এ। প্রতিটি Transition ও Motion-এর আলাদা নামের `.tsx` file, প্রতিটির আলাদা demo composition, এবং ৩০ সেকেন্ডের `AllTransitions30s` ও `AllMotions30s` showcase আছে। বিস্তারিত Agent usage path `motion/README.md`-এ।

## Asset handling rules for AI agents

1. Asset যোগ বা ব্যবহার করার আগে উৎস, মালিক/নির্মাতা, license, attribution requirement এবং commercial-use permission যাচাই করো। শুধু ফাইল থাকা বা ডাউনলোড করা ব্যবহারের অনুমতি প্রমাণ করে না।
2. প্রতিটি ব্যবহৃত বা বিবেচিত external asset-এর তথ্য `licenses.md`-এ লিখো। অনুমতি বা license নিশ্চিত না হলে Final Video-তে ব্যবহার কোরো না; প্রয়োজন হলে Project Owner-কে জানাও।
3. `reference/`-এর কনটেন্ট থেকে কেবল style, pacing বা editing technique পর্যবেক্ষণ করো। অনুমতি ছাড়া সেই video/audio/image-কে Final-এ অন্তর্ভুক্ত কোরো না।
4. `motion/` হলো reusable/সংগৃহীত motion asset; `animations/` হলো এই Project-এর নিজস্ব animation output। একই ফাইল দুই জায়গায় অকারণে কপি কোরো না।
5. Root `assets/` হলো source/reusable library। `05_ASSETS/`-এ নির্দিষ্ট Project/Scene-এর জন্য বাছাই করা asset, প্রয়োজনীয় optimized copy এবং asset manifest রাখো। সম্ভব হলে manifest-এ এই library-র source path দাও, duplicate কোরো না।
6. Original asset অক্ষত রাখো; সম্পাদিত সংস্করণ আলাদা নামে/version-এ সংরক্ষণ করো। কোনো asset মুছবে বা গুরুত্বপূর্ণ ফাইল overwrite করবে না অনুমতি ছাড়া।
7. কোনো asset-এর license status অজানা থাকলে `Unknown` লিখে সেটিকে ব্যবহারের জন্য অনুমোদিত ধরে নিও না।

## File naming

সম্ভব হলে বর্ণনামূলক নাম ব্যবহার করো, যেমন `soft_page_turn_sfx_v01.wav` বা `unitary_rule_diagram_v01.svg`। Project scene-এর সঙ্গে যুক্ত হলে Master-এর naming pattern অনুসরণ করো: `PROJECT_SUBJECT_SCENE_VERSION_TYPE`।

## License register

`licenses.md` হলো asset provenance ও usage-rights register। নতুন asset যোগ হলে একই সময়ে সেখানে তার entry যোগ করো।
