import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, LockKeyhole, Repeat } from "lucide-react";
import { Btn, GOFUNDME, Shell, meta } from "@/components/site";
import { DonationForm } from "@/components/donation-form";
import { SupporterProvider } from "@/components/supporter-auth";
import { currentAppeal } from "@/data/news";
import { poundsToPence } from "@/lib/donations";

type DonateSearch = { canceled?: boolean; frequency?: "once" | "monthly"; amount?: number | undefined };

export const Route = createFileRoute("/donate")({
  // Stripe sends supporters back here after a cancelled checkout or the billing portal.
  validateSearch: (search: Record<string, unknown>): DonateSearch => ({
    ...(search["canceled"] === "1" || search["canceled"] === 1 || search["canceled"] === true ? { canceled: true } : {}),
    ...(search["frequency"] === "monthly" || search["frequency"] === "once" ? { frequency: search["frequency"] } : {}),
    // Preselected by the home page's quick-give buttons, and carried back after sign-in or a cancelled checkout.
    // Set even when invalid: the router would otherwise pass the raw value through.
    amount: poundsToPence(String(search["amount"] ?? "")) ? Number(search["amount"]) : undefined,
  }),
  head: () => meta(
    "Where your donation goes",
    "See exactly how donations support children in The Gambia — classrooms, meals, uniforms, books, laptops, water and power — then give securely by card through Stripe.",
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

const assurances = [
  { Icon: LockKeyhole, t: "Card details go to Stripe, never to this website." },
  { Icon: Repeat, t: "Give once or monthly. Monthly givers can cancel at any time." },
  { Icon: BadgeCheck, t: "Registered charity in England & Wales, no. 1213147." },
];

const otherWays = [
  ["Sponsor a child's education", "Regular giving is what lets a school plan ahead. Tell us you'd like to sponsor and we'll set it up with you."],
  ["Run a fundraiser", "A bake sale, a fun run, a quiz night or a birthday appeal — we'll help you tell the story and answer questions."],
  ["Give your professional skills", "Accounting, building, IT, design or logistics: if you can offer time, we can usually use it."],
  ["Ask us a question first", "Not sure where your money would go? Email us and we'll tell you exactly which project it would fund."],
];

function Donate() {
  const { canceled, frequency, amount } = Route.useSearch();
  return (
    <Shell>
      {/* Heading and donation form share the first screen */}
      <section id="give" className="relative scroll-mt-20 overflow-hidden text-ink-foreground">
        <img src="/img/new-classroom-gambia-school.webp" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-ink/80" />
        <div className="relative mx-auto grid max-w-7xl items-start gap-10 px-6 pb-20 pt-10 md:pt-14 lg:grid-cols-[1fr_minmax(0,34rem)] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-8">
          <div className="lg:col-start-1 lg:row-start-1 lg:pt-6">
            <h1 className="text-5xl font-bold leading-[1.05] md:text-6xl lg:text-7xl">Where every <em className="font-medium text-sun">pound</em> goes.</h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-foreground/90">
              Classrooms, meals, uniforms, books, laptops, water and power for schools in The Gambia.
            </p>
          </div>
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <SupporterProvider>
            <DonationForm key={`${frequency ?? "once"}-${amount ?? 10}`} initialFrequency={frequency ?? "once"} initialAmount={String(amount ?? 10)} canceled={canceled ?? false} />
          </SupporterProvider>
          </div>
          <div className="lg:col-start-1 lg:row-start-2">
            <ul className="grid gap-4">
              {assurances.map(({ Icon, t }) => (
                <li key={t} className="flex items-center gap-3"><Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-sun" />{t}</li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-ink-foreground/85">
              Want to name an appeal for your gift? <a href="mailto:hello@nicetobenice.org.uk" className="font-bold text-sun underline underline-offset-4">Email our team</a>.
            </p>
          </div>
        </div>
      </section>

      {/* How a gift travels */}
      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-2">
        <div className="self-start lg:sticky lg:top-28">
          <h2 className="text-4xl font-bold leading-tight md:text-5xl">Your gift becomes something you can stand in.</h2>
          <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-muted-foreground">
            We don't raise money for a general fund. Every appeal is a specific thing a school has asked for, and we only buy what the school has told us it needs.
          </p>
          <img src="/img/electricity-st-pauls-gambia.webp" alt="Electrical work completed at St Paul's School" loading="lazy" className="mt-8 aspect-[4/3] w-full rounded-3xl object-cover shadow-soft" />
        </div>
        <ol className="self-center">
          {steps.map((s) => (
            <li key={s.n} className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-border py-8 last:border-b">
              <span aria-hidden="true" className="font-display text-3xl font-bold text-accent">{Number(s.n)}</span>
              <div>
                <h3 className="text-2xl font-bold leading-snug">{s.t}</h3>
                <p className="mt-3 max-w-[58ch] leading-relaxed text-muted-foreground">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* What your donation has paid for */}
      <section className="bg-secondary py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="max-w-3xl text-4xl font-bold leading-tight md:text-5xl">What your donations have paid for so far.</h2>
          <dl className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {funded.map((f) => (
              <div key={f.t} className="border-t border-foreground/20 py-7">
                <dt className="flex flex-wrap items-baseline gap-x-3">
                  <span className="font-display text-4xl font-bold text-ink">{f.n}</span>
                  <span className="font-bold">{f.t}</span>
                </dt>
                <dd className="mt-3 text-muted-foreground">{f.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Current appeal */}
      <section className="bg-sun py-24 text-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl font-bold leading-tight md:text-5xl">Appeal running now: {currentAppeal.title}.</h2>
            <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-foreground/85">
              Badumeh Lower Basic School is where this charity began: the school two travellers found on the highway in 2013. This appeal buys the resources its pupils still go without.
            </p>
            <div className="mt-8 max-w-md">
              <p className="flex flex-wrap items-baseline gap-x-3">
                <span className="font-display text-5xl font-bold text-ink">£{currentAppeal.raised.toLocaleString("en-GB")}</span>
                <span className="font-semibold">raised of a £{currentAppeal.target.toLocaleString("en-GB")} target</span>
              </p>
              <div aria-hidden="true" className="mt-4 h-3 overflow-hidden rounded-full bg-ink/15">
                <div className="h-full rounded-full bg-primary" style={{ width: `${Math.min(100, (currentAppeal.raised / currentAppeal.target) * 100)}%` }} />
              </div>
              <p className="mt-3 text-sm font-semibold">{currentAppeal.donors} people have given.{currentAppeal.raised >= currentAppeal.target ? " Target reached." : ""}</p>
              <p className="mt-1 text-xs text-foreground/70">Figures as at {currentAppeal.updated}. The live total is on the appeal page.</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Btn href="#give">Give by card</Btn>
              <Btn href={GOFUNDME} variant="light">Give on GoFundMe</Btn>
            </div>
          </div>
          <img src={currentAppeal.img} alt="Children at Badumeh School" loading="lazy" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-soft" />
        </div>
      </section>

      {/* Voices */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <h2 className="text-4xl font-bold leading-tight md:text-5xl">The people who receive it.</h2>
        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          {voices.map((v) => (
            <figure key={v.name} className="border-t border-border pt-8">
              <blockquote className="max-w-[60ch] text-lg leading-relaxed">“{v.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-4">
                <img src={v.img} alt="" loading="lazy" className="h-16 w-16 shrink-0 rounded-full bg-secondary object-cover" />
                <div>
                  <div className="font-display text-xl font-bold text-primary">{v.name}</div>
                  <div className="text-sm text-muted-foreground">{v.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Other ways to give */}
      <section className="bg-secondary py-24">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-4xl font-bold leading-tight md:text-5xl">Other ways to give.</h2>
          <ul className="mt-10">
            {otherWays.map(([t, d]) => (
              <li key={t} className="border-t border-foreground/20 last:border-b">
                <a href={`mailto:hello@nicetobenice.org.uk?subject=${encodeURIComponent(t!)}`} className="group grid gap-2 py-6 md:grid-cols-[17rem_1fr] md:gap-8">
                  <span className="text-lg font-bold text-primary group-hover:underline">{t}</span>
                  <span className="text-muted-foreground">{d}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-10"><Btn href="#give" variant="light">Back to the donation form</Btn></div>
        </div>
      </section>
    </Shell>
  );
}
