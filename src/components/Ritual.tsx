import { CRESCENT_PATH } from "./Logo";
import { SectionHeading } from "./SectionHeading";

type Phase = "crescent" | "half" | "full";

const steps: { time: string; title: string; text: string; phase: Phase }[] = [
  {
    time: "9:30 pm",
    title: "Mix",
    text: "Stir one scoop into warm water or milk. Wild berry, lightly sweet, no caffeine.",
    phase: "crescent",
  },
  {
    time: "10:00 pm",
    title: "Wind down",
    text: "Screens off, lights low. Let the evening slow down on purpose.",
    phase: "half",
  },
  {
    time: "6:30 am",
    title: "Wake ready",
    text: "Same time, same ritual. Small habits add up, night after night.",
    phase: "full",
  },
];

function MoonPhase({ phase }: { phase: Phase }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-11">
      <circle cx="12" cy="12" r="10" fill="#ffffff" fillOpacity="0.06" stroke="#ffffff" strokeOpacity="0.15" />
      {phase === "crescent" && <path d={CRESCENT_PATH} fill="#f3e2b3" />}
      {phase === "half" && <path d="M12 2a10 10 0 0 1 0 20z" fill="#f3e2b3" />}
      {phase === "full" && <circle cx="12" cy="12" r="10" fill="#f3e2b3" />}
    </svg>
  );
}

export function Ritual() {
  return (
    <section id="ritual" aria-labelledby="ritual-title">
      <div className="reveal mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <SectionHeading
          id="ritual-title"
          eyebrow="The ritual"
          title="Your evening,"
          accent="sorted."
          intro="Three small steps. No pills to swallow and nothing complicated to remember."
        />

        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="absolute top-[3.25rem] right-[12%] left-[12%] hidden h-px bg-linear-to-r from-violet-400/0 via-violet-300/40 to-amber-100/0 md:block"
          />
          <ol className="relative grid gap-5 md:grid-cols-3">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="rounded-3xl border border-white/10 bg-night-900/80 p-8 backdrop-blur-sm transition hover:border-white/20"
              >
                <div className="flex items-center justify-between">
                  <MoonPhase phase={step.phase} />
                  <span className="text-sm text-zinc-400 tabular-nums">{step.time}</span>
                </div>
                <h3 className="mt-8 font-display text-3xl text-white">
                  <span className="mr-3 align-middle text-sm font-sans text-violet-300 tabular-nums">
                    0{index + 1}
                  </span>
                  {step.title}
                </h3>
                <p className="mt-3 leading-relaxed text-zinc-400">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
