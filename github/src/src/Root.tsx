import React from "react";
import { Composition } from "remotion";
import { HikayaTemplate } from "./HikayaTemplate";
import { episodeProps } from "./episodeProps";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="HikayaTemplate"
      component={HikayaTemplate}
      durationInFrames={episodeProps.scenes.length * 90}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={episodeProps}
    />
  );
};
