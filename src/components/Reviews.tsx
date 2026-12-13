"use client";

import { useState } from "react";
import { TOPICS, averageRating, ratingBreakdown, reviews, type Topic } from "@/lib/reviews";
import { RatingStars } from "./RatingStars";
import { SectionHeading } from "./SectionHeading";

const filters: (Topic | "All")[] = ["All", ...TOPICS];

export function Reviews() {
  const [topic, setTopic] = useState<Topic | "All">("All");
  const shown = topic === "All" ? reviews : reviews.filter((review) => review.topic === topic);
  const average = averageRating(reviews);

  return (
    <section id="reviews" aria-labelledby="reviews-title">
      <div className="reveal mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <SectionHeading
          id="reviews-title"
          eyebrow="Reviews"
          title="What early testers"
          accent="say."
          intro="Sample reviews written for this demo. In a real store they would come from a reviews app."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[18rem_1fr] lg:gap-10">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 lg:self-start">
            <p className="font-display text-7xl leading-none text-white">{average}</p>
            <RatingStars value={average} className="mt-3" />
            <p className="mt-2 text-sm text-zinc-400">Average of {reviews.length} sample reviews</p>
            <ul className="mt-6 space-y-2">
              {ratingBreakdown(reviews).map((row) => (
                <li key={row.stars} className="flex items-center gap-3 text-sm">
                  <span className="w-12 text-zinc-400 tabular-nums">
                    {row.stars} star{row.stars === 1 ? "" : "s"}
                  </span>
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                    <span className="block h-full rounded-full bg-moon" style={{ width: `${row.percent}%` }} />
                  </span>
                  <span className="w-10 text-right text-zinc-400 tabular-nums">{row.percent}%</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <div role="group" aria-label="Filter reviews by topic" className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={topic === filter}
                  onClick={() => setTopic(filter)}
                  className="rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-300 transition hover:border-white/25 aria-pressed:border-violet-300/60 aria-pressed:bg-violet-300/10 aria-pressed:text-white"
                >
                  {filter}
                </button>
              ))}
            </div>

            <p className="sr-only" aria-live="polite">
              Showing {shown.length} {topic === "All" ? "" : `${topic.toLowerCase()} `}reviews
            </p>

            {/* A swipeable row on phones, a two-column grid on larger screens */}
            <ul
              aria-label="Sample reviews"
              tabIndex={0}
              className="-mx-6 mt-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0"
            >
              {shown.map((review) => (
                <li
                  key={review.name}
                  className="flex w-[85%] shrink-0 snap-start flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:w-auto"
                >
                  <RatingStars value={review.rating} />
                  <h3 className="mt-4 font-medium text-white">{review.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">{review.text}</p>
                  <p className="mt-5 flex items-center justify-between gap-3 text-xs">
                    <span className="text-zinc-200">{review.name}</span>
                    <span className="text-zinc-400">{review.pack}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
