import { Logo } from "./Logo";
import { CartButton } from "./shop/CartButton";

export const pageLinks: [string, string][] = [
  ["#ritual", "Ritual"],
  ["#formula", "Formula"],
  ["#reviews", "Reviews"],
  ["#faq", "FAQ"],
];

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-night-950/70 backdrop-blur-xl">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6">
        <a href="#main" aria-label="Evenfall, back to top">
          <Logo />
        </a>
        <ul className="hidden items-center gap-8 text-sm text-zinc-300 md:flex">
          {pageLinks.map(([href, label]) => (
            <li key={href}>
              <a href={href} className="transition hover:text-white">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <a
            href="#shop"
            className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-night-950 transition hover:bg-violet-100"
          >
            Shop
          </a>
          <CartButton />
        </div>
      </nav>
    </header>
  );
}
