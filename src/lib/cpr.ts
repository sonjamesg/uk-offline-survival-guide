export const CPR_BPMS = [100, 105, 110, 120] as const;
export type CprBpm = (typeof CPR_BPMS)[number];
export type CprMode = "hands" | "cycle";

export function beatIntervalMs(bpm: number) {
  return 60000 / bpm;
}

export function isCprBpm(value: number): value is CprBpm {
  return (CPR_BPMS as readonly number[]).includes(value);
}

export interface MetronomeClock {
  now: () => number;
  schedule: (fn: () => void, ms: number) => number;
  cancel: (id: number) => void;
}

export function startDriftFreeMetronome(
  bpm: number,
  onBeat: (beatIndex: number) => void,
  clock: MetronomeClock = {
    now: () => performance.now(),
    schedule: (fn, ms) => window.setTimeout(fn, ms),
    cancel: (id) => window.clearTimeout(id),
  },
) {
  const interval = beatIntervalMs(bpm);
  let stopped = false;
  let beat = 0;
  let timer = 0;
  const startAt = clock.now();

  const tick = () => {
    if (stopped) return;
    onBeat(beat);
    beat += 1;
    const target = startAt + beat * interval;
    timer = clock.schedule(tick, Math.max(0, target - clock.now()));
  };

  tick();

  return () => {
    stopped = true;
    clock.cancel(timer);
  };
}

export function plannedBeatTimes(bpm: number, beats: number) {
  const interval = beatIntervalMs(bpm);
  return Array.from({ length: beats }, (_, index) => index * interval);
}
