# Camera Move

Board/Diagram-এর বড় view থেকে নতুন detail-এ ধীর zoom-and-pan। Focus বদলানোর শিক্ষণগত কারণ থাকলেই ব্যবহার করুন।

- `camera_move.css` — outgoing/incoming view-এর gentle scale, pan ও opacity; default 650 ms।
- `preview.html` — auto-playing preview ও replay button।
- দুই Scene-এর layout/canvas সামঞ্জস্যপূর্ণ রাখুন। লেখা ছোট বা নড়বড়ে হয়ে গেলে zoom বাদ দিয়ে Cut ব্যবহার করুন।
- দ্রুত zoom, repeated camera move বা অতিরিক্ত scale এড়িয়ে চলুন।
