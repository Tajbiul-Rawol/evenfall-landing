const STAR = "M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 15l-5.2 2.7 1-5.9L1.5 7.7l5.9-.8L10 1.5z";

function Star({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={className}>
      <path d={STAR} fill="currentColor" />
    </svg>
  );
}

// Shows partial stars too: 4.7 fills the fifth star 70% of the way.
export function RatingStars({ value, className = "" }: { value: number; className?: string }) {
  return (
    <span role="img" aria-label={`${value} out of 5 stars`} className={`flex items-center gap-0.5 ${className}`}>
      {[1, 2, 3, 4, 5].map((position) => {
        const fill = Math.max(0, Math.min(1, value - (position - 1)));
        return (
          <span key={position} className="relative size-4">
            <Star className="absolute inset-0 size-4 text-white/15" />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <Star className="size-4 text-moon" />
            </span>
          </span>
        );
      })}
    </span>
  );
}
