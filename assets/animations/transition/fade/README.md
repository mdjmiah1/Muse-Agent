# Fade Through Color

পুরোনো Scene fade out হয়, অল্প সময় Deep Navy board color দেখা যায়, তারপর নতুন Scene fade in হয়। আলাদা অধ্যায় বা বিরতির পর নতুন উদাহরণ শুরুতে ব্যবহার করুন।

- `fade.css` — CSS transition source; মোট সময় default প্রায় 480 ms।
- `preview.html` — auto-playing browser preview; button দিয়ে replay করা যায়। Preview final video নয়।
- `.muse-fade__scene--outgoing` ও `--incoming` Scene-কে `.muse-fade` parent-এ রাখুন এবং transition শুরুতে `is-transitioning` class দিন।
- Transition-এর মাঝে গুরুত্বপূর্ণ Voiceover বা calculation কেটে ফেলবেন না।
