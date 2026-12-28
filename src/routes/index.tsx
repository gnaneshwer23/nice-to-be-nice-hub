import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { Btn, DONATE, Shell } from "@/components/site";
import { NewsletterSignup } from "@/components/newsletter";
import { AnimatedNumber } from "@/components/animated-number";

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
    img: "/img/peter-mendy.png",
    quote: "We cannot thank Nice to Be Nice enough for their longstanding and ongoing support of St Paul’s. They have delivered many projects at our school including connection of electricity, upgrading water supplies, improving security, provision of much equipment & materials as well as a brand new classroom. May their work continue by the grace of God.",
  },
];

const involved = [
  "Sponsor a child's education",
  "Donate school materials, uniforms or sports kit",
  "Offer your professional services",
  "Volunteer or run a fundraiser",
];

const supporters: ReadonlyArray<readonly [string, string]> = [
  ["c566ca8f906fd1a8.jpg", "Wincheap School"], ["c7af3815b28aacd1.png", "Herne Bay Harriers FC"],
  ["58dfeaf8a4568198.jpg", "Chatham Grammar School"], ["c76e9c62fd90952c.png", "Brompton Academy"],
  ["3357a945d816880a.png", "ADM Computing"], ["dd7c906078460b36.png", "Evolve"],
  ["39555dc45fdbc8a4.png", "EKS Office Equipment"], ["c653eb699e96e21b.jpg", "Dre's Kitchen"],
];

function Home() {
  const [lead, ...more] = stories;
  return (
    <Shell>
      {/* Hero */}
      <section className="relative flex min-h-[calc(100svh-5.5rem)] items-end overflow-hidden">
        <img src={A("9e6dc03793297614.webp")} alt="Gambian school children in uniform" className="absolute inset-0 h-full w-full object-cover" />
        <div className="hero-veil absolute inset-0" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pb-14 pt-20">
          <h1 className="animate-rise max-w-4xl text-5xl font-bold leading-[1.02] text-ink-foreground md:text-7xl lg:text-8xl">
            Education Unlocks <em className="font-medium text-sun">Success</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-foreground/90">
            We build classrooms, sponsor students and serve school meals in The Gambia.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <span className="w-full font-bold text-ink-foreground sm:mr-2 sm:w-auto">Give today</span>
            {([5, 10, 15] as const).map((amount) => (
              <Link key={amount} to="/donate" search={{ amount }} className="rounded-full bg-card px-7 py-3.5 text-base font-bold text-foreground transition-colors hover:bg-sun">
                £{amount}
              </Link>
            ))}
            <Btn href={DONATE}>Other amount or monthly</Btn>
          </div>
          <p className="mt-8 text-sm text-ink-foreground/80">Registered charity 1213147 · Payments handled securely by Stripe</p>
        </div>
      </section>

      {/* Totals */}
      <section id="impact" aria-label="Delivered so far" className="bg-sun text-foreground">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-8 px-6 py-10 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.l} className="flex flex-col-reverse">
              <dt className="mt-1 text-sm font-semibold text-foreground/80">{s.l}</dt>
              <dd className="font-display text-3xl font-bold text-ink min-[360px]:text-4xl md:text-5xl"><AnimatedNumber value={s.n} /></dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Stories */}
      <section id="stories" className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-2xl text-4xl font-bold leading-tight md:text-5xl">What your support has built.</h2>
          <Link to="/news" className="inline-flex items-center gap-2 font-bold text-primary hover:underline">
            All projects <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.35fr_1fr]">
          <Link to="/news/$slug" params={{ slug: lead!.slug }} className="group block">
            <div className="overflow-hidden rounded-3xl">
              <img src={A(lead!.img)} alt={lead!.t} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <h3 className="mt-6 text-3xl font-bold group-hover:text-primary">{lead!.t}</h3>
            <p className="mt-3 max-w-[65ch] text-lg leading-relaxed text-muted-foreground">{lead!.d}</p>
          </Link>
          <div className="grid content-start gap-8">
            {more.map((s) => (
              <Link key={s.slug} to="/news/$slug" params={{ slug: s.slug }} className="group grid gap-5 sm:grid-cols-[13rem_1fr] lg:grid-cols-1 xl:grid-cols-[13rem_1fr]">
                <div className="self-start overflow-hidden rounded-2xl">
                  <img src={A(s.img)} alt={s.t} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div>
                  <h3 className="text-xl font-bold leading-snug group-hover:text-primary">{s.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="work" className="bg-secondary py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
          <div className="grid grid-cols-2 gap-4">
            <img src={A("83d6a3b2071a22ce.webp")} alt="Schoolgirl waving" loading="lazy" className="row-span-2 h-full w-full rounded-3xl object-cover" />
            <img src={A("cb3ecd53e279f727.webp")} alt="Trustee welcomed by pupils" loading="lazy" className="aspect-[4/3] w-full rounded-3xl object-cover" />
            <img src={A("28775d20f658d5df.webp")} alt="Children's hands" loading="lazy" className="aspect-[4/3] w-full rounded-3xl object-cover" />
          </div>
          <div>
            <h2 className="text-4xl font-bold leading-tight md:text-5xl">It's nice to be nice.</h2>
            <p className="mt-6 max-w-[65ch] text-lg leading-relaxed text-muted-foreground">
              For over 13 years we've partnered with schools and communities across The Gambia to provide classrooms, teacher training, equipment, electricity and meals. We are a non-religious organisation committed to kindness, fairness and lasting impact.
            </p>
            <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
              {achievements.map((a) => (
                <li key={a} className="flex gap-3 border-t border-foreground/15 py-3 text-sm font-medium">
                  <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{a}
                </li>
              ))}
            </ul>
            <Link to="/about" className="mt-6 inline-flex items-center gap-2 font-bold text-primary hover:underline">
              Our story <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <h2 className="text-4xl font-bold leading-tight md:text-5xl">From the schools we work with.</h2>
        <div className="mt-12">
          {testimonials.map((t) => (
            <figure key={t.name} className="grid gap-6 border-t border-border py-10 md:grid-cols-[15rem_1fr] md:gap-10">
              <figcaption className="flex items-center gap-4 md:block">
                <img src={t.img} alt="" loading="lazy" className="h-20 w-20 shrink-0 rounded-full bg-secondary object-cover md:h-24 md:w-24" />
                <div className="md:mt-4">
                  <div className="font-display text-xl font-bold text-primary">{t.name}</div>
                  <div className="mt-1 text-sm leading-relaxed text-muted-foreground">{t.role}</div>
                </div>
              </figcaption>
              <blockquote className="max-w-[62ch] text-lg leading-relaxed md:text-xl md:leading-relaxed">“{t.quote}”</blockquote>
            </figure>
          ))}
        </div>
      </section>

      {/* Video */}
      <section className="bg-sun py-20">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-4xl font-bold leading-tight md:text-5xl">See the difference you make.</h2>
          <p className="mt-4 max-w-2xl text-lg text-foreground/80">Watch our trailer and meet some of the children, schools and communities at the heart of Nice to be Nice.</p>
          <div className="mt-8 aspect-video overflow-hidden rounded-3xl bg-ink shadow-soft">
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
      </section>

      {/* Get involved */}
      <section id="involved" className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl font-bold leading-tight md:text-5xl">Help us transform more lives.</h2>
            <p className="mt-6 max-w-lg text-lg text-primary-foreground/90">
              Money is one way to help. Time, skills and supplies matter too.
            </p>
            <div className="mt-9"><Btn href={DONATE}>Donate now →</Btn></div>
          </div>
          <ul className="self-center">
            {involved.map((t) => (
              <li key={t} className="border-t border-primary-foreground/25 last:border-b">
                <Link to="/contact" className="group flex items-center justify-between gap-6 py-5 text-lg font-semibold hover:text-sun">
                  {t}
                  <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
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
