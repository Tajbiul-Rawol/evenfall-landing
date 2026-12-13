import { site } from "@/lib/site";

export function AnnouncementBar() {
  return (
    <div className="border-b border-white/5 bg-linear-to-r from-violet-500/10 via-night-900 to-amber-200/10 px-4 py-2 text-center text-xs text-zinc-300">
      <span className="font-semibold text-white">Portfolio demo.</span> Evenfall is a fictional brand and
      nothing is for sale.{" "}
      <a
        href={site.repo}
        className="whitespace-nowrap underline decoration-violet-300/60 underline-offset-4 hover:text-white"
      >
        View the code
      </a>
    </div>
  );
}
