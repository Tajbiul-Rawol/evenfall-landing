import { site } from "@/lib/site";
import { PlusIcon } from "./icons";
import { SectionHeading } from "./SectionHeading";

const faqs: { question: string; answer: React.ReactNode }[] = [
  {
    question: "When should I have it?",
    answer: "About 30 minutes before bed. Stir one scoop into a cup of warm water or milk.",
  },
  {
    question: "Does it contain caffeine or added sugar?",
    answer: "No. Evenfall is caffeine free with no added sugar. The sweetness comes from glycine and tart cherry.",
  },
  {
    question: "Can I change or cancel my subscription?",
    answer: "Yes. You can skip a delivery, change how often it arrives or cancel at any time.",
  },
  {
    question: "How much is shipping?",
    answer: "Free on orders over $120. Under that, shipping is worked out at checkout.",
  },
  {
    question: "Is Evenfall a real product?",
    answer:
      "No. Evenfall is a fictional brand made up for a portfolio demo. Nothing on this page is for sale, and nothing here is health advice.",
  },
  {
    question: "How was this page built?",
    answer: (
      <>
        With Next.js, TypeScript and Tailwind CSS, deployed on Vercel.{" "}
        <a href={site.repo} className="text-violet-200 underline underline-offset-4 hover:text-white">
          The code is on GitHub
        </a>
        .
      </>
    ),
  },
];

// Native <details> elements: they open and close without any JavaScript,
// and sharing a name means only one answer is open at a time.
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title">
      <div className="reveal mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:py-24 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading
          id="faq-title"
          eyebrow="FAQ"
          title="Questions,"
          accent="answered."
          intro="Anything else? In a real store, this is where the support email would go."
        />
        <div className="divide-y divide-white/10 border-y border-white/10">
          {faqs.map((faq) => (
            <details key={faq.question} name="faq" className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-medium text-white [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span
                  aria-hidden="true"
                  className="grid size-8 shrink-0 place-items-center rounded-full border border-white/10 text-zinc-300 transition group-open:rotate-45 group-open:border-violet-300/50 group-open:text-white"
                >
                  <PlusIcon className="size-4" />
                </span>
              </summary>
              <p className="pr-12 pb-6 leading-relaxed text-zinc-400">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
