import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Shell, PageHero, meta } from "@/components/site";
import { verifyDonationPayment } from "@/lib/donations.functions";

export const Route = createFileRoute("/donation-result")({
  validateSearch: (search: Record<string, unknown>): { session_id?: string; proof?: string } => ({
    ...(typeof search["session_id"] === "string" ? { session_id: search["session_id"] } : {}),
    ...(typeof search["proof"] === "string" ? { proof: search["proof"] } : {}),
  }),
  head: () => ({ ...meta("Your donation", "Check the status of your donation to Nice to be Nice."), meta: [...meta("Your donation", "Check the status of your donation to Nice to be Nice.").meta, { name: "robots", content: "noindex, nofollow" }, { name: "referrer", content: "no-referrer" }] }),
  component: DonationResult,
});

function DonationResult() {
  const { session_id, proof } = Route.useSearch();
  const verify = useServerFn(verifyDonationPayment);
  const result = useQuery({
    queryKey: ["donation-result", session_id, proof],
    queryFn: () => verify({ data: { sessionId: session_id ?? "", proof: proof ?? "" } }),
    enabled: Boolean(session_id && proof), retry: false, gcTime: 0, refetchOnWindowFocus: false,
  });
  return <Shell><PageHero eyebrow="Your donation" title={<>Thank you for <em className="font-medium text-sun">caring.</em></>} img="/img/new-classroom-gambia-school.webp"/><section className="mx-auto max-w-3xl px-6 py-20" aria-live="polite">
    {!session_id || !proof ? <><h2 className="text-3xl font-bold">No donation to verify.</h2><p className="mt-4 text-muted-foreground">Start from our donation page to give securely through Stripe.</p></>
      : result.isPending ? <p>Checking your donation with Stripe…</p>
      : result.isError ? <><h2 className="text-3xl font-bold">We couldn’t verify your donation.</h2><p className="mt-4 text-muted-foreground">Please check your Stripe receipt before donating again. If you need help, email hello@nicetobenice.org.uk.</p><button type="button" className="mt-5 font-bold text-primary underline" onClick={() => void result.refetch()}>Check again</button></>
      : result.data?.paid ? <><h2 className="text-3xl font-bold">Your donation is confirmed.</h2><p className="mt-4 text-muted-foreground">Thank you for supporting children’s education in The Gambia.{result.data.monthly ? " Your donation will repeat monthly until you cancel. Sign in on our donation page to manage your giving." : " This was a one-off donation."}</p></>
      : <><h2 className="text-3xl font-bold">Your payment is not yet confirmed.</h2><p className="mt-4 text-muted-foreground">Please check your Stripe receipt before trying again.</p><button type="button" className="mt-5 font-bold text-primary underline" onClick={() => void result.refetch()}>Check again</button></>}
    <Link to="/donate" className="mt-8 inline-flex rounded-full bg-primary px-7 py-3 font-bold text-primary-foreground">Back to donations</Link>
  </section></Shell>;
}