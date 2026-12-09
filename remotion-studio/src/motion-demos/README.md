# Motion Demos for Agents

প্রতিটি `*Demo.tsx` হলো motion implementation-এর visual reference এবং Remotion Studio composition। প্রতিটি Demo আলাদা Studio composition। `AllMotions30s`-এ ১৯টি Demo মিলিয়ে মোট ৩০ সেকেন্ডে দেখায়।

| Demo file | Studio composition | Motion |
|---|---|---|
| `emoji/SmileEmojiDemo.tsx` | `SmileEmojiDemo` | Happy/smile |
| `emoji/ThinkingFaceEmojiDemo.tsx` | `ThinkingFaceEmojiDemo` | Thinking face |
| `emoji/StarStruckEmojiDemo.tsx` | `StarStruckEmojiDemo` | Star struck / wow |
| `emoji/PartyingFaceEmojiDemo.tsx` | `PartyingFaceEmojiDemo` | Party face |
| `emoji/FireEmojiDemo.tsx` | `FireEmojiDemo` | Fire |
| `emoji/SparklesEmojiDemo.tsx` | `SparklesEmojiDemo` | Sparkles |
| `emoji/RedHeartEmojiDemo.tsx` | `RedHeartEmojiDemo` | Red heart |
| `emoji/ThumbsUpEmojiDemo.tsx` | `ThumbsUpEmojiDemo` | Thumbs up |
| `emoji/ThumbsDownEmojiDemo.tsx` | `ThumbsDownEmojiDemo` | Thumbs down |
| `emoji/RaisingHandsEmojiDemo.tsx` | `RaisingHandsEmojiDemo` | Raising hands |
| `emoji/IndexFingerEmojiDemo.tsx` | `IndexFingerEmojiDemo` | Pointing finger |
| `emoji/LightBulbEmojiDemo.tsx` | `LightBulbEmojiDemo` | Original animated SVG bulb |
| `emoji/RocketEmojiDemo.tsx` | `RocketEmojiDemo` | Rocket |
| `emoji/CheckMarkEmojiDemo.tsx` | `CheckMarkEmojiDemo` | Check mark |
| `emoji/ClapEmojiDemo.tsx` | `ClapEmojiDemo` | Clap |
| `emoji/FoldedHandsEmojiDemo.tsx` | `FoldedHandsEmojiDemo` | Folded hands / thanks |
| `AnimatedEmojiLibraryDemo.tsx` | `AnimatedEmojiLibraryDemo` | 15 animated emoji video + 1 original animated SVG light bulb overview grid |
| `KineticTypographyDemo.tsx` | `KineticTypographyDemo` | Bengali kinetic text reveal |
| `TextRevealDemo.tsx` | `TextRevealDemo` | Bengali text clip reveal |
| `LogoRevealDemo.tsx` | `LogoRevealDemo` | Spring logo/wordmark reveal |
| `NumberCounterDemo.tsx` | `NumberCounterDemo` | Animated stat count-up |
| `WhiteboardStrokeDemo.tsx` | `WhiteboardStrokeDemo` | Whiteboard path draw |
| `GraphDrawDemo.tsx` | `GraphDrawDemo` | Graph axes ও plot reveal |
| `HtmlInCanvasDemo.tsx` | `HtmlInCanvasDemo` | HTML card rendered through canvas with CRT scan effect |
| `maps/MapRouteDrawDemo.tsx` | `MapRouteDrawDemo` | Schematic route draw |
| `maps/MapLibreRouteDemo.tsx` | `MapLibreRouteDemo` | MapLibre basemap-এ ঢাকা–চট্টগ্রাম great-circle route; Turf length/progress |
| `maps/KolkataDarjeelingMapDemo.tsx` | `KolkataDarjeelingMapDemo` | কলকাতা–দার্জিলিং illustrative corridor, named waypoints ও Bengali travel-card overlay |
| `maps/WatercolorMapDemo.tsx` | `WatercolorMapDemo` | Cooper Hewitt-hosted Stamen watercolor tiles ও animated route |
| `ShapeMorphDemo.tsx` | `ShapeMorphDemo` | Rounded square/circle morph |
| `ParticleBurstDemo.tsx` | `ParticleBurstDemo` | Center particle burst |
| `DiagramBuildDemo.tsx` | `DiagramBuildDemo` | Process diagram build |
| `PointerHighlightDemo.tsx` | `PointerHighlightDemo` | Pointer ও highlight movement |
| `StepRevealDemo.tsx` | `StepRevealDemo` | Worked solution step reveal |
| `VintageWaterCycleDemo.tsx` | `VintageWaterCycleDemo` | Original Bengali water-cycle lesson graphic with a vintage film treatment via HtmlInCanvas |

`VintageWaterCycleDemo` ৯ সেকেন্ডের Studio composition, তাই তিনটি জলচক্রের পর্যায়ই দেখা যায়। এর vintage treatment-এ হালকা gate weave, faded/split-tone print, edge color fringing, breathing dual light leaks, animated grain, occasional dust/scratches, exposure flicker ও vignette আছে। শিক্ষার লেখা ও প্রধান diagram যাতে স্পষ্ট থাকে, effect-এর intensity কম রাখা হয়েছে; পেছনের scenic layer blur করা, foreground card ও diagram sharp। Demo-র বাংলা typography-তে Google Fonts-এর Tiro Bangla ব্যবহার করা হয়। Font ও SIL Open Font License 1.1 কপি `assets/fonts/` এবং Studio loading-এর জন্য `public/fonts/`-এ রাখা হয়েছে।

`MapLibreRouteDemo` একটি ১০-সেকেন্ডের WebGL map preview; base style ও tiles অনলাইনে MapLibre Demo Tiles থেকে আসে, তাই internet connection দরকার। `KolkataDarjeelingMapDemo`-ও একই map motion ব্যবহার করে এবং ১০ সেকেন্ডে কলকাতা–শিলিগুড়ি–কার্শিয়াং–দার্জিলিং illustrative corridor দেখায়। Route points যাচাইকৃত road/rail path নয়। Final render-এ WebGL/GPU লাগবে; `--gl=angle --concurrency=1` দিয়ে render করো। Basemap rights/attribution যাচাই না হওয়া পর্যন্ত demo-টিকে style reference হিসেবে ধরো, Final video-তে map tile ব্যবহার কোরো না। Template notes: `assets/templates/remotion/kolkata-darjeeling-watercolor-map/README.md`.

Studio sidebar থেকে আলাদা Demo composition বেছে নাও অথবা `AllMotions30s` চালাও। এগুলো Agent reference, পূর্ণ lesson content নয়।
