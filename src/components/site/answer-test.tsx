import { useState } from "react";

const RUNS = 20;

function choose(n: number, k: number) {
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
  return r;
}

/** Two-sided Fisher's exact test for two sets of 20 answers. */
export function chanceOfLuck(before: number, after: number) {
  const k = before + after;
  const f = (x: number) => (choose(RUNS, x) * choose(RUNS, k - x)) / choose(RUNS * 2, k);
  const seen = f(before);
  let p = 0;
  for (let x = Math.max(0, k - RUNS); x <= Math.min(RUNS, k); x++) if (f(x) <= seen * (1 + 1e-9)) p += f(x);
  return Math.min(1, p);
}

function verdict(before: number, after: number) {
  if (before === after) return { real: false, text: "No change. Keep going and test again next month." };
  const real = chanceOfLuck(before, after) < 0.05;
  const up = after > before;
  if (real)
    return {
      real,
      text: up
        ? "Probably a real improvement. A jump this big is unlikely to be luck."
        : "Probably a real drop. Check what changed on your site, your listings and your reviews.",
    };
  if (!up) return { real, text: "Could be luck. A drop this small happens between two tests with nothing changed." };
  let need = after;
  while (need <= RUNS && chanceOfLuck(before, need) >= 0.05) need++;
  return {
    real,
    text:
      need <= RUNS
        ? `Could be luck. Starting from ${before}, you'd want ${need} or more before calling it real.`
        : "Could be luck. You're already named so often that 20 answers can't prove a rise.",
  };
}

function Slider({ id, label, value, onChange }: { id: string; label: string; value: number; onChange: (n: number) => void }) {
  return (
    <div>
      <label htmlFor={id} className="flex items-baseline justify-between gap-4 text-sm font-medium text-foreground">
        {label}
        <span className="font-display text-2xl font-extrabold tabular-nums">
          {value}
          <span className="text-sm font-medium text-muted-foreground"> / {RUNS}</span>
        </span>
      </label>
      <input
        id={id}
        type="range"
        min={0}
        max={RUNS}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 h-6 w-full cursor-pointer accent-[var(--g-blue)]"
      />
    </div>
  );
}

/** Tells a reader whether the change between two 20-answer tests is more than luck. */
export function AnswerTest() {
  const [before, setBefore] = useState(4);
  const [after, setAfter] = useState(7);
  const v = verdict(before, after);
  return (
    <div className="mt-6 rounded-2xl border border-border bg-paper-deep p-5 sm:p-7">
      <p className="font-display text-lg font-extrabold">Is your change real?</p>
      <p className="mt-1 text-sm text-muted-foreground">Move the sliders to the number of answers that named you.</p>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 sm:gap-10">
        <Slider id="answers-before" label="First test" value={before} onChange={setBefore} />
        <Slider id="answers-after" label="Latest test" value={after} onChange={setAfter} />
      </div>
      <p
        aria-live="polite"
        className={`mt-6 rounded-xl border bg-background px-4 py-3 font-medium text-foreground ${v.real ? "border-g-blue" : "border-border"}`}
      >
        {v.text}
      </p>
    </div>
  );
}
