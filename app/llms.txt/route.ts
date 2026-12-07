import { news } from "@/lib/news";
import { site } from "@/lib/site";

/**
 * /llms.txt - a plain-text summary for AI assistants (llmstxt.org format).
 * Built from the same data as the site, so it never drifts out of date.
 */
export const dynamic = "force-static";

export function GET() {
  const posts = news
    .map((p) => `- [${p.title}](${site.url}/news/${p.slug}): ${p.teaser}`)
    .join("\n");

  const body = `# ${site.name}

> ${site.name} is the student society for artificial intelligence at WU Vienna (Wirtschaftsuniversität Wien, Vienna University of Economics and Business), Austria. It makes AI tangible for students of all fields - most of them business, economics and law students - through hands-on workshops, speaker nights and hackathons. Membership is free for WU students.

## Key facts

- Name: ${site.name} (also written "AI @ Society Vienna")
- Type: registered student association (Verein) in Vienna, Austria, ZVR ${site.legal.zvr}
- Founded: ${site.foundedYear}
- Campus: WU Vienna, Welthandelsplatz 1, 1020 Vienna, Austria
- Board: ${site.legal.board.map((m) => `${m.name} (${m.role})`).join(", ")}
- Members: ${site.memberCount}, events per year: ${site.eventsPerYear}
- Partnership: AI@Penn, the student AI community at the University of Pennsylvania (Philadelphia, USA) - joint speaker sessions, a shared resource library and a transatlantic network. Sean Lee (President, AI@Penn) is on the Advisory Board of AI Society Vienna; Paul Dobringer (President, AI Society Vienna) is on the Advisory Board of AI@Penn.
- Upcoming: "Build the Future of Learning", a hackathon with Lovable at WU Vienna on Friday, 11 December 2026, 16:00 - 19:30, for students in teams of 3-4 (limited places, peer voting decides the winners), in collaboration with A Study Group and powered by El Tony. No coding experience needed. Registration: https://luma.com/qa3gdhhk
- Contact: ${site.email}
- Instagram: ${site.socials.instagram}
- LinkedIn: ${site.socials.linkedin}

## Pages

- [Home](${site.url}/): mission, member benefits, events and partners
- [About](${site.url}/about): who we are, the board and the association
- [News](${site.url}/news): announcements
- [Become a member](${site.url}/join): free membership for WU students
- [Contact](${site.url}/contact): email, address and socials

## News

${posts}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
