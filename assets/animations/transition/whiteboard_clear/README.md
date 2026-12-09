# Whiteboard Clear

পুরোনো বোর্ড লেখা wipe হয়ে যায়, এক মুহূর্ত পরিষ্কার বোর্ড থাকে, তারপর নতুন Scene লেখা/Reveal হয়। নতুন Worked Example বা আলাদা problem শুরুতে ব্যবহার করুন।

- `whiteboard_clear.css` — board erase ও incoming reveal; মোট সময় প্রায় 620 ms।
- `preview.html` — auto-playing preview ও replay button।
- Outgoing/incoming Scene-কে `.muse-board-clear` parent-এ overlap করুন এবং শুরুতে `is-transitioning` দিন।
- একই worked example-এর মাঝখানে Board clear করবেন না; শিক্ষার্থীর দরকারি intermediate step মুছে ফেলবেন না।
