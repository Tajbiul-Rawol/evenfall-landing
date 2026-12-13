import { SectionHeading } from "./SectionHeading";

const ingredients = [
  { dose: "300 mg", name: "Magnesium bisglycinate", text: "A gentle form of magnesium, popular in evening routines." },
  { dose: "3 g", name: "Glycine", text: "An amino acid with a naturally sweet taste." },
  { dose: "480 mg", name: "Tart cherry extract", text: "Gives Evenfall its deep colour and wild berry flavour." },
  { dose: "200 mg", name: "L-theanine", text: "An amino acid found in tea leaves, without the caffeine." },
];

const comparison = [
  ["Magnesium", "300 mg", "100 mg"],
  ["Glycine", "3 g", "Not listed"],
  ["Tart cherry extract", "480 mg", "None"],
  ["L-theanine", "200 mg", "50 mg"],
  ["Added sugar", "0 g", "6 g"],
  ["Every dose on the label", "Yes", "Often hidden in a blend"],
];

export function Formula() {
  return (
    <section id="formula" aria-labelledby="formula-title" className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-[-20rem] -z-10 h-[40rem] w-[40rem] bg-[radial-gradient(closest-side,rgba(139,124,255,0.16),transparent)]"
      />
      <div className="reveal mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <SectionHeading
          id="formula-title"
          eyebrow="The formula"
          title="Every dose,"
          accent="on the label."
          intro="Four ingredients, clearly measured. No proprietary blends and no hidden amounts."
        />

        <ul className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {ingredients.map((ingredient) => (
            <li
              key={ingredient.name}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-linear-to-b from-white/[0.05] to-transparent p-5 transition hover:border-violet-300/40 sm:p-6"
            >
              <div
                aria-hidden="true"
                className="absolute -top-16 -right-16 size-40 rounded-full bg-violet-500/10 blur-2xl transition group-hover:bg-violet-500/25"
              />
              <p className="relative font-display text-4xl text-white sm:text-5xl">{ingredient.dose}</p>
              <h3 className="relative mt-6 font-medium text-white">{ingredient.name}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-zinc-400">{ingredient.text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-16 overflow-hidden rounded-3xl border border-white/10 bg-night-900/60">
          <table className="w-full text-left text-sm">
            <caption className="px-4 pt-6 text-left sm:px-6">
              <span className="block font-display text-3xl text-white">Compare the label</span>
              <span className="mt-1 block text-zinc-400">
                Evenfall next to a typical evening blend, per serving. Illustrative figures for this demo.
              </span>
            </caption>
            <thead>
              <tr className="border-b border-white/10 text-zinc-400">
                <th scope="col" className="px-4 pt-6 pb-4 font-medium sm:px-6">
                  Per serving
                </th>
                <th scope="col" className="bg-violet-300/[0.08] px-4 pt-6 pb-4 font-semibold text-white sm:px-6">
                  Evenfall
                </th>
                <th scope="col" className="px-4 pt-6 pb-4 font-medium sm:px-6">
                  Typical blend
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {comparison.map(([label, ours, theirs]) => (
                <tr key={label}>
                  <th scope="row" className="px-4 py-4 font-normal text-zinc-300 sm:px-6">
                    {label}
                  </th>
                  <td className="bg-violet-300/[0.08] px-4 py-4 font-medium text-white sm:px-6">{ours}</td>
                  <td className="px-4 py-4 text-zinc-400 sm:px-6">{theirs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
