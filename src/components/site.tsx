import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import logo from "@/assets/nice-to-be-nice-logo.jpg.asset.json";

export const DONATE = "/donate";
export const GOFUNDME = "https://www.gofundme.com/f/the-children-at-badumeh-school-the-gambia";
export const EMAIL = "hello@nicetobenice.org.uk";

export const socials = [
  ["Facebook", "https://www.facebook.com/nicetoBnice"], ["Instagram", "https://www.instagram.com/nice2bniceltd/"],
  ["TikTok", "https://www.tiktok.com/@nicetobenice_uk"], ["YouTube", "https://www.youtube.com/@Nicetobenice"],
  ["LinkedIn", "https://www.linkedin.com/company/nicetobenice/"],
] as const;

const nav = [
  { to: "/about", l: "About" }, { to: "/team", l: "Team" }, { to: "/supporters", l: "Supporters" },
  { to: "/news", l: "News" }, { to: "/donate", l: "Your donation" }, { to: "/contact", l: "Contact" },
] as const;

export function Btn({ href, children, variant = "solid" }: { href: string; children: ReactNode; variant?: "solid" | "ghost" | "light" }) {
  const v = {
    solid: "bg-accent text-accent-foreground hover:bg-sun",
    ghost: "border border-ink-foreground/40 text-ink-foreground hover:bg-ink-foreground/10",
    light: "bg-primary text-primary-foreground hover:bg-ink",
  }[variant];
  const cls = `inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold tracking-wide transition-colors ${v}`;
  if (href.startsWith("/")) return <Link to={href} className={cls}>{children}</Link>;
  const ext = href.startsWith("http");
  return <a href={href} target={ext ? "_blank" : undefined} rel={ext ? "noreferrer" : undefined} className={cls}>{children}</a>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="flag-stripe h-1.5" />
      <header className="absolute inset-x-0 top-1.5 z-30">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <Link to="/" aria-label="Nice to be Nice — home" className="rounded-2xl bg-card p-1.5 shadow-soft">
            <img src={logo.url} alt="Nice to be Nice" className="h-16 w-16 rounded-xl object-contain md:h-20 md:w-20" />
          </Link>
          <nav className="hidden items-center gap-7 md:flex">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} className="text-sm font-medium text-ink-foreground/85 hover:text-sun" activeProps={{ className: "text-sun" }}>{n.l}</Link>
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
            {[{ to: "/", l: "Home" } as const, ...nav].map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block py-3 font-display text-xl">{n.l}</Link>
            ))}
            <div className="pt-4"><Btn href={DONATE}>Donate now</Btn></div>
          </div>
        )}
      </header>
    </>
  );
}

export function PageHero({ eyebrow, title, img }: { eyebrow: string; title: ReactNode; img: string }) {
  return (
    <section className="relative flex min-h-[60vh] items-end overflow-hidden">
      <img src={img} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="hero-veil absolute inset-0" />
      <div className="relative mx-auto w-full max-w-7xl px-6 pb-16 pt-40">
        <p className="animate-rise mb-4 text-xs font-bold uppercase tracking-[0.3em] text-sun">{eyebrow}</p>
        <h1 className="animate-rise max-w-4xl text-5xl font-bold leading-[1.05] text-ink-foreground md:text-7xl">{title}</h1>
      </div>
    </section>
  );
}

export function DonateBand() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-8 px-6 py-16">
        <h2 className="max-w-2xl text-3xl font-bold md:text-5xl">Every pound helps a child learn.</h2>
        <div className="flex flex-wrap gap-4">
          <Btn href={DONATE}>Donate now →</Btn>
          <Btn href="/contact" variant="ghost">Get in touch</Btn>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-3">
        <div>
          <div className="font-display text-3xl font-bold">Nice <em className="font-medium text-primary">to be</em> Nice</div>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">Supporting education in The Gambia. Registered with the Charity Commission for England & Wales, no. 1213147.</p>
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm">
          {[{ to: "/", l: "Home" } as const, ...nav].map((n) => (
            <Link key={n.to} to={n.to} className="text-foreground/80 hover:text-primary">{n.l}</Link>
          ))}
        </div>
        <div className="text-sm">
          <a href={`mailto:${EMAIL}`} className="font-bold text-primary hover:underline">{EMAIL}</a>
          <div className="mt-4 flex flex-wrap gap-4">
            {socials.map(([n, h]) => (
              <a key={n} href={h} target="_blank" rel="noreferrer" className="text-foreground/80 hover:text-primary">{n}</a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-foreground/10 py-5 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} Nice to be Nice CIO · <Link to="/privacy" className="hover:text-primary">Privacy notice</Link></div>
      <div className="flag-stripe h-1.5" />
    </footer>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      {children}
      <Footer />
    </div>
  );
}

export function meta(title: string, description: string) {
  return {
    meta: [
      { title: `${title} — Nice to be Nice` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — Nice to be Nice` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
