import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Btn, DonateBand, GOFUNDME, PageHero, Shell, meta } from "@/components/site";

export const Route = createFileRoute("/donate")({
  head: () => meta(
    "Where your donation goes",
    "See exactly how donations support children in The Gambia — classrooms, meals, uniforms, books, laptops, water and power — then give securely through our GoFundMe appeal.",
  ),
  component: Donate,
});

const funded = [
  { n: "20,000", t: "school meals served", d: "A daily meal keeps children in class instead of at home, and gives them the energy to learn." },
  { n: "500", t: "school uniforms", d: "A uniform means a child can walk through the school gate without standing out." },
  { n: "50", t: "children sponsored", d: "Sponsorship covers the costs that keep a pupil in school year after year." },
  { n: "30,000+", t: "exercise books & pens", d: "Writing materials are the difference between copying from a board and actually doing the work." },
  { n: "3,000+", t: "textbooks & reading books", d: "A stocked library turns a storeroom into a place where children read for pleasure." },
  { n: "25", t: "laptops for pupils & teachers", d: "Computers open digital skills that pupils can carry into work." },
];

const steps = [
  { n: "01", t: "The school tells us what it needs", d: "Headteachers and school committees we've worked with for years — like St Paul's in Sanyang and Kwinella in Jarrasoma — ask us for the thing that is holding their pupils back." },
  { n: "02", t: "We cost it before we ask you", d: "Nothing goes live until the price is known. Our new classroom at St Paul's was costed at £12,000 before a single donation came in." },
  { n: "03", t: "We buy, deliver and fit it", d: "Materials, wiring, pumps, gates, books and laptops are bought locally where possible, then installed and tested on site — not posted in a crate." },
  { n: "04", t: "The school shows us the result", d: "Headteachers report back with photos and numbers, so the next appeal is built on what actually worked." },
];

const voices = [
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
    quote: "Nice to be Nice have supported the last three schools where I have been the Headmaster since 2014. They have allowed us to greatly increase pupil numbers by providing food for school meals, school uniforms, school materials, books, sports equipment and funding for projects including school building upgrades.",
  },
];

const otherWays = [
  ["Sponsor a child's education", "Regular giving is what lets a school plan ahead. Tell us you'd like to sponsor and we'll set it up with you."],
  ["Run a fundraiser", "A bake sale, a fun run, a quiz night or a birthday appeal — we'll help you tell the story and answer questions."],
  ["Give your professional skills", "Accounting, building, IT, design or logistics: if you can offer time, we can usually use it."],
  ["Ask us a question first", "Not sure where your money would go? Email us and we'll tell you exactly which project it would fund."],
];

function CopyDetail({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);

  async function copyValue() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-t border-border py-4 first:border-t-0 first:pt-0 last:pb-0">
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{label}</p>
        <p className="mt-1 break-words font-display text-xl font-bold text-foreground">{value}</p>
      </div>
      <button
        type="button"
        onClick={() => void copyValue()}
        aria-label={`Copy ${label}`}
        className="shrink-0 rounded-full border border-border px-4 py-2 text-xs font-bold text-primary transition-colors hover:bg-secondary"
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

const ukBankDetails = [
  ["Account name", "NICE TO BE NICE"],
  ["Bank", "The Co-operative Bank"],
  ["Sort code", "08-92-99"],
  ["Account number", "67431858"],
] as const;

const internationalBankDetails = [
  ["Account name", "NICE TO BE NICE"],
  ["Bank", "The Co-operative Bank"],
  ["IBAN", "GB45CPBK08929967431858"],
  ["BIC", "CPBKGB22"],
] as const;

function Donate() {
  return (
    <Shell>
      <PageHero
        eyebrow="Your donation"
        title={<>Where every <em className="font-medium text-sun">pound</em> goes.</>}
        img="/img/new-classroom-gambia-school.webp"
      />

      {/* Intro */}
      <section className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Not a cause, a classroom</p>
          <h2 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">Your gift becomes something you can stand in.</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            We don't raise money for a general fund. Every appeal is a specific thing a school has asked for — a classroom, a water pump, a set of laptops, a term of meals — and we only buy what the school has told us it needs.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            You can donate directly by bank transfer below or through our GoFundMe appeal. The work your gift pays for is photographed, installed and reported back to you by the headteachers who use it.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Btn href="#bank-transfer">Donate by bank transfer →</Btn>
            <Btn href={GOFUNDME} variant="ghost">GoFundMe</Btn>
            <Btn href="/contact" variant="ghost">Ask us a question</Btn>
          </div>
        </div>
        <img src="/img/electricity-st-pauls-gambia.webp" alt="Electrical work completed at St Paul's School" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-soft" />
      </section>

      {/* Direct bank donations */}
      <section id="bank-transfer" className="scroll-mt-6 bg-primary py-24 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-sun">Direct to Nice to be Nice</p>
            <h2 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">Donate by bank transfer.</h2>
            <p className="mt-6 text-lg leading-relaxed text-primary-foreground/80">
              Use these details in your banking app to donate directly, without going through GoFundMe. Choose the UK or international details below and copy anything you need.
            </p>
          </div>
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <article className="rounded-3xl bg-card p-8 text-foreground shadow-soft">
              <h3 className="font-display text-2xl font-bold text-primary">UK bank transfers</h3>
              <div className="mt-6">
                {ukBankDetails.map(([label, value]) => <CopyDetail key={label} label={label} value={value} />)}
              </div>
            </article>
            <article className="rounded-3xl bg-card p-8 text-foreground shadow-soft">
              <h3 className="font-display text-2xl font-bold text-primary">International bank transfers</h3>
              <div className="mt-6">
                {internationalBankDetails.map(([label, value]) => <CopyDetail key={label} label={label} value={value} />)}
              </div>
            </article>
          </div>
          <p className="mt-8 text-sm text-primary-foreground/75">
            Need help with a transfer or want to tell us which appeal your gift is for? <a href="mailto:hello@nicetobenice.org.uk" className="font-bold text-sun underline underline-offset-4">Email our team</a>.
          </p>
        </div>
      </section>

      {/* What your donation has paid for */}
      <section className="bg-secondary py-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Already delivered</p>
          <h2 className="mt-4 max-w-3xl text-4xl font-bold leading-tight md:text-5xl">What your donations have paid for so far.</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {funded.map((f) => (
              <div key={f.t} className="rounded-3xl bg-card p-8 shadow-soft">
                <div className="font-display text-4xl font-bold text-primary">{f.n}</div>
                <div className="mt-1 text-sm font-bold uppercase tracking-wide text-accent">{f.t}</div>
                <p className="mt-4 text-muted-foreground">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it reaches a child */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">From your card to the classroom</p>
          <h2 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">How your money reaches a child.</h2>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.n} className="rounded-3xl border border-border bg-card p-8 shadow-soft">
              <div className="font-display text-3xl text-sun">{s.n}</div>
              <h3 className="mt-4 text-xl font-bold leading-snug">{s.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Current appeal */}
      <section className="bg-sun py-24 text-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">The appeal running now</p>
            <h2 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">Resources for Badumeh School.</h2>
            <p className="mt-6 text-lg leading-relaxed text-foreground/80">
              Badumeh Lower Basic School is where this charity began — the school two travellers found on the highway in 2013. This appeal buys the resources its pupils still go without, and every pound raised goes into that list.
            </p>
            <div className="mt-8 flex flex-wrap gap-8">
              <div>
                <div className="font-display text-4xl font-bold text-primary">£4,192</div>
                <div className="mt-1 text-sm font-medium text-foreground/70">raised so far</div>
              </div>
              <div>
                <div className="font-display text-4xl font-bold text-primary">£4,000</div>
                <div className="mt-1 text-sm font-medium text-foreground/70">target</div>
              </div>
              <div>
                <div className="font-display text-4xl font-bold text-primary">43</div>
                <div className="mt-1 text-sm font-medium text-foreground/70">people have given</div>
              </div>
            </div>
            <p className="mt-6 text-xs text-foreground/60">Figures as at November 2026 — the live total is always on the appeal page.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Btn href="#bank-transfer">Donate by bank transfer →</Btn>
              <Btn href={GOFUNDME} variant="ghost">GoFundMe</Btn>
              <Btn href="/news" variant="ghost">See past projects</Btn>
            </div>
          </div>
          <img src="/img/nicecover.jpg" alt="Children at Badumeh School" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-soft" />
        </div>
      </section>

      {/* Voices */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">In their words</p>
            <h2 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">The people who receive it.</h2>
          </div>
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {voices.map((v) => (
              <figure key={v.name} className="flex h-full flex-col rounded-3xl border border-border bg-card p-8 shadow-soft">
                <img src={v.img} alt={v.name} loading="lazy" className="h-24 w-24 rounded-full border-4 border-secondary bg-secondary object-cover" />
                <figcaption className="mt-4">
                  <div className="font-display text-2xl font-bold text-primary">{v.name}</div>
                  <div className="mt-1 text-sm font-medium text-muted-foreground">{v.role}</div>
                </figcaption>
                <blockquote className="mt-5 flex-1 border-t border-border pt-5 leading-relaxed text-muted-foreground">“{v.quote}”</blockquote>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Other ways to give */}
      <section className="bg-secondary py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="max-w-2xl text-4xl font-bold leading-tight md:text-5xl">Other ways to give.</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {otherWays.map(([t, d]) => (
              <div key={t} className="rounded-3xl bg-card p-8 shadow-soft">
                <h3 className="text-xl font-bold text-primary">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-sm text-muted-foreground">
            Nice to be Nice CIO is registered with the Charity Commission for England &amp; Wales, no. 1213147, and is a non-religious organisation.
            {" "}
            <a href="mailto:hello@nicetobenice.org.uk" className="font-bold text-primary hover:underline">Email us</a>
            {" "}if you'd like to know how a gift would be spent before you make it.
          </p>
        </div>
      </section>

      <DonateBand />
    </Shell>
  );
}
