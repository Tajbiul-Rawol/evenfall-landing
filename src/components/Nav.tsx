import { Logo } from "./Logo";

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-night-950/70 backdrop-blur-xl">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#main" aria-label="Evenfall, back to top">
          <Logo />
        </a>
        <p className="hidden text-xs text-zinc-400 sm:block">Free shipping on orders over $120</p>
      </nav>
    </header>
  );
}
