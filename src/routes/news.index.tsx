import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Btn, DONATE, DonateBand, PageHero, Shell, meta } from "@/components/site";
import { NewsletterSignup } from "@/components/newsletter";
import { currentAppeal, newsPosts } from "@/data/news";

export const Route = createFileRoute("/news/")({
  head: () => meta("News, projects & appeals", "Read full project stories, follow the current Badumeh School appeal and join Nice to be Nice supporter updates."),
  component: News,
});

function News() {
  const first = newsPosts[0]!;
  const rest = newsPosts.slice(1);
  const progress = Math.min(100, Math.round((currentAppeal.raised / currentAppeal.target) * 100));

  return (
    <Shell>
      <PageHero eyebrow="News, projects & appeals" title={<>Follow what your kindness is <em className="font-medium text-sun">building.</em></>} img="/img/water-project.webp" />

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Latest from the charity</p>
            <h2 className="mt-4 text-4xl font-bold md:text-5xl">Stories behind the headlines.</h2>
          </div>
          <p className="max-w-md text-muted-foreground">Explore what each project involved, why it mattered and what supporters helped deliver.</p>
        </div>

        <article className="mt-12 grid overflow-hidden rounded-3xl bg-card shadow-soft lg:grid-cols-2">
          <img src={first.img} alt={first.imageAlt} className="aspect-[4/3] h-full w-full object-cover" />
          <div className="flex flex-col justify-center p-8 md:p-10">
            <p className="text-xs font-bold uppercase tracking-widest text-accent">{first.tag}</p>
            <h3 className="mt-3 text-3xl font-bold md:text-4xl">{first.title}</h3>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{first.description}</p>
            <Link to="/news/$slug" params={{ slug: first.slug }} className="mt-7 inline-flex items-center gap-2 font-bold text-primary hover:underline">
              Read the full story <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </article>
      </section>

      <section aria-labelledby="current-appeal" className="bg-sun py-24 text-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
          <img src={currentAppeal.img} alt="Children at Badumeh Lower Basic School" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-soft" />
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Current appeal</p>
            <h2 id="current-appeal" className="mt-4 text-4xl font-bold leading-tight md:text-5xl">{currentAppeal.title}.</h2>
            <p className="mt-3 text-sm font-bold uppercase tracking-wide text-foreground/60">{currentAppeal.school}</p>
            <p className="mt-6 text-lg leading-relaxed text-foreground/80">{currentAppeal.description}</p>

            <div className="mt-8 rounded-3xl bg-card p-7 shadow-soft">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="font-display text-4xl font-bold text-primary">£{currentAppeal.raised.toLocaleString("en-GB")}</span>
                  <span className="ml-2 text-sm text-muted-foreground">raised of £{currentAppeal.target.toLocaleString("en-GB")}</span>
                </div>
                <span className="text-sm font-bold text-primary">{currentAppeal.donors} donors</span>
              </div>
              <div role="progressbar" aria-label="Appeal progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} className="mt-5 h-3 overflow-hidden rounded-full bg-secondary">
                <div className="h-full rounded-full bg-primary" style={{ width: `${progress}%` }} />
              </div>
              <p className="mt-3 text-xs text-muted-foreground">Figures as at {currentAppeal.updated}; the live total is on the appeal page.</p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Btn href={DONATE}>Give through GoFundMe →</Btn>
              <Btn href="/donate" variant="ghost">How donations help</Btn>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Our project archive</p>
        <h2 className="mt-4 max-w-2xl text-4xl font-bold md:text-5xl">More work made possible by supporters.</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <article key={post.slug} className="group flex h-full flex-col overflow-hidden rounded-3xl bg-card shadow-soft">
              <Link to="/news/$slug" params={{ slug: post.slug }} className="flex h-full flex-col">
                <div className="overflow-hidden">
                  <img src={post.img} alt={post.imageAlt} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <p className="text-xs font-bold uppercase tracking-widest text-accent">{post.date ? `${post.tag} · ${post.date}` : post.tag}</p>
                  <h3 className="mt-3 text-2xl font-bold">{post.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{post.description}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary group-hover:underline">
                    Read the story <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <NewsletterSignup />
      <DonateBand />
    </Shell>
  );
}
