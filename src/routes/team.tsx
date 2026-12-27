import { createFileRoute } from "@tanstack/react-router";
import { DonateBand, PageHero, Shell, meta } from "@/components/site";

export const Route = createFileRoute("/team")({
  head: () => meta("Our team", "Meet the trustees, UK volunteers and Gambian team behind Nice to be Nice."),
  component: Team,
});

type P = { img: string; role: string; name: string; bio: string };
const groups: { title: string; people: P[] }[] = [
  { title: "Board of trustees", people: [
    { img: "Graham-Cooper.webp", role: "Chair", name: "Graham Cooper", bio: "A long career in the City of London, including Head of Procurement at the Bank of England. Graham has chaired a number of charities and not-for-profit organisations." },
    { img: "Will-Hardman.webp", role: "Education Lead", name: "William Hardman", bio: "Faculty Leader of Social Sciences at Brompton Academy. Will has led pen-pal schemes and school fundraising, including with the Equalities Group at Chatham Grammar." },
    { img: "john-buckels-2.webp", role: "Fundraising & Strategy Lead", name: "John Buckels", bio: "Joined in 2024 and crucial to our fundraising and strategy. A Senior Sales Director and scientist with 20+ years in genetics and infectious diseases." },
  ]},
  { title: "UK team", people: [
    { img: "gnaneshwer-jadav.webp", role: "Senior Product Consultant", name: "Gnaneshwer Jadav", bio: "Looks after the charity's website, online donations and supporter tools, so giving is simple and secure and more of every pound reaches classrooms in The Gambia." },
    { img: "Richard-Manley.webp", role: "Co-Founder", name: "Richard Manley", bio: "Co-founded Nice to be Nice in 2013 after his first visit. Richard makes regular trips to hand-deliver school supplies, equipment and food." },
  ]},
  { title: "Gambia team", people: [
    { img: "solomon.webp", role: "Logistics Manager", name: "Solomon Gibba", bio: "Involved since 2013 — our guide, driver and project manager, and the person we consult on almost everything we do in The Gambia." },
    { img: "MrChamMugshort.png", role: "Education Lead", name: "Sering Cham", bio: "Headteacher at Kwinella School, Jarrasoma. Mr Cham makes sure every resource we provide benefits as many children as possible." },
    { img: "victalbass_mugshot.png", role: "Head Teacher", name: "Victal Bass", bio: "Headteacher at St Paul's Nursery and Primary School and project lead for all work at his school, including new classrooms." },
  ]},
];

function Team() {
  return (
    <Shell>
      <PageHero eyebrow="Our team" title={<>The people who make it <em className="font-medium text-sun">happen.</em></>} img="/site-assets/f2640892b8a86d55.webp" />
      {groups.map((g, gi) => (
        <section key={g.title} className={gi % 2 ? "bg-secondary py-20" : "py-20"}>
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="text-4xl font-bold md:text-5xl">{g.title}</h2>
            <div className={`mt-12 grid gap-8 ${g.people.length === 1 ? "mx-auto max-w-md" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
              {g.people.map((p) => (
                <article key={p.name} className="overflow-hidden rounded-3xl bg-card shadow-soft">
                  <div className="px-7 pt-7"><img src={`/img/${p.img}`} alt={p.name} loading="lazy" className="h-40 w-40 rounded-2xl object-cover object-top" /></div>
                  <div className="p-7">
                    <p className="text-xs font-bold uppercase tracking-widest text-accent">{p.role}</p>
                    <h3 className="mt-2 text-2xl font-bold">{p.name}</h3>
                    <p className="mt-3 text-muted-foreground">{p.bio}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}
      <DonateBand />
    </Shell>
  );
}
