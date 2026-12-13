"use client";

import { useSyncExternalStore } from "react";

function subscribe(onTick: () => void) {
  const id = setInterval(onTick, 1000);
  return () => clearInterval(id);
}

const nowInSeconds = () => Math.floor(Date.now() / 1000);

// The demo offer ends at midnight at the end of this Sunday, so the timer never runs out.
function endOfWeek(now: number) {
  const date = new Date(now * 1000);
  const daysToMonday = (8 - date.getDay()) % 7 || 7;
  const end = new Date(date.getFullYear(), date.getMonth(), date.getDate() + daysToMonday);
  return Math.floor(end.getTime() / 1000);
}

const pad = (n: number) => String(n).padStart(2, "0");

export function LaunchTimer() {
  // On the server there is no clock (null), so the HTML shows dashes and the browser fills in the time.
  const now = useSyncExternalStore(subscribe, nowInSeconds, () => null);
  const left = now === null ? null : endOfWeek(now) - now;

  const units: [string, string][] = left === null
    ? [["--", "d"], ["--", "h"], ["--", "m"], ["--", "s"]]
    : [
        [String(Math.floor(left / 86400)), "d"],
        [pad(Math.floor((left % 86400) / 3600)), "h"],
        [pad(Math.floor((left % 3600) / 60)), "m"],
        [pad(left % 60), "s"],
      ];

  return (
    <div className="rounded-2xl border border-white/10 bg-night-900/70 px-5 py-3 shadow-2xl shadow-black/50 backdrop-blur-md">
      <p className="text-[11px] font-medium tracking-[0.2em] text-zinc-400 uppercase">Launch price ends in</p>
      <p className="mt-1 flex items-baseline gap-3 text-white tabular-nums" role="timer">
        {units.map(([value, unit]) => (
          <span key={unit}>
            <span className="text-2xl font-semibold">{value}</span>
            <span className="ml-0.5 text-xs text-zinc-400">{unit}</span>
          </span>
        ))}
      </p>
    </div>
  );
}
