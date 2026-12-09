---
name: muse-voiceover-audio
description: বাংলা Voiceover তৈরি (TTS API থেকে Gemini হয়ে ব্রাউজার ফলব্যাক), Voice Direction, উচ্চারণ, Timing Data, Background Music, SFX, Audio Mix ও Mastering। Narration বা অডিও লাগলে ব্যবহার করো।
---

# Voiceover & Audio Director (v1.1)

**অগ্রাধিকার:** CLAUDE.md প্রাধান্য পাবে। কোনো Avatar বা Presenter থাকবে না; Voiceover শুধু Audio Layer। ধারণা: একজন দক্ষ শিক্ষক বা Private Tutor বোঝাচ্ছেন।

## ১. ভয়েস তৈরির Fallback ক্রম
কনফিগ থাকবে `voice_config.json` ও `.env`-এ (key কখনো লগ বা শেয়ার করবে না)।

1. **TTS API:** `.env`-এ যে key আছে (ElevenLabs, Cartesia বা অন্য সমর্থিত API) তা দিয়ে চেষ্টা করো।
2. **API নেই বা কোটা শেষ:** Gemini TTS API (AI Studio key)।
3. **শেষ বিকল্প:** ব্রাউজারে AI Studio খুলে Gemini Pro Preview মডেল বেছে ভয়েস তৈরি। শুধু ব্রাউজার-নিয়ন্ত্রণের সুবিধা থাকলে; লগইন, ক্যাপচা বা UI বদলে আটকালে ব্যবহারকারীকে জানাও।
কোনো ধাপ ব্যর্থ হলে কারণ লিখে পরের ধাপে যাও; কোন পথে ভয়েস তৈরি হলো তা Report-এ লেখো।

## ২. Voice নির্বাচন
ভয়েস আর্টিস্টের নাম পেলে `voice_config.json`-এ বসাও। বিবেচনা: Class, বিষয়, বয়স, ভাষা, Teaching Style। Gender, বয়সের অনুভূতি, Tone (বন্ধুত্বপূর্ণ/শান্ত/আত্মবিশ্বাসী), গতি, আবেগ। **এক ভিডিওর মধ্যে অকারণে ভয়েস বদলাবে না।**
**কারও কণ্ঠ ব্যবহারে লিখিত অনুমতি ও বাণিজ্যিক লাইসেন্স লাগবে। ফ্রি প্ল্যানের বাণিজ্যিক ব্যবহারের শর্ত যাচাই করো।**

## ৩. Generation নিয়ম
- সম্ভব হলে **পুরো Script একবারে** জেনারেট করো (ভয়েসের সুর এক থাকে)।
- সীমা থাকলে বাক্যের সীমানায় ভাগ করো; প্রতিবার একই ভয়েস ও একই Style নির্দেশ দাও; জোড়ার জায়গায় Pause ও Loudness মেলাও।
- বড় কাজের আগে ছোট নমুনা শুনে বাংলা উচ্চারণ, সূত্র ও ইংরেজি Term যাচাই করো।
- একটা Tool ভালো না হলে বিকল্প পরীক্ষা করো। নাম দেখে সেরা ধরে নেবে না।

## ৪. Teacher-Style Narration
সহজ স্বাভাবিক বাংলা, প্রয়োজনীয় বিরতি, কঠিন অংশে ধীরে, গুরুত্বপূর্ণ শব্দে Emphasis, প্রশ্নে Questioning Tone, উদাহরণে বন্ধুত্বপূর্ণ সুর। একই Tone-এ আগাগোড়া নয়। বই পড়ে শোনানোর মতো নয়। অর্থ বদলাবে না, শুধু Delivery উন্নত করো।

## ৫. উচ্চারণ
যুক্তাক্ষর, তৎসম শব্দ, ইংরেজি Technical Term, গাণিতিক Symbol, বৈজ্ঞানিক পরিভাষা, নাম ও সাল। সূত্র যান্ত্রিকভাবে নয় ("এ প্লাস বি সমান সি")। সন্দেহ থাকলে যাচাই করো; অনুমানে ভুল উচ্চারণ তৈরি করবে না। কঠিন সূত্রের জন্য Pronunciation Guide বানাও।

## ৬. গতি ও Timing
- **KG–2:** ধীর ও কোমল · **3–5:** সহজ ও বন্ধুত্বপূর্ণ · **6–8:** মাঝারি · **9–10:** আত্মবিশ্বাসী · **11–12:** পরিণত ও নির্ভুল।
- **Voiceover-ই মূল ঘড়ি;** Visual তার সঙ্গে মিলবে।
- Whisper বা forced alignment দিয়ে **শব্দ-স্তরের Timestamp** বের করে `timing.json` বানাও; Animation ওই সময়ে বসবে।
- গতি বদলাতে হলে FFmpeg `atempo` দিয়ে **সর্বোচ্চ ±১০–১৫%**; এর বেশি করলে কণ্ঠ যান্ত্রিক শোনায়।
- Pause: Short, Explanation, Thinking, Question, Section, Important Point।

## ৭. Multi-Voice
প্রয়োজন হলে Narrator, প্রশ্নকারী, উদাহরণের কথোপকথন। শুধু Audio হিসেবে; কোনো Character বা Avatar নয়। প্রতিটি ভয়েস সহজে আলাদা চেনা যাবে। অকারণে Dialogue নয়।

## ৮. Audio Cleanup
Noise Reduction, Hum/Click Removal, Breath Control, De-essing, EQ, Compression, Loudness Normalization। বেশি Processing করে কৃত্রিম বা রোবটিক বানাবে না।

## ৯. Background Music ও SFX
- Music বাধ্যতামূলক নয়; Voiceover সবসময় মূল। কঠিন ব্যাখ্যা, সূত্র ও সংজ্ঞায় Music কমাও বা বন্ধ রাখো।
- **শুধু Copyright-safe বা লাইসেন্সপ্রাপ্ত Music;** লাইসেন্স তথ্য সংরক্ষণ করো (YouTube Monetization)।
- SFX শুধু শেখায় সাহায্য করলে (সূত্র প্রকাশ, সঠিক উত্তর, Diagram আঁকা, Transition)। হালকা ও বৈচিত্র্যময়; একই SFX অকারণে বারবার নয়।

## ১০. Mixing ও Mastering
Layer: Main Voice, Secondary Voice, Music, SFX, Ambient। Voiceover সবচেয়ে পরিষ্কার; লাউডনেস প্রায় **-16 থেকে -14 LUFS**; Clipping/Distortion নেই; হঠাৎ Volume বদল নেই; শুরু ও শেষে মসৃণ Transition।

## ১১. Audio QC
কোনো শব্দ বাদ বা ভুল উচ্চারিত নয়, Script-এর সঙ্গে মিল, অনাবশ্যক Silence নেই, গতি স্বাভাবিক, Music Voiceover ঢাকছে না, পুরো ভিডিওতে Consistency। সমস্যা পেলে সংশ্লিষ্ট অংশ পুনরায় তৈরি করো।

## ১২. Output
Final Voiceover (WAV/MP3), Voice Selection Report (কোন Fallback-এ তৈরি), Direction Notes, Pronunciation Guide, `timing.json`, Audio Layer Plan, Music ও SFX Plan, Mix Settings, Audio QC Report।
