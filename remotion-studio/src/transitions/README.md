# Transition Components for Agents

এই folder-এর প্রতিটি `.tsx` ফাইল একটি আলাদা, reusable Remotion Transition। কোনো video Scene বানানোর সময় আগে এখান থেকে প্রয়োজনীয় component import করো; demo code কপি করে duplicate implementation বানিও না।

## Available components

| Component | File | Use |
|---|---|---|
| `CutTransition` | `CutTransition.tsx` | তাৎক্ষণিক hard cut; transition-এর জন্য ১ frame রাখো। |
| `CrossfadeTransition` | `CrossfadeTransition.tsx` | দুটি full-frame Scene মসৃণভাবে dissolve করা। |
| `FadeThroughTransition` | `FadeThroughTransition.tsx` | Deep Navy board color হয়ে পরের Scene-এ যাওয়া। |
| `SlideTransition` | `SlideTransition.tsx` | outgoing Scene বামে, incoming ডান দিক থেকে আসে। |
| `MorphTransition` | `MorphTransition.tsx` | একই shared shape-এর size ও corner বদলানো; unrelated Scene morph কোরো না। |
| `CameraMoveTransition` | `CameraMoveTransition.tsx` | related board view-এ ধীর zoom/pan। |
| `WhiteboardClearTransition` | `WhiteboardClearTransition.tsx` | পুরোনো board মুছে পরের board reveal করা। |
| `DiagramToDiagramTransition` | `DiagramToDiagramTransition.tsx` | related diagram-এ left-to-right reveal। |

`index.ts` সব named component ও props type এক জায়গা থেকে export করে।

## Import and use

```tsx
import {CrossfadeTransition} from '../transitions';

<Sequence from={transitionStart} durationInFrames={18}>
  <CrossfadeTransition
    from={<OutgoingScene />}
    to={<IncomingScene />}
    durationInFrames={18}
  />
</Sequence>
```

## Agent rules

- `from` এবং `to` Scene-কে একই output frame size/aspect ratio-র full-frame visual হিসেবে দাও।
- Transition duration `durationInFrames`-এ দাও এবং Voiceover/Scene timing-এর সঙ্গে মিলাও। কোনো duration নির্বিচারে সব project-এ বসাবে না।
- `CutTransition` শুধু `from` ও `to` নেয়; এটি one-frame `Sequence`-এর ভেতরে ব্যবহার করো।
- `MorphTransition` `from`/`to` Scene নেয় না; এটি এক shared geometric object morph করে। Scene continuity না থাকলে Crossfade বা Cut বেছে নাও।
- `src/demos/`-এর matching demo দেখো example হিসেবে; demo composition সরাসরি Final Video ভেবো না।
- নতুন Transition যোগ করলে আলাদা নামের `.tsx` implementation, props type, demo, export এবং এই তালিকায় entry দাও।
