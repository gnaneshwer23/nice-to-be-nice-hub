import { createFileRoute } from "@tanstack/react-router";
import { DonateBand, PageHero, Shell, meta } from "@/components/site";

export const Route = createFileRoute("/news")({
  head: () => meta("News & projects", "The latest projects and updates from Nice to be Nice in The Gambia."),
  component: News,
});

const posts = [
  { img: "/site-assets/9e6dc03793297614.webp", tag: "Announcement", t: "Nice to be Nice achieves UK charity status", d: "A new phase of our story. To place our future legacy on a more formal standing, we applied to become a registered charity — and we're delighted to say we were successful." },
  { img: "/site-assets/f2640892b8a86d55.webp", tag: "Safeguarding", t: "St Paul's security & safeguarding update", d: "Missing gates, stolen toilet doors and unsecured boundaries put pupils and property at risk. Here's how we're fixing it." },
  { img: "/img/kids_with_supplies.jpg", tag: "Education", t: "Expanding minds – our school library", d: "We transformed the St Paul's storeroom into a working library with hundreds of books, including a full set of Maths curriculum books from Brompton Academy." },
  { img: "/site-assets/fe74cfc06460be3e.webp", tag: "Security", t: "Keeping students safe", d: "New toilet doors and padlocks, strengthened front and rear gates, and reinforced perimeter walls to protect pupils and school property." },
  { img: "/img/water-project.webp", tag: "Water", t: "Water for all", d: "A water tower, pump and piping at St Paul's now provide safe water for students, staff and the wider community." },
  { img: "/img/electricity-st-pauls-gambia.webp", tag: "Electricity", t: "Powering learning at St Paul's", d: "Every building wired: ceiling fans, internal and external lighting, security lights and power points for laptops and printers." },
  { img: "/img/new-classroom-gambia-school.webp", tag: "November 2024", t: "A new classroom at St Paul's", d: "Funded entirely by our donors, this £12,000 project is N2BN's first fully project-managed classroom build." },
];

function News() {
  const [first, ...rest] = posts;
  return (
    <Shell>
      <PageHero eyebrow="News & projects" title={<>What we've been <em className="font-medium text-sun">building.</em></>} img="/img/water-project.webp" />
      <section className="mx-auto max-w-7xl px-6 py-24">
        <article className="grid overflow-hidden rounded-3xl bg-card shadow-soft lg:grid-cols-2">
          <img src={first!.img} alt={first!.t} className="aspect-[4/3] h-full w-full object-cover" />
          <div className="flex flex-col justify-center p-10">
            <p className="text-xs font-bold uppercase tracking-widest text-accent">{first!.tag}</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">{first!.t}</h2>
            <p className="mt-4 text-lg text-muted-foreground">{first!.d}</p>
          </div>
        </article>
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <article key={p.t} className="group overflow-hidden rounded-3xl bg-card shadow-soft">
              <div className="overflow-hidden"><img src={p.img} alt={p.t} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
              <div className="p-7">
                <p className="text-xs font-bold uppercase tracking-widest text-accent">{p.tag}</p>
                <h3 className="mt-3 text-2xl font-bold">{p.t}</h3>
                <p className="mt-3 text-muted-foreground">{p.d}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <DonateBand />
    </Shell>
  );
}
