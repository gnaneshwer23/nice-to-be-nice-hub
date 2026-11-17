import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Check } from "lucide-react";
import { DonateBand, PageHero, Shell, meta } from "@/components/site";
import { getNewsPost } from "@/data/news";

export const Route = createFileRoute("/news/$slug")({
  loader: ({ params }) => {
    const post = getNewsPost(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => meta(
    loaderData?.title ?? "News story",
    loaderData?.description ?? "A project update from Nice to be Nice in The Gambia.",
  ),
  component: NewsStory,
});

function NewsStory() {
  const post = Route.useLoaderData();

  return (
    <Shell>
      <PageHero eyebrow={post.date ? `${post.tag} · ${post.date}` : post.tag} title={post.title} img={post.img} />

      <article className="mx-auto max-w-5xl px-6 py-20 md:py-24">
        <Link to="/news" className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline">
          <ArrowLeft aria-hidden="true" className="h-4 w-4" /> All news and projects
        </Link>

        <p className="mt-10 font-display text-2xl font-medium leading-relaxed text-foreground md:text-3xl">
          {post.intro}
        </p>

        <ul className="mt-10 grid gap-4 rounded-3xl bg-secondary p-7 sm:grid-cols-3 md:p-9">
          {post.facts.map((fact) => (
            <li key={fact} className="flex items-start gap-3 text-sm font-bold leading-relaxed">
              <Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-primary" /> {fact}
            </li>
          ))}
        </ul>

        <div className="mt-14 space-y-14">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-3xl font-bold leading-tight text-primary md:text-4xl">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-5 text-lg leading-relaxed text-muted-foreground">{paragraph}</p>
              ))}
            </section>
          ))}
        </div>

        <figure className="mt-14 overflow-hidden rounded-3xl bg-card shadow-soft">
          <img src={post.img} alt={post.imageAlt} className="aspect-[16/9] w-full object-cover" loading="lazy" />
          <figcaption className="px-6 py-4 text-sm text-muted-foreground">{post.title} — Nice to be Nice in The Gambia.</figcaption>
        </figure>
      </article>

      <DonateBand />
    </Shell>
  );
}
