import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { POSTMAN_SVG_INNER } from "./rigs/postmanSvg";

export type PostmanCharacterProps = {
  talking?: boolean;
  style?: React.CSSProperties;
};

export const PostmanCharacter: React.FC<PostmanCharacterProps> = ({
  talking = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const bob = Math.sin(t * 2.4) * 5;
  const tilt = talking ? Math.sin(t * 1.8) * 1.6 : 0;

  return (
    <svg
      viewBox="0 0 380 620"
      width="100%"
      height="100%"
      style={{
        display: "block",
        transform: `translateY(${bob}px) rotate(${tilt}deg)`,
        transformOrigin: "50% 85%",
        ...style,
      }}
      dangerouslySetInnerHTML={{ __html: POSTMAN_SVG_INNER }}
    />
  );
};
