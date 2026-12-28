import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";

export const DONATE = "/donate";
const LOGO = "/img/nice-to-be-nice-logo.png";
export const GOFUNDME = "https://www.gofundme.com/f/the-children-at-badumeh-school-the-gambia";
export const EMAIL = "hello@nicetobenice.org.uk";

export const socials = [
  ["Facebook", "https://www.facebook.com/nicetoBnice"], ["Instagram", "https://www.instagram.com/nice2bniceltd/"],
  ["TikTok", "https://www.tiktok.com/@nicetobenice_uk"], ["YouTube", "https://www.youtube.com/@Nicetobenice"],
  ["LinkedIn", "https://www.linkedin.com/company/nicetobenice/"],
] as const;

const nav = [
  { to: "/about", l: "About" }, { to: "/team", l: "Team" }, { to: "/supporters", l: "Supporters" },
  { to: "/news", l: "News" }, { href: "https://nhyfbb-c1.myshopify.com/", l: "Shop" }, { to: "/contact", l: "Contact" },
] as const;

type NavEntry = (typeof nav)[number] | { readonly to: "/"; readonly l: "Home" };

// The shop is the charity's Shopify store, so it opens there in a new tab.
function NavItem({ item, className, activeClass = "", onClick }: { item: NavEntry; className: string; activeClass?: string; onClick?: () => void }) {
  if ("href" in item) return <a href={item.href} target="_blank" rel="noreferrer" className={className} onClick={onClick}>{item.l}</a>;
  return <Link to={item.to} className={className} activeProps={{ className: activeClass }} activeOptions={{ exact: item.to === "/" }} onClick={onClick}>{item.l}</Link>;
}

export function Btn({ href, children, variant = "solid" }: { href: string; children: ReactNode; variant?: "solid" | "ghost" | "light" | "outline" }) {
  const v = {
    solid: "bg-accent text-accent-foreground hover:bg-sun hover:text-ink",
    ghost: "border border-ink-foreground/40 text-ink-foreground hover:bg-ink-foreground/10",
    outline: "border border-foreground/40 text-foreground hover:bg-foreground/10",
    light: "bg-primary text-primary-foreground hover:bg-ink",
  }[variant];
  const cls = `inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold tracking-wide transition-colors ${v}`;
  if (href.startsWith("/")) return <Link to={href} className={cls}>{children}</Link>;
  const ext = href.startsWith("http");
  return <a href={href} target={ext ? "_blank" : undefined} rel={ext ? "noreferrer" : undefined} className={cls}>{children}</a>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    // Close the phone menu once the desktop navigation takes over, so it doesn't reappear later.
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);
  const pill = "inline-flex h-11 items-center justify-center gap-2 rounded-full text-sm font-bold transition-colors";
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <div className="flag-stripe h-1.5" />
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link to="/" aria-label="Nice to be Nice — home" onClick={() => setOpen(false)} className="shrink-0">
          <img src={LOGO} alt="Nice to be Nice" width={280} height={270} className="h-16 w-auto" />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {nav.map((n) => (
            <NavItem key={n.l} item={n} className="border-b-2 border-transparent py-2 text-[0.95rem] font-semibold text-foreground hover:text-primary" activeClass="!border-primary !text-primary" />
          ))}
          <Link to={DONATE} className={`${pill} px-5 bg-accent text-accent-foreground hover:bg-ink`}>Donate</Link>
        </nav>
        <div className="flex items-center gap-2 lg:hidden">
          <Link to={DONATE} onClick={() => setOpen(false)} className={`${pill} w-24 bg-accent text-accent-foreground sm:w-28`}>Donate</Link>
          <button type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)} className={`${pill} w-24 border-2 border-foreground/25 text-foreground sm:w-28`}>
            {open ? <X aria-hidden="true" className="h-4 w-4" /> : <Menu aria-hidden="true" className="h-4 w-4" />}
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      <nav id="mobile-menu" hidden={!open} aria-label="Main" className="max-h-[calc(100dvh-5.5rem)] overflow-y-auto border-t border-border bg-background px-4 pb-3 sm:px-6 lg:hidden">
        {[{ to: "/", l: "Home" } as const, ...nav].map((n) => (
          <NavItem key={n.l} item={n} onClick={() => setOpen(false)} className="flex h-14 items-center border-b border-border text-lg font-semibold last:border-b-0" activeClass="text-primary" />
        ))}
      </nav>
    </header>
  );
}

export function PageHero({ eyebrow, title, img }: { eyebrow?: string; title: ReactNode; img: string }) {
  return (
    <section className="relative flex min-h-[52vh] items-end overflow-hidden">
      <img src={img} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="hero-veil absolute inset-0" />
      <div className="relative mx-auto w-full max-w-7xl px-6 pb-14 pt-24">
        {eyebrow && <p className="animate-rise mb-4 text-base font-bold text-sun">{eyebrow}</p>}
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
  const link = "flex min-h-11 items-center text-foreground/85 hover:text-primary md:min-h-9";
  const heading = "mb-2 font-sans text-base font-bold tracking-normal text-foreground";
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 px-6 py-16 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="col-span-2 lg:col-span-1">
          <img src={LOGO} alt="Nice to be Nice" width={280} height={270} loading="lazy" className="h-28 w-auto" />
          <p className="mt-5 max-w-xs leading-relaxed text-foreground/80">Supporting education in The Gambia.</p>
          <div className="mt-6"><Btn href={DONATE} variant="light">Donate now</Btn></div>
        </div>
        <nav aria-label="Explore">
          <h2 className={heading}>Explore</h2>
          {[{ to: "/", l: "Home" } as const, ...nav.filter((n) => !("to" in n && n.to === "/contact"))].map((n) => (
            <NavItem key={n.l} item={n} className={link} />
          ))}
        </nav>
        <nav aria-label="Get involved">
          <h2 className={heading}>Get involved</h2>
          <a href={GOFUNDME} target="_blank" rel="noreferrer" className={link}>GoFundMe appeal</a>
          <Link to="/contact" className={link}>Contact us</Link>
        </nav>
        <div className="col-span-2 lg:col-span-1">
          <h2 className={heading}>Follow us</h2>
          <div className="grid grid-cols-2 gap-x-6 lg:grid-cols-1">
            {socials.map(([n, h]) => (
              <a key={n} href={h} target="_blank" rel="noreferrer" className={link}>{n}</a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-foreground/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-sm text-foreground/75 lg:flex-row lg:items-center lg:justify-between">
          <p>© {new Date().getFullYear()} Nice to be Nice CIO · Registered with the Charity Commission for England &amp; Wales, no. 1213147</p>
          <p className="flex flex-wrap gap-x-5 gap-y-2">
            <a href={`mailto:${EMAIL}`} className="font-bold text-primary hover:underline">{EMAIL}</a>
            <Link to="/privacy" className="hover:text-primary">Privacy notice</Link>
          </p>
        </div>
      </div>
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
