import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {
  AnimatedEmojiLibraryDemo,
  DiagramBuildDemo,
  GraphDrawDemo,
  HtmlInCanvasDemo,
  KineticTypographyDemo,
  LogoRevealDemo,
  MapRouteDrawDemo,
  MapLibreRouteDemo,
  KolkataDarjeelingMapDemo,
  NumberCounterDemo,
  ParticleBurstDemo,
  ShapeMorphDemo,
  PointerHighlightDemo,
  SmileEmojiDemo,
  StepRevealDemo,
  TextRevealDemo,
  WhiteboardStrokeDemo,
  VintageWaterCycleDemo,
  WatercolorMapDemo,
} from './motion-demos';

const demos = [
  {id: 'smile-emoji', component: SmileEmojiDemo},
  {id: 'animated-emoji-library', component: AnimatedEmojiLibraryDemo},
  {id: 'kinetic-typography', component: KineticTypographyDemo},
  {id: 'text-reveal', component: TextRevealDemo},
  {id: 'logo-reveal', component: LogoRevealDemo},
  {id: 'number-counter', component: NumberCounterDemo},
  {id: 'whiteboard-stroke', component: WhiteboardStrokeDemo},
  {id: 'graph-draw', component: GraphDrawDemo},
  {id: 'html-in-canvas', component: HtmlInCanvasDemo},
  {id: 'map-route-draw', component: MapRouteDrawDemo},
  {id: 'maplibre-route', component: MapLibreRouteDemo},
  {id: 'kolkata-darjeeling-map', component: KolkataDarjeelingMapDemo},
  {id: 'shape-morph', component: ShapeMorphDemo},
  {id: 'particle-burst', component: ParticleBurstDemo},
  {id: 'diagram-build', component: DiagramBuildDemo},
  {id: 'pointer-highlight', component: PointerHighlightDemo},
  {id: 'step-reveal', component: StepRevealDemo},
  {id: 'vintage-water-cycle', component: VintageWaterCycleDemo},
  {id: 'watercolor-map', component: WatercolorMapDemo},
];

export const AllMotionsDemo: React.FC = () => (
  <AbsoluteFill
    style={{
      backgroundColor: '#010B63'
    }}
  >
    {demos.map(({id, component: Demo}, index) => {
      const from = Math.floor((index * 900) / demos.length);
      const durationInFrames = Math.floor(((index + 1) * 900) / demos.length) - from;
      return (
      <Sequence key={id} from={from} durationInFrames={durationInFrames}>
        <Demo />
      </Sequence>
      );
    })}
  </AbsoluteFill>
);
