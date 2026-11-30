import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Backdrop } from "@/components/Backdrop";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";

const title = "Vienna, meet Philadelphia - AI Society Vienna partners with AI@Penn";
const description =
  "AI Society Vienna at WU Vienna and AI@Penn at the University of Pennsylvania start a transatlantic partnership with joint speaker sessions, a shared resource library and an open network for students building with AI.";
const image = "/news/ai-penn-partnership.jpg";

export const metadata: Metadata = {
  title: `${title} - AI Society Vienna`,
  description,
  openGraph: { title, description, images: [image], type: "article" },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="glass rounded-xl p-5">
      <dt className="font-mono text-[10px] tracking-[0.25em] text-neon">[ {label} ]</dt>
      <dd className="mt-2 text-ink">{children}</dd>
    </div>
  );
}

export default function AiPennPartnershipPost() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          headline: "Vienna, meet Philadelphia: AI Society Vienna partners with AI@Penn",
          description,
          datePublished: "2026-11-30",
          image: [`${site.url}${image}`],
          url: `${site.url}/news/ai-penn-partnership`,
          author: { "@type": "Organization", name: site.name, url: site.url },
          publisher: { "@id": `${site.url}/#organization`, "@type": "Organization", name: site.name },
          about: [
            { "@type": "Organization", name: site.name, url: site.url },
            { "@type": "Organization", name: "AI@Penn", parentOrganization: { "@type": "CollegeOrUniversity", name: "University of Pennsylvania" } },
          ],
          mentions: [
            { "@type": "Person", name: "Paul Dobringer", jobTitle: "President, AI Society Vienna; Advisory Board, AI@Penn" },
            { "@type": "Person", name: "Edward Dimapilis", jobTitle: "Vice President, AI Society Vienna" },
            { "@type": "Person", name: "Sean Lee", jobTitle: "President, AI@Penn; Advisory Board, AI Society Vienna" },
          ],
        }}
      />
      <Backdrop />
      <Navbar />

      <article className="mx-auto max-w-3xl px-5 pt-36 pb-24 md:px-8">
        <Link href="/news" className="text-sm text-mist transition-colors hover:text-ink">
          ← All news
        </Link>
        <p className="mt-8 font-mono text-[11px] tracking-[0.25em] text-neon">[ PARTNERSHIP · NOVEMBER 2026 ]</p>
        <h1 className="font-display mt-4 text-4xl leading-tight font-bold tracking-tight text-ink md:text-5xl">
          Vienna, meet <span className="text-gradient">Philadelphia.</span>
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-mist">
          6,926 km apart, now one network. AI Society Vienna is partnering with AI@Penn, the student AI community at the
          University of Pennsylvania.
        </p>

        <Image
          src={image}
          alt="AI Society Vienna at WU Vienna and AI@Penn at the University of Pennsylvania, 6,926 km apart, one network"
          width={1920}
          height={1080}
          priority
          className="mt-10 w-full rounded-2xl border border-line"
        />

        <dl className="mt-10 grid gap-4 sm:grid-cols-2">
          <Fact label="PARTNER">AI@Penn - University of Pennsylvania, Philadelphia</Fact>
          <Fact label="FOR">All members of AI Society Vienna</Fact>
        </dl>

        <div className="mt-12 flex flex-col gap-5 leading-relaxed text-ink/90">
          <h2 className="font-display text-2xl font-semibold text-ink">Why this matters</h2>
          <p>
            Most of our members study business, economics or law, not computer science. In a few years, they will be
            the people deciding how companies, law firms and public institutions use AI. So the question for us was
            never whether students should learn AI. It was where they learn it, and from whom.
          </p>
          <p>
            Europe and the US approach AI very differently. Europe is setting the rules with the AI Act, and many of the
            leading AI labs are in the US. Students who understand both sides will see things others miss.
          </p>

          <h2 className="font-display mt-6 text-2xl font-semibold text-ink">What we are building together</h2>
          <ul className="flex flex-col gap-2 pl-5 [list-style:square]">
            <li><b>Joint speaker sessions</b> - guests from both sides of the Atlantic</li>
            <li><b>A shared resource library</b> - guides, tools and what we learn from our workshops and events</li>
            <li><b>A transatlantic network</b> - students building with AI, open to all our members</li>
          </ul>

          <h2 className="font-display mt-6 text-2xl font-semibold text-ink">Advisory boards</h2>
          <p>
            To make the partnership last, we are joining each other&apos;s advisory boards: Sean Lee, President of
            AI@Penn, joins the Advisory Board of AI Society Vienna, and Paul Dobringer, President of AI Society Vienna,
            joins the Advisory Board of AI@Penn.
          </p>
          <p>
            Paul Dobringer (President) and Edward Dimapilis (Vice President) of AI Society Vienna teamed up with Sean
            Lee (President, AI@Penn) to make this happen. Thank you, Sean, and more to come soon.
          </p>
        </div>

        <div className="border-gradient mt-12">
          <div className="flex flex-col gap-5 rounded-[15px] bg-abyss/90 p-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-mono text-[10px] tracking-[0.25em] text-mist">[ BE PART OF IT ]</p>
              <p className="mt-2 text-ink">Membership is free. Members hear about joint sessions first.</p>
            </div>
            <Link
              href="/join"
              className="glow-neon shrink-0 self-start rounded-full bg-neon px-6 py-3 text-sm font-semibold text-void md:self-auto"
            >
              Become a member →
            </Link>
          </div>
        </div>

        <p className="mt-8 text-sm text-mist">
          Questions or want to partner?{" "}
          <a href={`mailto:${site.email}?subject=${encodeURIComponent("AI@Penn partnership")}`} className="text-neon hover:text-ink">
            {site.email}
          </a>
        </p>
      </article>

      <Footer />
    </main>
  );
}
