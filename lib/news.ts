/** News posts shown on /news. Newest first. Each post has its own page under /news/<slug>. */
export type NewsPost = {
  slug: string;
  date: string; // display text, e.g. "November 2026"
  tag: string;
  title: string;
  teaser: string;
  image: string;
};

export const news: NewsPost[] = [
  {
    slug: "ai-penn-partnership",
    date: "30 November 2026",
    tag: "PARTNERSHIP",
    title: "Vienna, meet Philadelphia - our partnership with AI@Penn",
    teaser:
      "AI Society Vienna and AI@Penn at the University of Pennsylvania join forces: joint speaker sessions, a shared resource library and a transatlantic network for our members.",
    image: "/news/ai-penn-partnership.jpg",
  },
  {
    slug: "build-the-future-of-learning",
    date: "11 December 2026",
    tag: "HACKATHON",
    title: "Build the Future of Learning - our Lovable vibe coding hackathon",
    teaser:
      "11 December at WU, 16:00 - 19:30, teams of 3-4, limited places, no coding experience needed: build a tool that makes studying better with Lovable.",
    image: "/news/hackathon-poster.jpg",
  },
];
