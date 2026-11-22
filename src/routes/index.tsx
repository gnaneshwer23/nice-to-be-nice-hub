import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Btn, DONATE, Shell } from "@/components/site";
import { NewsletterSignup } from "@/components/newsletter";
import { AnimatedNumber } from "@/components/animated-number";
import peterMendy from "@/assets/peter-mendy.png.asset.json";

const A = (f: string) => `/site-assets/${f}`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nice to be Nice — Supporting Education in The Gambia" },
      { name: "description", content: "A UK charity building classrooms, sponsoring students and providing school meals for children in The Gambia." },
      { property: "og:title", content: "Nice to be Nice — Supporting Education in The Gambia" },
      { property: "og:description", content: "Every small act of kindness creates a ripple of positive change." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const stats = [
  { n: "20,000", l: "school meals served" },
  { n: "500", l: "school uniforms" },
  { n: "50", l: "children sponsored" },
  { n: "30,000+", l: "exercise books & pens" },
];

const achievements = [
  "A new classroom built completely from scratch",
  "Clean water via a solar pump at St Paul's",
  "Over 3,000 school textbooks and reading books",
  "25 laptops for teachers and pupils",
  "Electricity connected across St Paul's School",
  "Secure playground and toilet facilities",
  "On-site night security to protect school assets",
];

const stories = [
  { slug: "new-classroom-st-pauls", img: "fe74cfc06460be3e.webp", tag: "November 2024", t: "A new classroom at St Paul's", d: "Funded entirely by our donors, this £12,000 project in Sanyang is our first fully project-managed classroom build." },
  { slug: "powering-learning", img: "1bbd8df706439c7d.webp", tag: "Infrastructure", t: "Lights, fans and power for every class", d: "We wired every building at St Paul's — ceiling fans, lighting, security lights and power points throughout." },
  { slug: "school-library", img: "084bf2b4500ff4ad.webp", tag: "Education", t: "A library that opens minds", d: "Hundreds of books and a full Maths curriculum set turned a St Paul's storeroom into a working school library." },
];

const testimonials = [
  {
    name: "Victal Bass",
    role: "Headmaster, St Paul’s Lower and Middle Basic School, Sanyang",
    img: "/img/victalbass_mugshot.png",
    quote: "On behalf of the Catholic Education Secretariat, the community, the students of St Paul’s as well as the teachers and myself as Headmaster, I wish to thank Nice to be Nice for generously donating another 10 laptops. This gives our students the opportunity to acquire life-changing skills.",
  },
  {
    name: "Sering Cham",
    role: "Headmaster at Kwinella School, Jarrasoma",
    img: "/img/MrChamMugshort.png",
    quote: "Nice to be Nice have supported the last three schools where I have been the Headmaster since 2014. They have allowed us to greatly increase pupil numbers by providing food for school meals, school uniforms, school materials, books, sports equipment and funding for projects including school building upgrades. I cannot thank them enough for the impact their work has on improving life chances of Gambian children.",
  },
  {
    name: "Peter Mendy",
    role: "Chair of the St Paul's School Management Committee",
    img: peterMendy.url,
    quote: "We cannot thank Nice to Be Nice enough for their longstanding and ongoing support of St Paul’s. They have delivered many projects at our school including connection of electricity, upgrading water supplies, improving security, provision of much equipment & materials as well as a brand new classroom. May their work continue by the grace of God.",
  },
];

const supporters: ReadonlyArray<readonly [string, string]> = [
  ["c566ca8f906fd1a8.jpg", "Wincheap School"], ["c7af3815b28aacd1.png", "Herne Bay Harriers FC"],
  ["58dfeaf8a4568198.jpg", "Chatham Grammar School"], ["c76e9c62fd90952c.png", "Brompton Academy"],
  ["3357a945d816880a.png", "ADM Computing"], ["dd7c906078460b36.png", "Evolve"],
  ["39555dc45fdbc8a4.png", "EKS Office Equipment"], ["c653eb699e96e21b.jpg", "Dre's Kitchen"],
];

function Home() {
  return (
    <Shell>
      {/* Hero */}
      <section className="relative flex min-h-[92vh] items-end overflow-hidden">
        <img src={A("9e6dc03793297614.webp")} alt="Gambian school children in uniform" className="absolute inset-0 h-full w-full object-cover" />
        <div className="hero-veil absolute inset-0" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pb-20 pt-40">
          <p className="animate-rise mb-5 text-xs font-bold uppercase tracking-[0.3em] text-sun">Registered charity 1213147</p>
          <h1 className="animate-rise max-w-4xl text-5xl font-bold leading-[1.02] text-ink-foreground md:text-7xl lg:text-8xl">
            Education Unlocks <em className="font-medium text-sun">Success</em>
          </h1>
          <p className="animate-rise mt-7 max-w-xl text-lg text-ink-foreground/85">
            We support education in The Gambia — building classrooms, sponsoring students and serving school meals. Every small act of kindness creates a ripple.
          </p>
          <div className="animate-rise mt-10 flex flex-wrap gap-4">
            <Btn href={DONATE}>Donate now →</Btn>
            <Btn href="/news" variant="ghost">See our work</Btn>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section id="impact" className="bg-sun text-foreground">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-10 px-6 py-16 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.l} className="border-l border-foreground/20 pl-6">
              <div className="font-display text-4xl font-bold text-primary md:text-5xl"><AnimatedNumber value={s.n} /></div>
              <div className="mt-2 text-sm font-medium text-foreground/75">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="work" className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-28 lg:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Who we are</p>
          <h2 className="mt-4 text-4xl font-bold leading-tight md:text-6xl">It's nice to be nice.</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            For over 13 years we've partnered with schools and communities across The Gambia to provide classrooms, teacher training, equipment, electricity and meals. We are a non-religious organisation committed to kindness, fairness and lasting impact.
          </p>
          <ul className="mt-10 grid gap-3">
            {achievements.map((a) => (
              <li key={a} className="flex gap-3 text-foreground">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />{a}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-5">
          <img src={A("83d6a3b2071a22ce.webp")} alt="Schoolgirl waving" className="row-span-2 h-full w-full rounded-3xl object-cover shadow-soft" />
          <img src={A("cb3ecd53e279f727.webp")} alt="Trustee welcomed by pupils" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-soft" />
          <img src={A("28775d20f658d5df.webp")} alt="Children's hands" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-soft" />
        </div>
      </section>

      {/* Stories */}
      <section id="stories" className="bg-secondary py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-2xl text-4xl font-bold leading-tight md:text-6xl">Stories of transformation</h2>
            <p className="max-w-sm text-muted-foreground">Real projects, funded by real people, changing real lives.</p>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {stories.map((s) => (
              <article key={s.t} className="group overflow-hidden rounded-3xl bg-card shadow-soft">
                <Link to="/news/$slug" params={{ slug: s.slug }}>
                  <div className="overflow-hidden">
                    <img src={A(s.img)} alt={s.t} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-7">
                    <p className="text-xs font-bold uppercase tracking-widest text-accent">{s.tag}</p>
                    <h3 className="mt-3 text-2xl font-bold">{s.t}</h3>
                    <p className="mt-3 text-muted-foreground">{s.d}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary group-hover:underline">
                      Read the full story <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Video */}
      <section className="bg-sun py-24">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Our charity in action</p>
          <h2 className="mt-4 text-4xl font-bold leading-tight md:text-6xl">See the difference you make.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-foreground/75">Watch our trailer and meet some of the children, schools and communities at the heart of Nice to be Nice.</p>
          <div className="mt-10 overflow-hidden rounded-3xl bg-card p-2 shadow-soft md:p-3">
            <div className="aspect-video overflow-hidden rounded-2xl">
              <iframe
                className="h-full w-full"
                src="https://www.youtube-nocookie.com/embed/xOPexs82p6k"
                title="Nice to be Nice - Trailer"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">In their words</p>
            <h2 className="mt-4 text-4xl font-bold leading-tight md:text-6xl">What our beneficiaries say.</h2>
          </div>
          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="flex h-full flex-col rounded-3xl border border-border bg-card p-8 text-center shadow-soft">
                <img src={t.img} alt={t.name} loading="lazy" className="mx-auto h-28 w-28 rounded-full border-4 border-secondary bg-secondary object-cover" />
                <figcaption className="mt-5">
                  <div className="font-display text-2xl font-bold text-primary">{t.name}</div>
                  <div className="mx-auto mt-2 max-w-xs text-sm font-medium leading-relaxed text-muted-foreground">{t.role}</div>
                </figcaption>
                <blockquote className="mt-6 flex-1 border-t border-border pt-6 leading-relaxed text-muted-foreground">“{t.quote}”</blockquote>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Get involved */}
      <section id="involved" className="relative overflow-hidden bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl font-bold leading-tight md:text-6xl">Help us transform more lives.</h2>
            <p className="mt-6 max-w-lg text-lg text-primary-foreground/85">
              Every contribution, big or small, makes a real difference. Every pound brings hope and essential resources to children who need them.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Btn href={DONATE}>Donate now →</Btn>
              <Btn href="/contact" variant="ghost">Get in touch</Btn>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {["Donate school materials, uniforms or sports kit", "Offer your professional services", "Sponsor a child's education", "Volunteer or run a fundraiser"].map((t, i) => (
              <div key={t} className="rounded-2xl border border-primary-foreground/20 p-6">
                <div className="font-display text-3xl text-sun">0{i + 1}</div>
                <p className="mt-3 font-medium">{t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supporters */}
      <section className="py-20">
        <p className="text-center text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground">Proudly supported by</p>
        <div className="partner-reel mt-10 overflow-hidden">
          <div className="animate-marquee flex w-max items-center">
            {[false, true].map((duplicate) => (
              <div key={String(duplicate)} aria-hidden={duplicate} className="flex shrink-0 items-center gap-12 pr-12">
                {supporters.map(([file, name]) => (
                  <img key={file} src={A(file)} alt={duplicate ? "" : name} width={144} height={56} className="h-14 w-36 shrink-0 object-contain opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0" />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <NewsletterSignup />
    </Shell>
  );
}
