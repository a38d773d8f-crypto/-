export type Scene = {
  text: string;
};

export const episodeProps = {
  scenes: [
    { text: "لا تسيء الظن" },
    { text: "صاحبك تأخر عليك" },
  ] as Scene[],
};

export type EpisodeProps = typeof episodeProps;
