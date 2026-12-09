# Transition Demos for Agents

প্রতিটি `*Demo.tsx` একটি Transition-এর named Remotion preview। এগুলো Agent-কে visual behavior ও props pattern দেখায়। Reusable production logic থাকবে `src/transitions/`-এ; demo-র ভেতর থেকে Transition implementation কপি করে নতুন logic বানিও না।

| Demo file | Composition name | Demonstrates |
|---|---|---|
| `CutDemo.tsx` | `CutDemo` | Direct cut |
| `CrossfadeDemo.tsx` | `CrossfadeDemo` | Scene dissolve |
| `FadeThroughDemo.tsx` | `FadeThroughDemo` | Fade through navy |
| `SlideDemo.tsx` | `SlideDemo` | Slide/push |
| `MorphDemo.tsx` | `MorphDemo` | Shared shape morph |
| `CameraMoveDemo.tsx` | `CameraMoveDemo` | Gentle pan/zoom |
| `WhiteboardClearDemo.tsx` | `WhiteboardClearDemo` | Erase and reveal |
| `DiagramToDiagramDemo.tsx` | `DiagramToDiagramDemo` | Related diagram reveal |

একটি demo Studio-তে আলাদা করে preview করতে sidebar থেকে তার Composition name বেছে নাও। সবগুলো ক্রমানুসারে দেখতে `AllTransitions30s` বেছে নাও। এটি Agent reference/demo reel; প্রকৃত lesson-এর Script, Voiceover ও Scene-এ ব্যবহার করতে হলে সেগুলোর timing অনুযায়ী আলাদা composition তৈরি করো।
