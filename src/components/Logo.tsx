// A crescent moon: the outer circle minus an offset inner circle.
export const CRESCENT_PATH = "M12.13 2A10 10 0 1 0 21.63 14.68A8 8 0 1 1 12.13 2Z";

export function Crescent({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d={CRESCENT_PATH} fill="currentColor" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5 text-white">
      <Crescent className="size-5 text-moon" />
      <span className="text-[13px] font-semibold tracking-[0.38em]">EVENFALL</span>
    </span>
  );
}
