import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader, setResponseHeader } from "@tanstack/react-start/server";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { donationInput } from "./donations";

export const createOneOffDonation = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => donationInput.extend({ frequency: z.literal("once") }).parse(data))
  .handler(async ({ data }) => {
    const { createDonation } = await import("./donations.server");
    return createDonation(data, getRequestHeader("origin") ?? "");
  });

export const createMonthlyDonation = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => donationInput.extend({ frequency: z.literal("monthly") }).parse(data))
  .handler(async ({ data, context }) => {
    const { data: verified, error } = await context.supabase.auth.getUser();
    if (error || !verified.user?.email) throw new Error("Please sign in again to start monthly giving.");
    const { createDonation } = await import("./donations.server");
    return createDonation(data, getRequestHeader("origin") ?? "", { userId: context.userId, email: verified.user.email });
  });

export const verifyDonationPayment = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => z.object({ sessionId: z.string().regex(/^cs_(live|test)_[A-Za-z0-9]+$/).max(256), proof: z.uuid() }).parse(data))
  .handler(async ({ data }) => {
    setResponseHeader("Cache-Control", "no-store");
    const { verifyDonation } = await import("./donations.server");
    return verifyDonation(data.sessionId, data.proof);
  });

export const manageMonthlyDonation = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase.auth.getUser();
    if (error || !data.user?.email) throw new Error("Please sign in again to manage your giving.");
    const { createDonationPortal } = await import("./donations.server");
    return createDonationPortal(context.userId, data.user.email, getRequestHeader("origin") ?? "");
  });