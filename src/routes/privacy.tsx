import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { EMAIL, PageHero, Shell, meta } from "@/components/site";

export const Route = createFileRoute("/privacy")({
  head: () => meta("Privacy notice", "How Nice to be Nice CIO collects, uses and protects the personal details of supporters and website visitors."),
  component: Privacy,
});

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold md:text-3xl">{title}</h2>
      <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}

function Privacy() {
  const mail = <a href={`mailto:${EMAIL}`} className="font-bold text-primary hover:underline">{EMAIL}</a>;
  return (
    <Shell>
      <PageHero eyebrow="Privacy notice" title={<>Your details, <em className="font-medium text-sun">kept safe.</em></>} img="/img/kids_with_supplies.jpg" />
      <article className="mx-auto max-w-3xl px-6 py-20">
        <p className="text-lg leading-relaxed text-muted-foreground">
          Nice to be Nice CIO (registered charity no. 1213147, England &amp; Wales) is responsible for the personal details collected through this website. This notice explains what we collect, why, and your choices. Questions: {mail}.
        </p>

        <Block title="Supporter updates">
          <p>When you join our supporter list we store your email address, the date you agreed, and the version of the consent wording you agreed to.</p>
          <p>We use it only to email you charity news, project updates and appeals. Our lawful basis is your consent. We never sell or share your email with other organisations for their own use.</p>
          <p>You can withdraw consent at any time by emailing {mail}; we will remove you from the list. We keep your details until you unsubscribe.</p>
        </Block>

        <Block title="Contact form">
          <p>When you send a message we store your name, email address and message so our team can reply. Our lawful basis is our legitimate interest in answering enquiries. We keep messages only as long as needed to deal with them, and no longer than two years.</p>
        </Block>

        <Block title="Where your details are stored">
          <p>Supporter and contact details are held in our secure website database, provided by our website platform Lovable. Only authorised charity team members can view them; website visitors cannot.</p>
        </Block>

        <Block title="Website visitor statistics">
          <p>We use Lovable's built-in visitor analytics. It uses no cookies, stores nothing on your device, doesn't keep IP addresses and doesn't identify you. Lovable collects this data for us. <a href="https://lovable.dev/privacy" target="_blank" rel="noreferrer" className="font-bold text-primary hover:underline">Lovable's privacy policy</a> explains how it handles it.</p>
          <p>It records the pages visited, where visitors came from, their country, browser, operating system and device type, how long they stay, how fast pages load, errors, and which buttons and links are clicked. Detailed data is kept for 90 days and daily summaries for a year. This is recorded for every visitor.</p>
        </Block>

        <Block title="Other services on this site">
          <p><strong>YouTube:</strong> our home page includes a YouTube video. When it loads, YouTube (Google) may set cookies and receive information about your device.</p>
          <p><strong>Google Fonts:</strong> our lettering is loaded from Google, which receives your IP address when the page loads.</p>
          <p><strong>GoFundMe:</strong> donations are made on GoFundMe's own website, not here. GoFundMe's privacy policy applies to any details you give when donating.</p>
          <p><strong>Social media links</strong> take you to Facebook, Instagram, TikTok, YouTube and LinkedIn, whose own policies apply.</p>
        </Block>

        <Block title="Your rights">
          <p>Under UK data protection law you can ask to see, correct or delete the details we hold about you, or object to how we use them. Email {mail}. If you are unhappy with our response you can complain to the Information Commissioner's Office at <a href="https://ico.org.uk" target="_blank" rel="noreferrer" className="font-bold text-primary hover:underline">ico.org.uk</a>.</p>
        </Block>

        <p className="mt-12 text-sm text-muted-foreground">Last updated: November 2026.</p>
      </article>
    </Shell>
  );
}
