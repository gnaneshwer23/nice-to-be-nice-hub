# Roadmap

## Completed
- [x] Restored scroll-triggered impact counters and improved partner-logo scrolling with a seamless faster loop, pointer pause and reduced-motion support.
- [x] Added a /donate page explaining how donations reach beneficiaries, with the GoFundMe appeal linked throughout and a "Your donation" nav entry.
- [x] Replaced the testimonial carousel with the original three beneficiary portraits and quotes, including Victal Bass's updated role and school.
- [x] Embedded the requested Nice to be Nice trailer on the home page and verified playback.
- [x] Replaced the dark site bands with a brighter green, yellow and white palette and verified desktop and mobile layouts.
- [x] Added a secure supporter-newsletter signup, seven full project stories and a current-appeal section; tested signup storage and desktop/mobile layouts.

- [x] Fixed dependency warnings, removed unconfirmed £ tiers, added privacy notice, contact form now saves messages.
- [x] Added direct UK and international bank-transfer donations with copy buttons; generic donate buttons now open the donation page and GoFundMe remains optional.
- [x] Replaced the public bank details on /donate with the Stripe donation form (£5/£10/£15/custom, one-off or monthly) and fixed the donation server functions so the page loads; GoFundMe remains optional.

## Open
- [ ] Add supporter sign-in and secure monthly donation cancellation; keep one-off donations guest-friendly.
- [ ] Shopify setup is paused after the user skipped the store setup choice; no store has been created or connected.
- [ ] Owner alerts for contact messages — waiting on the charity setting up an email domain it owns.
- [ ] Connect newsletter signup to a dedicated mailing-list service — Mailchimp connection did not run because a new request arrived; waiting on a completed connection before sending supporter details.
- [ ] Verify Stripe checkout end to end once STRIPE_SECRET_KEY is set as a Cloudflare Worker secret, including cards and wallet availability.
- [ ] Add £5/£10/£15 and custom donations, both one-off and monthly until canceled; guest one-off and no added tax confirmed; monthly supporter sign-in confirmed; provide cancellation access.

## Notes
- The charity chose bank transfers only on 24 December 2026, then requested Stripe on 27 December. Bank details were removed from the site on 27 December; until STRIPE_SECRET_KEY is configured on the Worker the form shows "Donation payments are not configured yet" instead of opening checkout. GoFundMe remains optional.
