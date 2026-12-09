# Shape Morph

একটি shared diagram object-কে ধারাবাহিকভাবে নতুন আকারে রূপ দেয়। এটি unrelated Scene-কে crossfade করার বিকল্প নয়।

- `morph.css` — `.muse-morph__object`-এর size, border radius ও transform-এ smooth transition। Default 650 ms।
- `preview.html` — auto-playing shape morph demo ও replay button।
- Incoming/Outgoing diagram-এ একই visual object সত্যিই ধারাবাহিক কিনা নিশ্চিত করুন; নয়তো Morph-এর বদলে Crossfade নিন।
- Geometry-র অর্থ বদলে গেলে Voiceover/Label-এ সেই পরিবর্তন ব্যাখ্যা করুন।
