import { createFileRoute } from "@tanstack/react-router";
import { donationOrigin, stripeSecretKey } from "@/lib/donations.server";
import { donationPrices } from "@/lib/donations";

// GET /api/health: configuration check for the deployed Worker. Reports presence and mode of the
// Stripe key and whether Stripe accepts it; never returns secret values or Stripe payloads.
export const Route = createFileRoute("/api/health")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const key = stripeSecretKey() ?? "";
        const keyName = process.env["STRIPE_SECRET_KEY"] ? "STRIPE_SECRET_KEY" : process.env["STRIPE_API_KEY"] ? "STRIPE_API_KEY" : process.env["STRIPE-API-KEY"] ? "STRIPE-API-KEY" : "none";
        const stripeKey = !key ? "missing"
          : key.startsWith("sk_live_") ? "live"
          : key.startsWith("sk_test_") ? "test"
          : key.startsWith("rk_live_") ? "restricted-live"
          : key.startsWith("rk_test_") ? "restricted-test"
          : "unrecognised-format";
        let stripe = "not-checked";
        if (key) {
          try {
            const probe = donationPrices.once[500]!;
            const response = await fetch(`https://api.stripe.com/v1/prices/${probe}`, {
              headers: { Authorization: `Bearer ${key}`, "Stripe-Version": "2025-08-27.basil" },
              signal: AbortSignal.timeout(10000),
            });
            stripe = response.ok ? "ok"
              : response.status === 401 ? "rejected-key (401)"
              : response.status === 404 ? "price-not-found (404): key is for another account or test mode"
              : response.status === 403 ? "key-lacks-permission (403)"
              : `error (${response.status})`;
          } catch (error) {
            stripe = `network-error: ${error instanceof Error ? error.name : "unknown"}`;
          }
        }
        // Permission probes for restricted keys: an invalid body returns 400 when the key may write to the
        // resource and 403 when it may not. Nothing is created either way.
        const permissions: Record<string, string> = {};
        if (key) {
          const probes: Record<string, string> = {
            "checkout/sessions": "mode=invalid",
            customers: "email=not-an-email&invalid_parameter=1",
            prices: "currency=gbp",
            "billing_portal/sessions": "customer=cus_invalid",
          };
          await Promise.all(Object.entries(probes).map(async ([resource, body]) => {
            try {
              const response = await fetch(`https://api.stripe.com/v1/${resource}`, {
                method: "POST",
                headers: { Authorization: `Bearer ${key}`, "Stripe-Version": "2025-08-27.basil", "Content-Type": "application/x-www-form-urlencoded" },
                body, signal: AbortSignal.timeout(10000),
              });
              permissions[resource] = response.status === 403 ? "forbidden: key lacks write permission"
                : response.status === 401 ? "rejected-key"
                : response.status === 400 || response.status === 404 ? "allowed"
                : `status ${response.status}`;
            } catch (error) {
              permissions[resource] = `network-error: ${error instanceof Error ? error.name : "unknown"}`;
            }
          }));
        }
        const origin = new URL(request.url).origin;
        let originAllowed = true;
        try { donationOrigin(origin); } catch { originAllowed = false; }
        const body = {
          stripeKey, keyName, stripe, permissions, origin, originAllowed,
          supabase: process.env["SUPABASE_URL"] && process.env["SUPABASE_PUBLISHABLE_KEY"] ? "configured" : "missing",
          checkedAt: new Date().toISOString(),
        };
        return new Response(JSON.stringify(body, null, 2), {
          status: 200,
          headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
        });
      },
    },
  },
});
