import { z } from "zod";
import { donationPortal, donationPrices, donationProducts, isPaidDonation, ownsCustomer, type DonationInput } from "./donations";

const customerSchema = z.object({ id: z.string(), metadata: z.record(z.string(), z.string()) });
const sessionSchema = z.object({
  id: z.string(), url: z.string().nullable().optional(), status: z.string().nullable(),
  payment_status: z.string(), currency: z.string().nullable(),
  metadata: z.record(z.string(), z.string()).nullable(),
});

// The documented name is STRIPE_SECRET_KEY; the other spellings are accepted so a secret added in the
// Cloudflare dashboard under a slightly different name still works.
export function stripeSecretKey(): string | undefined {
  return process.env["STRIPE_SECRET_KEY"] || process.env["STRIPE_API_KEY"] || process.env["STRIPE-API-KEY"] || undefined;
}

async function stripeRequest(path: string, body?: URLSearchParams, idempotencyKey?: string): Promise<unknown> {
  const key = stripeSecretKey();
  if (!key) throw new Error("Donation payments are not configured yet. Please contact our team.");
  const headers = new Headers({ Authorization: `Bearer ${key}`, "Stripe-Version": "2025-08-27.basil" });
  if (body) headers.set("Content-Type", "application/x-www-form-urlencoded");
  if (idempotencyKey) headers.set("Idempotency-Key", idempotencyKey);
  let response: Response;
  try {
    response = await fetch(`https://api.stripe.com/v1/${path}`, {
      method: body ? "POST" : "GET", headers, ...(body ? { body } : {}), signal: AbortSignal.timeout(20000),
    });
  } catch (error) {
    // Network failures and timeouts: log the detail, show the donor a plain message.
    console.error("Stripe donation request failed", path.split("?")[0], error instanceof Error ? error.message : error);
    throw new Error("We couldn't reach Stripe. Please try again or contact our team.");
  }
  if (!response.ok) {
    // Never return provider payloads, customer details or credentials to the browser.
    console.error("Stripe donation request failed", response.status, path.split("?")[0]);
    throw new Error("We couldn't reach Stripe. Please try again or contact our team.");
  }
  return response.json();
}

export function donationOrigin(origin: string): string {
  const url = new URL(origin);
  const allowed = [
    "https://nicetobenice.org.uk",
    "https://www.nicetobenice.org.uk",
    "http://localhost:8080",
    "http://127.0.0.1:8080",
    ...(process.env["DONATION_ORIGINS"]?.split(",").map(origin => origin.trim()).filter(Boolean) ?? []),
  ];
  // Cloudflare Workers preview URLs for this worker, e.g. https://nice-to-be-nice.<account>.workers.dev
  const workersPreview = /^https:\/\/nice-to-be-nice(-[a-z0-9-]+)?\.[a-z0-9-]+\.workers\.dev$/;
  if (!allowed.includes(url.origin) && !workersPreview.test(url.origin)) throw new Error("Please donate from the Nice to be Nice website.");
  return url.origin;
}

async function priceFor(data: DonationInput): Promise<string> {
  const preset = donationPrices[data.frequency][data.amount];
  if (preset) return preset;
  // Custom amounts become reusable catalog prices, not inline price_data.
  const lookupKey = `ntbn_${data.frequency}_gbp_${data.amount}`;
  const query = new URLSearchParams({ "lookup_keys[0]": lookupKey, active: "true", limit: "1" });
  const existing = z.object({ data: z.array(z.object({ id: z.string() })) }).parse(await stripeRequest(`prices?${query}`));
  const found = existing.data[0];
  if (found) return found.id;
  const body = new URLSearchParams({
    currency: "gbp", product: donationProducts[data.frequency], unit_amount: String(data.amount), lookup_key: lookupKey,
  });
  if (data.frequency === "monthly") body.set("recurring[interval]", "month");
  return z.object({ id: z.string() }).parse(await stripeRequest("prices", body, `ntbn-price-${lookupKey}`)).id;
}

async function findCustomer(userId: string, email: string): Promise<string | null> {
  let cursor: string | undefined;
  do {
    const params = new URLSearchParams({ email, limit: "100" });
    if (cursor) params.set("starting_after", cursor);
    const page = z.object({ data: z.array(customerSchema), has_more: z.boolean() }).parse(await stripeRequest(`customers?${params}`));
    const found = page.data.find(customer => ownsCustomer(customer, userId));
    if (found) return found.id;
    cursor = page.has_more ? page.data.at(-1)?.id : undefined;
  } while (cursor);
  return null;
}

async function monthlyCustomer(userId: string, email: string): Promise<string> {
  const existing = await findCustomer(userId, email);
  if (existing) return existing;
  const body = new URLSearchParams({ email, "metadata[ntbn_user_id]": userId });
  return customerSchema.parse(await stripeRequest("customers", body, `ntbn-customer-${userId}`)).id;
}

export async function createDonation(data: DonationInput, origin: string, supporter?: { userId: string; email: string }) {
  if (data.frequency === "monthly" && !supporter) throw new Error("Please sign in to set up a monthly donation.");
  const base = donationOrigin(origin);
  const price = await priceFor(data);
  const customer = supporter ? await monthlyCustomer(supporter.userId, supporter.email) : null;
  // A one-donation capability prevents anyone querying other donors' payment status.
  const proof = data.requestId;
  const body = new URLSearchParams({
    mode: data.frequency === "monthly" ? "subscription" : "payment",
    "line_items[0][price]": price, "line_items[0][quantity]": "1",
    success_url: `${base}/donation-result?session_id={CHECKOUT_SESSION_ID}&proof=${proof}`,
    cancel_url: `${base}/donate?canceled=1&frequency=${data.frequency}&amount=${data.amount / 100}#give`,
    "metadata[ntbn_donation]": "1", "metadata[ntbn_proof]": proof,
    "metadata[ntbn_frequency]": data.frequency, "automatic_tax[enabled]": "false",
    "custom_text[submit][message]": data.frequency === "monthly"
      ? "Your donation repeats every month until you cancel. Manage or cancel from the Nice to be Nice donation page."
      : "Thank you for supporting education in The Gambia.",
  });
  if (customer) body.set("customer", customer);
  if (data.frequency === "monthly" && supporter) {
    body.set("subscription_data[metadata][ntbn_user_id]", supporter.userId);
  }
  const session = sessionSchema.parse(await stripeRequest("checkout/sessions", body, `ntbn-session-${data.requestId}-${data.frequency}-${data.amount}`));
  if (!session.url || new URL(session.url).hostname !== "checkout.stripe.com") throw new Error("Stripe did not return a secure payment page. Please try again.");
  return { url: session.url };
}

export async function verifyDonation(sessionId: string, proof: string) {
  const session = sessionSchema.parse(await stripeRequest(`checkout/sessions/${encodeURIComponent(sessionId)}`));
  if (session.metadata?.["ntbn_proof"] !== proof || session.metadata?.["ntbn_donation"] !== "1") {
    throw new Error("We couldn't verify this donation. Please check your Stripe receipt or contact our team.");
  }
  return { paid: isPaidDonation(session), monthly: session.metadata["ntbn_frequency"] === "monthly" };
}

export async function createDonationPortal(userId: string, email: string, origin: string) {
  const customer = await findCustomer(userId, email);
  if (!customer) throw new Error("No monthly giving account was found for this sign-in. Please use the account you donated with.");
  const portal = z.object({ url: z.url() }).parse(await stripeRequest("billing_portal/sessions", new URLSearchParams({
    customer, configuration: donationPortal, return_url: `${donationOrigin(origin)}/donate?frequency=monthly#give`,
  })));
  if (new URL(portal.url).hostname !== "billing.stripe.com") throw new Error("Stripe did not return a secure management page.");
  return { url: portal.url };
}