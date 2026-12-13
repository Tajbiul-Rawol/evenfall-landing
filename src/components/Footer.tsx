import { site } from "@/lib/site";
import { Logo } from "./Logo";
import { pageLinks } from "./Nav";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06]">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-400">
            A fictional evening drink mix, made up for a portfolio demo.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-medium text-white">On this page</h2>
          <ul className="mt-4 space-y-2 text-sm text-zinc-400">
            {[["#shop", "Shop"], ...pageLinks].map(([href, label]) => (
              <li key={href}>
                <a href={href} className="transition hover:text-white">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-medium text-white">About this demo</h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400">
            Built by {site.author} with Next.js, TypeScript and Tailwind CSS, and deployed on Vercel.
          </p>
          <a
            href={site.repo}
            className="mt-3 inline-block text-sm text-violet-200 underline-offset-4 hover:text-white hover:underline"
          >
            View the code on GitHub
          </a>
        </div>
      </div>
      <p className="border-t border-white/[0.06] px-6 py-6 text-center text-xs text-zinc-400">
        Evenfall is not a real brand. Nothing on this page is for sale or is health advice.
      </p>
    </footer>
  );
}
