import { useState, type FormEvent } from "react";
import { MailCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { newsletterSchema } from "@/lib/newsletter";
import { EMAIL } from "@/components/site";

export function NewsletterSignup() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    // A hidden field catches simple automated submissions without adding friction for supporters.
    if (String(data.get("company") ?? "")) {
      setStatus("success");
      setMessage("Thank you — your supporter preference has been saved.");
      return;
    }

    const parsed = newsletterSchema.safeParse({
      email: String(data.get("email") ?? ""),
      consent: data.get("consent") === "on",
    });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your details and try again.");
      return;
    }

    setError("");
    setStatus("submitting");

    const { error: saveError } = await supabase
      .from("newsletter_subscribers")
      .insert({ email: parsed.data.email });

    if (saveError && saveError.code !== "23505") {
      setStatus("idle");
      setError("We couldn't save your signup just now. Please try again in a moment.");
      return;
    }

    setMessage(
      saveError?.code === "23505"
        ? "You're already on our supporter list — thank you for staying involved."
        : "Thank you — you're on the list. Your preference has been saved for future project news and appeals.",
    );
    setStatus("success");
    form.reset();
  }

  return (
    <section aria-labelledby="newsletter-title" className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-sun">Supporter updates</p>
          <h2 id="newsletter-title" className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
            Good news, straight from the classroom.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-primary-foreground/85">
            Join our supporter list for project milestones, new appeals and stories from the schools your kindness supports.
          </p>
        </div>

        <div className="rounded-3xl bg-card p-7 text-foreground shadow-soft md:p-9">
          {status === "success" ? (
            <div role="status" className="flex min-h-48 flex-col items-start justify-center">
              <MailCheck aria-hidden="true" className="h-10 w-10 text-primary" />
              <h3 className="mt-5 text-2xl font-bold">Thank you for being nice.</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{message}</p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <label htmlFor="newsletter-email" className="text-sm font-bold">Email address</label>
              <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                <input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  placeholder="you@example.org"
                  className="min-w-0 flex-1 rounded-xl border border-input bg-background px-4 py-3.5 outline-none focus:border-primary focus:ring-2 focus:ring-ring/30"
                />
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-accent-foreground transition-colors hover:bg-sun disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "submitting" ? "Joining…" : "Keep me updated"}
                </button>
              </div>

              <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
                <label>Company<input name="company" type="text" tabIndex={-1} autoComplete="off" /></label>
              </div>

              <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                <input name="consent" type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-primary" />
                <span>Yes, I would like Nice to be Nice to email me charity news, project updates and appeals.</span>
              </label>

              {error && <p role="alert" className="mt-4 text-sm font-medium text-destructive">{error}</p>}
              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                Your email is kept private and is only used for supporter updates. Read our{" "}
                <a href="/privacy" className="font-bold text-primary hover:underline">privacy notice</a>. To change your preference or unsubscribe, email{" "}
                <a href={`mailto:${EMAIL}`} className="font-bold text-primary hover:underline">{EMAIL}</a>.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
