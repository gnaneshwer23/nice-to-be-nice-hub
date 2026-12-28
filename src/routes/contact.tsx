import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Btn, DONATE, EMAIL, PageHero, Shell, meta, socials } from "@/components/site";

export const Route = createFileRoute("/contact")({
  head: () => meta("Contact us", "Get in touch with Nice to be Nice to donate, volunteer, sponsor a child or partner with us."),
  component: Contact,
});

const field = "w-full rounded-xl border border-input bg-card px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-ring/30";

function Contact() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const first = String(f.get("first") ?? "").trim();
    const last = String(f.get("last") ?? "").trim();
    const email = String(f.get("email") ?? "").trim();
    const msg = String(f.get("message") ?? "").trim();
    if (!first || !last || !/^\S+@\S+\.\S+$/.test(email)) { setError("Please enter your name and a valid email."); return; }
    setError("");
    setBusy(true);
    const { error: saveError } = await supabase.from("contact_submissions").insert({ first_name: first, last_name: last, email: email.toLowerCase(), message: msg });
    setBusy(false);
    if (saveError) { setError(`We couldn't send your message just now. Please try again or email ${EMAIL}.`); return; }
    form.reset();
    setSent(true);
  }
  return (
    <Shell>
      <PageHero eyebrow="Contact us" title={<>We'd love to <em className="font-medium text-sun">hear from you.</em></>} img="/img/kids_with_supplies.jpg" />
      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-[1.3fr_1fr]">
        <form onSubmit={submit} noValidate className="rounded-3xl bg-card p-8 shadow-soft md:p-10">
          <h2 className="text-3xl font-bold">Get in contact</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium">First name *<input name="first" required maxLength={60} className={field} /></label>
            <label className="grid gap-2 text-sm font-medium">Last name *<input name="last" required maxLength={60} className={field} /></label>
          </div>
          <label className="mt-5 grid gap-2 text-sm font-medium">Email *<input name="email" type="email" required maxLength={120} className={field} /></label>
          <label className="mt-5 grid gap-2 text-sm font-medium">Message<textarea name="message" rows={6} maxLength={2000} className={field} /></label>
          {error && <p role="alert" className="mt-4 text-sm text-destructive">{error}</p>}
          {sent && <p role="status" className="mt-4 text-sm text-primary">Thank you — your message has been sent to our team. We'll reply by email.</p>}
          <p className="mt-4 text-xs text-muted-foreground">We use your details only to reply to you. See our <a href="/privacy" className="font-bold text-primary hover:underline">privacy notice</a>.</p>
          <button type="submit" disabled={busy} className="mt-6 rounded-full bg-primary px-8 py-3.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-ink">{busy ? "Sending…" : "Send message"}</button>
        </form>
        <aside className="space-y-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Email</p>
            <a href={`mailto:${EMAIL}`} className="mt-3 block break-words font-display text-lg font-bold hover:text-primary sm:text-2xl md:text-3xl">{EMAIL}</a>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Follow us</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {socials.map(([n, h]) => (
                <a key={n} href={h} target="_blank" rel="noreferrer" className="rounded-full border border-border px-4 py-2 text-sm hover:border-primary hover:text-primary">{n}</a>
              ))}
            </div>
          </div>
          <div className="rounded-3xl bg-secondary p-8 text-secondary-foreground">
            <h3 className="text-2xl font-bold">Prefer to give directly?</h3>
            <p className="mt-3 text-muted-foreground">Every pound brings hope and essential resources to children in The Gambia.</p>
            <div className="mt-6"><Btn href={DONATE}>Donate now →</Btn></div>
          </div>
        </aside>
      </section>
    </Shell>
  );
}
