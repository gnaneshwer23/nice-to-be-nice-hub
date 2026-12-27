import { z } from "zod";

export const donationInput = z.object({
  amount: z.number().int().min(100).max(99999999),
  frequency: z.enum(["once", "monthly"]),
  requestId: z.uuid(),
});
export type DonationInput = z.infer<typeof donationInput>;

export const donationPrices: Record<DonationInput["frequency"], Record<number, string>> = {
  once: {
    500: "price_1UrGhr0F9f8ALOxwMcwDj2Ho",
    1000: "price_1UrGi60F9f8ALOxwfkVnwgdf",
    1500: "price_1UrGiD0F9f8ALOxwaOQrHHUq",
  },
  monthly: {
    500: "price_1UrGiU0F9f8ALOxwB4wk4xmw",
    1000: "price_1UrGii0F9f8ALOxwKyMnbkpG",
    1500: "price_1UrGij0F9f8ALOxwiSS2r9Qp",
  },
};
export const donationProducts = {
  once: "prod_Vt2n8H6NvrAHgE",
  monthly: "prod_Vt2oWykkoNGiuI",
};
export const donationPortal = "bpc_1UrGjN0F9f8ALOxwI74nRh36";

export function poundsToPence(value: string): number | null {
  if (!/^\d+(?:\.\d{1,2})?$/.test(value.trim())) return null;
  const amount = Math.round(Number(value) * 100);
  return amount >= 100 && amount <= 99999999 ? amount : null;
}

export function isPaidDonation(session: {
  status: string | null;
  payment_status: string;
  currency: string | null;
  metadata: Record<string, string> | null;
}): boolean {
  return session.status === "complete" && session.payment_status === "paid"
    && session.currency === "gbp" && session.metadata?.["ntbn_donation"] === "1";
}

export function ownsCustomer(customer: { metadata: Record<string, string> }, userId: string): boolean {
  return customer.metadata["ntbn_user_id"] === userId;
}