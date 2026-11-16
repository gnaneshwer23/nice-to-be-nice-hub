import { createFileRoute } from "@tanstack/react-router";
import { DonateBand, PageHero, Shell, meta } from "@/components/site";

export const Route = createFileRoute("/about")({
  head: () => meta("About us", "How two travellers handing out crayons in 2013 became a UK charity supporting education in The Gambia."),
  component: About,
});

const values = [
  ["Kind", "Compassion guides everything we do."],
  ["Fair", "Every child deserves equal access to education."],
  ["Honest", "We're transparent and accountable with every penny."],
  ["Inclusive", "We welcome everyone, from all walks of life."],
  ["Collaborative", "We work with communities, not just for them."],
  ["Positive", "We believe in brighter futures and the power of hope."],
];

const facts = [
  "A small West African country, surrounded by Senegal",
  "Population of just over 2 million people",
  "Average gross salary of around 45p per hour — just over £1,000 a year",
  "Gained independence from the UK in 1965",
  "Free, compulsory primary education is mandated, but resources and infrastructure are lacking",
  "About 75% of people depend on crops and livestock for their livelihood",
  "Economic progress remains highly dependent on foreign aid",
];

function About() {
  return (
    <Shell>
      <PageHero eyebrow="About us" title={<>Small acts of kindness, <em className="font-medium text-sun">big change.</em></>} img="/img/kids_with_supplies.jpg" />

      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Overview</p>
          <h2 className="mt-4 text-4xl font-bold md:text-5xl">A charity rooted in kindness.</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            <strong className="text-foreground">Nice to be Nice CIO</strong> is a registered charity (no. 1213147) with the Charity Commission for England and Wales. We improve access to education in The Gambia by partnering with schools and communities to provide classrooms, teacher training, school equipment, electricity and clean water.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">We are a non-religious organisation committed to kindness, fairness and lasting impact.</p>
        </div>
        <img src="/site-assets/fe74cfc06460be3e.webp" alt="Happy pupils in their new classroom" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-soft" />
      </section>

      <section className="bg-secondary py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
          <img src="/img/nicecover.jpg" alt="The early days at Badumeh school" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-soft" />
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">The beginning</p>
            <h2 className="mt-4 text-4xl font-bold md:text-5xl">It started with a box of crayons.</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              On a trip to The Gambia in 2013, two British travellers stopped on the highway to give crayons to a few school children. Within minutes they were surrounded. They had stumbled upon Badumeh Lower Basic School — founded that very same year.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              A strong bond was formed, and ever since a team in the UK has raised funds to support education in The Gambia.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Our values</p>
        <h2 className="mt-4 max-w-2xl text-4xl font-bold md:text-5xl">Because it really is nice to be nice.</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map(([t, d]) => (
            <div key={t} className="rounded-3xl bg-card p-8 shadow-soft">
              <h3 className="text-2xl font-bold text-primary">{t}</h3>
              <p className="mt-3 text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 rounded-3xl border border-border p-8 md:p-12">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent">Our charitable objects</p>
          <p className="mt-4 font-display text-2xl leading-snug md:text-3xl">
            To prevent and relieve poverty and to advance the education of pupils in The Gambia, by assisting in the provision of facilities, resources, equipment and funding.
          </p>
        </div>
      </section>

      <section className="bg-ink py-24 text-ink-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-sun">About The Gambia</p>
            <h2 className="mt-4 text-4xl font-bold md:text-5xl">The smiling coast of Africa.</h2>
            <ul className="mt-8 grid gap-4">
              {facts.map((f) => (
                <li key={f} className="flex gap-3 text-ink-foreground/85"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-sun" />{f}</li>
              ))}
            </ul>
          </div>
          <img src="/img/gambia-map.webp" alt="Map of The Gambia" className="w-full rounded-3xl bg-card p-4" />
        </div>
      </section>
      <DonateBand />
    </Shell>
  );
}
