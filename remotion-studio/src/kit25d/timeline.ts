/**
 * Cue sheet: spoken-phrase start times in seconds, produced by forced
 * alignment (WhisperX etc.) and stored as JSON next to the voiceover, e.g.
 * 07_AUDIO/timing.json → {"co2_enters": 16.55, "light": 19.76}.
 *
 * Never hardcode scene timings as raw frame numbers in components; read them
 * through cue() so a re-recorded voiceover only needs a new JSON file.
 */
export type CueSheet = Record<string, number>;

export const makeCues = (sheet: CueSheet, fps: number) => {
  const cue = (id: string, offsetSeconds = 0): number => {
    if (!(id in sheet)) throw new Error(`kit25d: cue "${id}" is missing from the timing sheet.`);
    return Math.round((sheet[id] + offsetSeconds) * fps);
  };
  return {cue};
};
