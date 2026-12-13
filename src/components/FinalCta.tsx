import { Crescent } from "./Logo";
import { Starfield } from "./Starfield";

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title">
      <div className="reveal mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <div className="relative isolate overflow-hidden rounded-[2.5rem] border border-white/10 bg-night-900 px-6 py-16 text-center sm:px-16 sm:py-24">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_50%_0%,rgba(139,124,255,0.35),transparent)]"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <Starfield />
          </div>
          <Crescent className="mx-auto size-10 text-moon" />
          <h2 id="cta-title" className="mt-6 font-display text-5xl leading-none text-white sm:text-7xl">
            Tonight starts{" "}
            <em className="bg-linear-to-r from-violet-200 to-amber-100 bg-clip-text pr-2 text-transparent">here.</em>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-zinc-400">
            Launch pricing ends Sunday. Subscribe and save 20%, and skip or cancel anytime.
          </p>
          <a
            href="#shop"
            className="mt-9 inline-flex rounded-full bg-white px-8 py-4 text-sm font-semibold text-night-950 shadow-[0_0_48px_-8px_rgba(139,124,255,0.75)] transition hover:bg-violet-100"
          >
            Shop the launch
          </a>
        </div>
      </div>
    </section>
  );
}
