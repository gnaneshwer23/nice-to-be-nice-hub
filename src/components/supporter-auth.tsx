import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";

const SupporterContext = createContext<{ user: User | null; ready: boolean }>({ user: null, ready: false });
export const useSupporter = () => useContext(SupporterContext);

export function SupporterProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const queryClient = useQueryClient();
  const router = useRouter();
  useEffect(() => {
    let active = true;
    void supabase.auth.getSession().then(({ data }) => {
      if (active) { setUser(data.session?.user ?? null); setReady(true); }
    });
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
      setUser(session?.user ?? null);
      setReady(true);
      void router.invalidate();
      if (event !== "SIGNED_OUT") void queryClient.invalidateQueries();
    });
    return () => { active = false; data.subscription.unsubscribe(); };
  }, [queryClient, router]);
  return <SupporterContext.Provider value={{ user, ready }}>{children}</SupporterContext.Provider>;
}

const googleSignInEnabled = import.meta.env["VITE_ENABLE_GOOGLE_SIGN_IN"] === "true";

export function SupporterSignIn({ amount }: { amount?: number | undefined }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const redirectTo = () => `${window.location.origin}/donate?frequency=monthly${amount ? `&amount=${amount}` : ""}`;

  async function sendLink() {
    const address = email.trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(address)) { setError("Enter the email address you donate with."); return; }
    setBusy(true); setError("");
    try {
      const { error: otpError } = await supabase.auth.signInWithOtp({ email: address, options: { emailRedirectTo: redirectTo(), shouldCreateUser: true } });
      if (otpError) setError("We couldn't send a sign-in link. Please try again in a few minutes."); else setSent(true);
    } catch { setError("We couldn't send a sign-in link. Please try again in a few minutes."); }
    finally { setBusy(false); }
  }

  async function signInWithGoogle() {
    setBusy(true); setError("");
    try {
      const { error: oauthError } = await supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo: redirectTo() } });
      if (oauthError) setError("Google sign-in couldn't be started. Please use the email link instead.");
    } catch { setError("Google sign-in couldn't be started. Please use the email link instead."); }
    finally { setBusy(false); }
  }

  if (sent) return <p role="status" className="rounded-xl bg-secondary p-4 text-sm leading-relaxed">Check your inbox for a sign-in link from Nice to be Nice. Open it on this device to continue.</p>;

  return <div className="space-y-3">
    <div className="space-y-3">
      <label htmlFor="supporter-email" className="text-sm font-bold">Your email address</label>
      <input id="supporter-email" type="email" autoComplete="email" value={email} onChange={event => setEmail(event.target.value)} onKeyDown={event => { if (event.key === "Enter") { event.preventDefault(); void sendLink(); } }} placeholder="you@example.com" className="w-full rounded-xl border border-border bg-background px-4 py-3"/>
      <Button type="button" disabled={busy} onClick={() => void sendLink()} className="h-12 w-full rounded-full font-bold">{busy ? "Sending…" : "Email me a sign-in link"}</Button>
      <p className="text-sm text-muted-foreground">No password needed. We only use your address to sign you in and to match your monthly donation.</p>
    </div>
    {googleSignInEnabled && <Button type="button" variant="outline" disabled={busy} onClick={() => void signInWithGoogle()} className="h-12 w-full gap-2.5 rounded-full border-[#747775] bg-white px-3 font-medium text-[#1F1F1F] hover:bg-[#F2F2F2]">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="!size-[18px]"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>
      Continue with Google
    </Button>}
    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
  </div>;
}

export function SupporterSignOut() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  return <button type="button" disabled={busy} className="text-sm font-bold underline disabled:opacity-50" onClick={() => {
    setBusy(true);
    void (async () => {
      await queryClient.cancelQueries(); queryClient.clear();
      await supabase.auth.signOut();
      await router.navigate({ to: "/donate", replace: true });
      setBusy(false);
    })();
  }}>Sign out</button>;
}