import { LaunchTimer } from "./LaunchTimer";
import { ProductArt } from "./ProductArt";
import { Starfield } from "./Starfield";

const facts = ["Caffeine free", "0 g added sugar", "30 servings a jar"];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-[-18rem] left-1/2 h-[44rem] w-[64rem] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(139,124,255,0.28),transparent)]" />
        <div className="absolute top-[12rem] right-[-12rem] h-[34rem] w-[34rem] bg-[radial-gradient(closest-side,rgba(243,226,179,0.1),transparent)]" />
        <Starfield />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-night-950" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-14 pb-12 sm:pt-20 sm:pb-20 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:pt-20 lg:pb-28">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-300/10 px-3.5 py-1.5 text-xs font-medium tracking-[0.2em] text-violet-200 uppercase">
            <span className="size-1.5 rounded-full bg-violet-300 motion-safe:animate-pulse" />
            New · Night Recovery Formula
          </p>

          <h1
            id="hero-title"
            className="mt-7 font-display text-[4.25rem] leading-[0.92] tracking-tight text-white sm:text-8xl lg:text-[7.25rem]"
          >
            Your nightly{" "}
            <em className="bg-linear-to-r from-violet-200 via-fuchsia-200 to-amber-100 bg-clip-text pr-3 text-transparent">
              reset.
            </em>
          </h1>

          <p className="mt-7 max-w-md text-lg leading-relaxed text-zinc-400">
            A caffeine-free evening drink with magnesium, glycine and tart cherry. Mix one scoop, switch off, and
            wake up ready for tomorrow.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              id="hero-cta"
              href="#shop"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-night-950 shadow-[0_0_48px_-8px_rgba(139,124,255,0.75)] transition hover:bg-violet-100 sm:w-auto"
            >
              Shop the launch · save 20%
              <span aria-hidden="true" className="transition group-hover:translate-x-0.5">
                →
              </span>
            </a>
            <a
              href="#formula"
              className="w-full text-center text-sm font-medium text-zinc-300 underline-offset-8 hover:text-white hover:underline sm:w-auto"
            >
              See the formula
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-400">
            {facts.map((fact) => (
              <li key={fact} className="flex items-center gap-2">
                <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4 text-violet-300">
                  <path
                    d="M3.5 8.5l3 3 6-7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {fact}
              </li>
            ))}
          </ul>
        </div>

        <HeroArt />
      </div>
    </section>
  );
}

function HeroArt() {
  return (
    <div className="relative mx-auto w-full max-w-[34rem]">
      <div className="relative aspect-square w-full">
        <div
          aria-hidden="true"
          className="absolute inset-[10%] rounded-full bg-[radial-gradient(closest-side,rgba(139,124,255,0.5),rgba(139,124,255,0.08)_65%,transparent)]"
        />
        <div aria-hidden="true" className="orbit-ring absolute inset-[3%] rounded-full motion-safe:animate-orbit" />
        <div aria-hidden="true" className="absolute inset-[16%] rounded-full border border-white/[0.06]" />

        <div className="absolute inset-0 flex items-center justify-center motion-safe:animate-float">
          <ProductArt id="hero" className="h-[72%] w-auto drop-shadow-[0_40px_60px_rgba(80,60,200,0.35)]" />
        </div>

        <FloatingStat label="Magnesium" value="300 mg" className="top-[8%] left-0 sm:top-[18%]" />
        <FloatingStat
          label="Caffeine"
          value="None"
          className="top-[60%] right-0 [animation-delay:-4s] sm:top-[44%]"
        />
      </div>

      {/* Sits under the jar on phones and overlaps its base on larger screens */}
      <div className="relative -mt-6 flex justify-center sm:absolute sm:inset-x-0 sm:bottom-[1%] sm:mt-0">
        <LaunchTimer />
      </div>
    </div>
  );
}

function FloatingStat({ label, value, className }: { label: string; value: string; className: string }) {
  return (
    <div
      className={`absolute rounded-2xl border border-white/10 bg-white/[0.05] px-3 py-2 shadow-2xl shadow-black/40 backdrop-blur-md motion-safe:animate-float sm:px-4 sm:py-3 ${className}`}
    >
      <p className="text-[10px] tracking-[0.18em] text-zinc-400 uppercase sm:text-[11px]">{label}</p>
      <p className="mt-0.5 font-display text-xl text-white sm:text-2xl">{value}</p>
    </div>
  );
}
