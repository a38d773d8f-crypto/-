import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { EpisodeProps } from "./episodeProps";

const SCENE_FRAMES = 90; // 3 ثوانٍ لكل مشهد

const Word: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({ frame, fps, config: { damping: 200 } });
  const scale = interpolate(progress, [0, 1], [0.6, 1]);

  return (
    <div
      style={{
        transform: `scale(${scale})`,
        opacity: progress,
        background: "#141414",
        color: "#ffffff",
        padding: "18px 30px",
        borderRadius: 12,
        fontSize: 84,
        fontWeight: 700,
        fontFamily: "Arial, sans-serif",
        direction: "rtl",
      }}
    >
      {text}
    </div>
  );
};

export const HikayaTemplate: React.FC<EpisodeProps> = ({ scenes }) => {
  return (
    <AbsoluteFill
      style={{
        background: "#165cbe",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {scenes.map((scene, i) => (
        <Sequence key={i} from={i * SCENE_FRAMES} durationInFrames={SCENE_FRAMES}>
          <AbsoluteFill
            style={{ justifyContent: "center", alignItems: "center" }}
          >
            <Word text={scene.text} />
          </AbsoluteFill>
        </Sequence>
      ))}

      <div
        style={{
          position: "absolute",
          bottom: 60,
          left: 40,
          color: "#c8dcff",
          fontSize: 36,
          fontFamily: "Arial, sans-serif",
        }}
      >
        AI-generated
      </div>
    </AbsoluteFill>
  );
};
