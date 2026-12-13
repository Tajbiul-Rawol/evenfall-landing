// Vercel sets VERCEL_PROJECT_PRODUCTION_URL (for example "evenfall-landing.vercel.app").
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Evenfall",
  url: productionHost ? `https://${productionHost}` : "http://localhost:3000",
  author: "Ahmed Tajbiul Rawol",
  repo: "https://github.com/Tajbiul-Rawol/evenfall-landing",
  description:
    "Portfolio demo: a launch page for Evenfall Night Recovery, a fictional evening drink mix. Built with Next.js, TypeScript and Tailwind CSS.",
};
