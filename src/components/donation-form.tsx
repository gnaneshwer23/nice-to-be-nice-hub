import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Heart, LockKeyhole, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createMonthlyDonation, createOneOffDonation, manageMonthlyDonation } from "@/lib/donations.functions";
import { poundsToPence, type DonationInput } from "@/lib/donations";
import { useSupporter, SupporterSignIn, SupporterSignOut } from "./supporter-auth";

export function DonationForm({ initialFrequency = "once", initialAmount = "10", canceled = false }: { initialFrequency?: "once" | "monthly"; initialAmount?: string; canceled?: boolean }) {
  const [frequency, setFrequency] = useState<DonationInput["frequency"]>(initialFrequency);
  const preset = ["5", "10", "15"].includes(initialAmount);
  const [choice, setChoice] = useState(preset ? initialAmount : "custom");
  const [custom, setCustom] = useState(preset ? "" : initialAmount);
  const [validation, setValidation] = useState("");
  const { user, ready } = useSupporter();
  const once = useServerFn(createOneOffDonation);
  const monthly = useServerFn(createMonthlyDonation);
  const manage = useServerFn(manageMonthlyDonation);
  const checkout = useMutation({
    mutationFn: (data: DonationInput) => data.frequency === "monthly"
      ? monthly({ data: { ...data, frequency: "monthly" } })
      : once({ data: { ...data, frequency: "once" } }),
    onSuccess: ({ url }) => window.location.assign(url),
  });
  const portal = useMutation({ mutationFn: () => manage(), onSuccess: ({ url }) => window.location.assign(url) });
  const amount = poundsToPence(choice === "custom" ? custom : choice);
  function submit(event: FormEvent) {
    event.preventDefault();
    if (!amount) { setValidation("Enter an amount of at least £1, using no more than two decimal places."); return; }
    if (frequency === "monthly" && !user) return;
    setValidation("");
    checkout.mutate({ amount, frequency, requestId: crypto.randomUUID() });
  }
  return <div className="rounded-3xl bg-card p-6 text-foreground shadow-soft sm:p-10">
    <div className="flex items-center gap-3"><Heart className="size-7 text-primary" aria-hidden="true"/><h2 className="font-display text-3xl font-bold">Make your gift</h2></div>
        {canceled && <p role="status" className="mt-5 rounded-xl bg-secondary p-4 text-sm">You left checkout before completing your donation. You can try again below.</p>}
    <form onSubmit={submit} className="mt-6 space-y-6">
      <fieldset disabled={checkout.isPending || portal.isPending}>
        <legend className="mb-3 text-sm font-bold">How often would you like to give?</legend>
        <div className="grid grid-cols-2 gap-3">
          {(["once", "monthly"] as const).map(value => <label key={value} className={`cursor-pointer rounded-xl border-2 p-4 text-center text-sm font-bold transition-colors hover:border-primary has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2 ${frequency === value ? "border-primary bg-secondary text-primary" : "border-border"}`}>
            <input type="radio" name="frequency" value={value} checked={frequency === value} onChange={() => { setFrequency(value); checkout.reset(); }} className="sr-only"/>
            {value === "once" ? "One-off" : "Monthly"}
          </label>)}
        </div>
      </fieldset>
      <fieldset disabled={checkout.isPending || portal.isPending}>
        <legend className="mb-3 text-sm font-bold">Your donation amount (GBP)</legend>
        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {["5", "10", "15", "custom"].map(value => <label key={value} className={`cursor-pointer rounded-xl border-2 px-1 py-4 text-center text-lg font-bold transition-colors hover:border-primary has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2 ${choice === value ? "border-primary bg-secondary text-primary" : "border-border"}`}>
            <input type="radio" name="amount" value={value} checked={choice === value} onChange={() => { setChoice(value); setValidation(""); checkout.reset(); }} className="sr-only"/>
            {value === "custom" ? "Other" : `£${value}`}
          </label>)}
        </div>
        {choice === "custom" && <div className="mt-4"><label htmlFor="custom-donation" className="text-sm font-bold">Your own amount (£)</label><input id="custom-donation" autoFocus inputMode="decimal" value={custom} onChange={event => setCustom(event.target.value)} placeholder="e.g. 20.00" className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3" aria-describedby="custom-hint"/><p id="custom-hint" className="mt-2 text-sm text-muted-foreground">Minimum £1. Your gift is charged in pounds.</p></div>}
      </fieldset>
      {frequency === "monthly" && <p className="rounded-xl bg-secondary p-4 text-sm leading-relaxed">Your chosen amount will be charged today and every month until you cancel. Sign in here any time and choose “Manage monthly giving” to cancel before your next payment.</p>}
      {frequency === "monthly" && !user ? <div className="space-y-4"><p className="text-sm font-bold">{ready ? "Sign in to start and manage monthly giving." : "Checking your sign-in…"}</p>{ready && <SupporterSignIn amount={amount ? amount / 100 : undefined}/>}</div> : <Button type="submit" disabled={checkout.isPending || portal.isPending || !ready} className="h-14 w-full rounded-full text-base font-bold">
        <LockKeyhole aria-hidden="true"/>{checkout.isPending ? "Opening Stripe…" : amount ? `Donate £${(amount / 100).toFixed(amount % 100 ? 2 : 0)}${frequency === "monthly" ? " monthly" : " now"}` : "Donate now"}
      </Button>}
      {(validation || checkout.error) && <p role="alert" className="text-sm text-destructive">{validation || (checkout.error instanceof Error ? checkout.error.message : "Your donation couldn't be started. Please try again.")}</p>}
    </form>
    <div className="mt-5 border-t border-border pt-5 text-center"><p className="flex items-center justify-center gap-2 text-sm font-bold"><CreditCard className="size-4" aria-hidden="true"/>Secure payments by Stripe</p><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Cards, Apple Pay and Google Pay where supported by your device and Stripe. Available methods appear at checkout.</p><p className="mt-3 text-sm text-muted-foreground">Payment details are entered on Stripe, not this website. <Link to="/privacy" className="underline">Privacy notice</Link></p></div>
    {user && <div className="mt-6 space-y-3 border-t border-border pt-5"><p className="break-words text-sm text-muted-foreground">Signed in as {user.email}</p><Button type="button" variant="outline" disabled={portal.isPending || checkout.isPending} onClick={() => portal.mutate()} className="w-full rounded-full">{portal.isPending ? "Opening giving account…" : "Manage monthly giving"}</Button>{portal.error && <p role="alert" className="text-sm text-destructive">{portal.error.message}</p>}<SupporterSignOut/></div>}
    {!user && frequency === "once" && <button type="button" className="mt-6 w-full text-center text-sm font-bold text-primary underline" onClick={() => setFrequency("monthly")}>Already give monthly? Sign in to manage your giving</button>}
  </div>;
}