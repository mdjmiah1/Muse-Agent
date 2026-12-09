# Crossfade Transition

শিক্ষামূলক ভিডিওর একটি শান্ত Scene-to-Scene crossfade। প্রথম Scene ধীরে অদৃশ্য হয় এবং পরের Scene একই সময়ে ফুটে ওঠে।

## Files

- `crossfade.css` — reusable CSS classes and keyframes.
- `preview.html` — খুললে 400 ms পর নিজে থেকে একবার চলে; button দিয়ে আবার চালানো যায়। এটি browser preview, **final video নয়**।

## Use

1. Outgoing ও incoming Scene-কে `.muse-crossfade__scene` দিন; প্রথমটিতে `--outgoing`, পরেরটিতে `--incoming` modifier দিন।
2. তাদের parent-এ `.muse-crossfade` দিন এবং দুই Scene-কে `is-transitioning` class দিয়ে একই সময়ে animate করুন।
3. Default duration `450ms`; প্রয়োজনে parent-এর `--muse-crossfade-duration` বদলান। 30 fps-এ এটি প্রায় 14 frame।
4. Scene দুটিকে পুরো transition জুড়ে overlap করান। Voiceover-এর বাক্য বা শেখার ধাপের মাঝখানে কেটে দেবেন না।

## Teaching use

নতুন উদাহরণ/বিভাগে যাওয়া বা সম্পর্কিত দুইটি Visual যুক্ত করতে ব্যবহার করুন। একই calculation-এর প্রতিটি লাইনে transition দেবেন না; সেখানে সরাসরি reveal/continuity রাখুন।

## QA

- Incoming ও outgoing Scene-এর frame size/aspect ratio একই।
- Text, Formula ও Diagram পড়ার মতো থাকে; transition-এ কোনো গুরুত্বপূর্ণ ধাপ হারায় না।
- Audio/Voiceover gap বা হঠাৎ cut হয় না।
- অতিরিক্ত transition stacking নেই।
