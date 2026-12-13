export type Topic = "Taste" | "Routine" | "Value";

export type Review = {
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  title: string;
  text: string;
  topic: Topic;
  pack: string;
};

export const TOPICS: Topic[] = ["Taste", "Routine", "Value"];

// Sample content written for this demo. These are not real customers.
export const reviews: Review[] = [
  {
    name: "Mia K.",
    rating: 5,
    title: "Tastes like a treat",
    text: "Warm, berry-ish and not too sweet. Making a cup has become my signal that the day is done.",
    topic: "Taste",
    pack: "2 jars · subscription",
  },
  {
    name: "Daniel R.",
    rating: 5,
    title: "Easy to stick with",
    text: "One scoop, no pills. I make it while the kettle boils, and that's my cue to put the phone away.",
    topic: "Routine",
    pack: "1 jar",
  },
  {
    name: "Priya S.",
    rating: 4,
    title: "Great, but I'd love sachets",
    text: "Love the flavour. I'd happily buy travel sachets for work trips if they made them.",
    topic: "Taste",
    pack: "3 jars · subscription",
  },
  {
    name: "Tom W.",
    rating: 5,
    title: "Worth it on subscription",
    text: "The 3-jar subscription works out cheaper per cup than my old evening tea habit.",
    topic: "Value",
    pack: "3 jars · subscription",
  },
  {
    name: "Aisha N.",
    rating: 5,
    title: "A label I can actually read",
    text: "I like knowing exactly what's in each scoop. Every amount is right there on the jar.",
    topic: "Routine",
    pack: "2 jars · subscription",
  },
  {
    name: "Lachlan B.",
    rating: 4,
    title: "Better value in a pack",
    text: "One jar felt pricey, but the price per serving in the bigger pack is fair.",
    topic: "Value",
    pack: "3 jars",
  },
];

export function averageRating(list: Review[]): number {
  const total = list.reduce((sum, review) => sum + review.rating, 0);
  return Math.round((total / list.length) * 10) / 10;
}

export function ratingBreakdown(list: Review[]): { stars: number; percent: number }[] {
  return [5, 4, 3, 2, 1].map((stars) => ({
    stars,
    percent: Math.round((list.filter((review) => review.rating === stars).length / list.length) * 100),
  }));
}
