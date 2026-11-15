import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

const DONATE = "https://www.gofundme.com/f/the-children-at-badumeh-school-the-gambia";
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
  { img: "fe74cfc06460be3e.webp", tag: "November 2024", t: "A new classroom at St Paul's", d: "Funded entirely by our donors, this £12,000 project in Sanyang is our first fully project-managed classroom build." },
  { img: "1bbd8df706439c7d.webp", tag: "Infrastructure", t: "Lights, fans and Wi-Fi for every class", d: "We wired every building at St Paul's — ceiling fans, lighting, security lights and power points throughout." },
  { img: "084bf2b4500ff4ad.webp", tag: "Technology", t: "Laptops that change futures", d: "Computers and supplies giving pupils the chance to gain life-changing digital skills." },
];

const quotes = [
  { q: "They have allowed us to greatly increase pupil numbers by providing food for school meals, uniforms, books, sports equipment and building upgrades. I cannot thank them enough.", who: "Headmaster, Kwinella School, Jarrasoma" },
  { q: "Thank you for generously donating another 10 laptops. This gives our students the opportunity to acquire life-changing skills.", who: "Headmaster, St Paul's School, Sanyang" },
  { q: "They have delivered many projects at our school — electricity, water, security, equipment and a brand new classroom. May their work continue.", who: "Chair, St Paul's School Management Committee" },
];

const supporters = [
  ["c566ca8f906fd1a8.jpg", "Wincheap School"], ["c7af3815b28aacd1.png", "Herne Bay Harriers FC"],
  ["58dfeaf8a4568198.jpg", "Chatham Grammar School"], ["c76e9c62fd90952c.png", "Brompton Academy"],
  ["3357a945d816880a.png", "ADM Computing"], ["dd7c906078460b36.png", "Evolve"],
  ["39555dc45fdbc8a4.png", "EKS Office Equipment"], ["c653eb699e96e21b.jpg", "Dre's Kitchen"],
  ["0f92f1d99b70e4f8.png", "Saxonis"],
];

const socials = [
  ["Facebook", "https://www.facebook.com/nicetoBnice"], ["Instagram", "https://www.instagram.com/nice2bniceltd/"],
  ["TikTok", "https://www.tiktok.com/@nicetobenice_uk"], ["YouTube", "https://www.youtube.com/@Nicetobenice"],
  ["LinkedIn", "https://www.linkedin.com/company/nicetobenice/"],
];

const nav = [["Our work", "#work"], ["Impact", "#impact"], ["Stories", "#stories"], ["Get involved", "#involved"]];

function Btn({ href, children, variant = "solid" }: { href: string; children: React.ReactNode; variant?: "solid" | "ghost" | "light" }) {
  const v = {
    solid: "bg-accent text-accent-foreground hover:bg-sun",
    ghost: "border border-ink-foreground/40 text-ink-foreground hover:bg-ink-foreground/10",
    light: "bg-primary text-primary-foreground hover:bg-ink",
  }[variant];
  const ext = href.startsWith("http");
  return (
    <a href={href} target={ext ? "_blank" : undefined} rel={ext ? "noreferrer" : undefined}
      className={`inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold tracking-wide transition-colors ${v}`}>
      {children}
    </a>
  );
}

function Home() {
  const [open, setOpen] = useState(false);
  const [qi, setQi] = useState(0);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="flag-stripe h-1.5" />
      <header className="absolute inset-x-0 top-1.5 z-30">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <a href="#" className="font-display text-2xl font-bold text-ink-foreground">
            Nice <em className="font-medium text-sun">to be</em> Nice
          </a>
          <nav className="hidden items-center gap-8 md:flex">
            {nav.map(([l, h]) => (
              <a key={h} href={h} className="text-sm font-medium text-ink-foreground/85 hover:text-sun">{l}</a>
            ))}
            <Btn href={DONATE}>Donate</Btn>
          </nav>
          <button aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}
            className="rounded-full border border-ink-foreground/40 px-4 py-2 text-sm text-ink-foreground md:hidden">
            {open ? "Close" : "Menu"}
          </button>
        </div>
        {open && (
          <div className="mx-4 rounded-2xl bg-card p-6 shadow-soft md:hidden">
            {nav.map(([l, h]) => (
              <a key={h} href={h} onClick={() => setOpen(false)} className="block py-3 font-display text-xl">{l}</a>
            ))}
            <div className="pt-4"><Btn href={DONATE}>Donate now</Btn></div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative flex min-h-[92vh] items-end overflow-hidden">
        <img src={A("9e6dc03793297614.webp")} alt="Gambian school children in uniform" className="absolute inset-0 h-full w-full object-cover" />
        <div className="hero-veil absolute inset-0" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pb-20 pt-40">
          <p className="animate-rise mb-5 text-xs font-bold uppercase tracking-[0.3em] text-sun">Registered charity 1213147</p>
          <h1 className="animate-rise max-w-4xl text-5xl font-bold leading-[1.02] text-ink-foreground md:text-7xl lg:text-8xl">
            Every child deserves a <em className="font-medium text-sun">classroom</em> to dream in.
          </h1>
          <p className="animate-rise mt-7 max-w-xl text-lg text-ink-foreground/85">
            We support education in The Gambia — building classrooms, sponsoring students and serving school meals. Every small act of kindness creates a ripple.
          </p>
          <div className="animate-rise mt-10 flex flex-wrap gap-4">
            <Btn href={DONATE}>Donate now →</Btn>
            <Btn href="#work" variant="ghost">See our work</Btn>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section id="impact" className="bg-ink text-ink-foreground">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-10 px-6 py-16 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.l} className="border-l border-ink-foreground/15 pl-6">
              <div className="font-display text-4xl font-bold text-sun md:text-5xl">{s.n}</div>
              <div className="mt-2 text-sm text-ink-foreground/70">{s.l}</div>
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
            For over 11 years we've partnered with schools and communities across The Gambia to provide classrooms, teacher training, equipment, electricity and meals. We are a non-religious organisation committed to kindness, fairness and lasting impact.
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
                <div className="overflow-hidden">
                  <img src={A(s.img)} alt={s.t} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-7">
                  <p className="text-xs font-bold uppercase tracking-widest text-accent">{s.tag}</p>
                  <h3 className="mt-3 text-2xl font-bold">{s.t}</h3>
                  <p className="mt-3 text-muted-foreground">{s.d}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-5xl px-6 py-28 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">In their words</p>
        <blockquote className="mt-8 font-display text-2xl leading-snug md:text-4xl">“{quotes[qi]!.q}”</blockquote>
        <p className="mt-6 text-muted-foreground">— {quotes[qi]!.who}</p>
        <div className="mt-8 flex justify-center gap-3">
          {quotes.map((_, i) => (
            <button key={i} aria-label={`Quote ${i + 1}`} onClick={() => setQi(i)}
              className={`h-2.5 rounded-full transition-all ${i === qi ? "w-10 bg-primary" : "w-2.5 bg-border"}`} />
          ))}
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
              <Btn href="https://www.facebook.com/nicetoBnice" variant="ghost">Get in touch</Btn>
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
        <div className="mt-10 overflow-hidden">
          <div className="animate-marquee flex w-max items-center gap-16">
            {[...supporters, ...supporters].map(([f, n], i) => (
              <img key={i} src={A(f!)} alt={n} className="h-14 w-auto object-contain opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0" />
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-ink text-ink-foreground">
        <div className="mx-auto flex max-w-7xl flex-wrap items-start justify-between gap-10 px-6 py-16">
          <div>
            <div className="font-display text-3xl font-bold">Nice <em className="font-medium text-sun">to be</em> Nice</div>
            <p className="mt-3 max-w-xs text-sm text-ink-foreground/70">Supporting education in The Gambia. Registered with the Charity Commission for England & Wales, no. 1213147.</p>
          </div>
          <div className="flex flex-wrap gap-6 text-sm">
            {socials.map(([n, h]) => (
              <a key={n} href={h} target="_blank" rel="noreferrer" className="text-ink-foreground/80 hover:text-sun">{n}</a>
            ))}
          </div>
        </div>
        <div className="flag-stripe h-1.5" />
      </footer>
    </div>
  );
}
