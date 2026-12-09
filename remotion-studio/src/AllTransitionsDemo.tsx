import React from 'react';
import {AbsoluteFill, Sequence, Interactive, Track} from 'remotion';
import {
  CameraMoveDemo,
  CrossfadeDemo,
  CutDemo,
  DiagramToDiagramDemo,
  FadeThroughDemo,
  MorphDemo,
  SlideDemo,
  WhiteboardClearDemo,
} from './demos';
import type {NamedDemoProps} from './demos/DemoParts';

type DemoComponent = React.ComponentType<NamedDemoProps>;
type DemoItem = {id: string; component: DemoComponent; durationInFrames: number};

const demos: DemoItem[] = [
  {id: 'cut', component: CutDemo, durationInFrames: 112},
  {id: 'crossfade', component: CrossfadeDemo, durationInFrames: 112},
  {id: 'fade-through', component: FadeThroughDemo, durationInFrames: 112},
  {id: 'slide', component: SlideDemo, durationInFrames: 112},
  {id: 'morph', component: MorphDemo, durationInFrames: 113},
  {id: 'camera-move', component: CameraMoveDemo, durationInFrames: 113},
  {id: 'whiteboard-clear', component: WhiteboardClearDemo, durationInFrames: 113},
  {id: 'diagram-to-diagram', component: DiagramToDiagramDemo, durationInFrames: 113},
];

const getStartFrame = (index: number) =>
  demos.slice(0, index).reduce((total, demo) => total + demo.durationInFrames, 0);

export const AllTransitionsDemo: React.FC = () => (
  <>
    <AbsoluteFill style={{backgroundColor: '#010B63'}}>
      {demos.map(({id, component: Demo, durationInFrames}, index) => (
        <Sequence
          key={id}
          from={getStartFrame(index)}
          durationInFrames={durationInFrames}
        >
          <Demo durationInFrames={durationInFrames} />
        </Sequence>
      ))}
    </AbsoluteFill>
    <Track name="Text">
      <Interactive.Div
        name="Text"
        style={{
          position: 'absolute',
          translate: '880.6px 0px',
          fontFamily: 'sans-serif',
          fontSize: 54,
          color: 'white'
        }}
        durationInFrames={532}
      >TEXT TESXT</Interactive.Div>
      <Interactive.Div
        name="Text"
        style={{
          position: 'absolute',
          translate: '885.3px 16.8px',
          fontFamily: 'sans-serif',
          fontSize: 54,
          color: 'white'
        }}
        from={532}
        trimBefore={532}
      >TEXT TESXT</Interactive.Div>
    </Track>
  </>
);
