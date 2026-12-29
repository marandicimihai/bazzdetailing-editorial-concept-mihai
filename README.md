# BazzDetailing — editorial design concept

A standalone, unofficial Romanian landing-page demo for Mihai's portfolio presentation. This is original HTML/CSS/JavaScript, not a screenshot used as a website. It is not affiliated with or approved by BazzDetailing. There are no forms, analytics, requests for personal data, bookings, or payments. The primary CTA demonstrates a native dialog only.

## Run

No build or package install is required:

```sh
python3 -m http.server 3000 --bind 0.0.0.0
```

Open the server root. All asset links are relative, so the same files work at a GitHub Pages project subpath. Keep the directory structure intact.

## Direction and design credit

- Product: detailing services for car owners in Chișinău
- Character: precise, composed, mechanical
- World: workshop graphite, paint reflections, inspection light
- Moment: the approved BMW illustration's headlamp, bodywork and reflected light
- Signature: a short inspection-green rule, carried into the wordmark and eyebrow

Design process informed by **unslop by Damir Sokolovsky** ([@heydamir](https://x.com/heydamir)), [source skill and references](https://github.com/heydamir/unslop/tree/main/skills/unslop), licensed CC BY 4.0. This project adapts its design guidance, not its example layouts. The supplied concept was already visually focused; implementation replaced its embedded UI with accessible real controls, adjusted typography to Instrument Sans and tightened the mobile composition.

Passes: spacing uses a 4px rhythm; graphite neutrals and one green accent; a shared arrow vocabulary with no decorative icon set; Romanian copy limited to public services; 400–600 type weights; asymmetric desktop / stacked mobile layout; visible keyboard focus and native modal; one approved cropped illustration; no entrance effects or looping motion, with reduced-motion support.

## Business research

Checked on 29 December 2026:

- [mycar.md business listing](https://mycar.md/ro/autoservice/bazzdetailing-chisinau/): BazzDetailing; Strada Bariera Sculeni 9/1, Chișinău, Moldova; +373 682 22 202; exterior detailing, interior detailing, polish, chemical cleaning. Hours listed Monday–Friday 09:00–18:00; weekends closed.
- [EasyReserv listing](https://easyreserv.io/ro/auto/bazzdetailing-buiucani-chisinau-d357c2bd-6a77-4343-951b-10f11351e218): cross-checks the name, address, phone and hours. Its page says the business does not accept EasyReserv bookings.
- Structured public business lookup independently matches the address, phone, Instagram and weekday hours. Reviews were not used as service promises or social proof.
- [Instagram](https://www.instagram.com/bazzdetailing/): linked as the business website by the listings; direct public retrieval was inaccessible. No login/account was created or used. The profile's current content and visual identity could not be verified, so the design direction remains explicitly conceptual. No independent official website surfaced in the checked sources.

Only the four explicitly listed detailing services informed the page. No prices, ratings, testimonials, staff, guarantees, certifications, packages, ceramic coating, PDR or invented results appear. Public phone and hours are documented here but are not turned into transactional controls. The footer links to the verified public Instagram profile; the demo dialog links to the public directory.

## Image and type attribution

- **Approved BMW illustration:** user-provided Library item `libfile_231bd3ceff0881918736c469d359a29c`, original filename `BazzDetailing-website-concept.png`. AI-generated visual explicitly approved by the user for this demo. The original was inspected. `assets/approved-concept.webp` is only a format conversion of that supplied image. An SVG viewport clips to x=600, y=94, width=936, height=744 of the 1536×1024 original, showing exclusively the right-hand BMW/workshop area. No screenshot navigation, headline, buttons or service strip is rendered as site UI. The illustration is labeled in the caption, alt description and footer; it is not presented as actual client work. No additional images were generated, downloaded from social media, or claimed to be licensed stock photography.
- **Instrument Sans:** self-hosted variable font from [Google Fonts](https://github.com/google/fonts/tree/main/ofl/instrumentsans). SIL Open Font License 1.1 included at `assets/FONT-LICENSE.txt`. No third-party font requests.
- Favicon: a simple original coded letter B, not an official business logo.

## Validation

Chromium / Playwright through the HTTP server root, not a file preview. Widths 320, 390, 700, 768, 1024, 1440 and 1920 checked for overflow, dialog interaction and navigation. Dialog Escape and both close buttons work and restore focus to the CTA; mobile menu toggles, closes after navigation and on Escape. All internal anchors resolve. Romanian document language, reduced-motion behavior, successful local assets and no JavaScript errors checked. Desktop and mobile full-page screenshots accompany the source delivery. Manual screenshot inspection confirms the hero crop excludes the generated UI.

Cloud server binds to 0.0.0.0:3000 and responds HTTP 200 through the machine's non-loopback address. The Cloud launcher is configured to restart this exact server on wake. The authenticated Cloud preview URL returns HTTP 401 from an unauthenticated request, so the owner's authenticated browser access could not be independently confirmed. It is an owner-only review preview, not a public deployment.

## Publishing status

Source is published at [marandicimihai/bazzdetailing-editorial-concept-mihai](https://github.com/marandicimihai/bazzdetailing-editorial-concept-mihai), branch `main`. After Mihai updated the Codex Connector installation to All repositories, the Cloud access check confirmed push permission and Git push succeeded. Only this new demo repository was changed.

Enabling GitHub Pages via the API returned `403 Resource not accessible by integration`: the integration can push files but lacks the Pages administration scope. No Pages mutation succeeded and no public deployment URL has been verified.

Owner action: open repository **Settings → Pages**, select **Deploy from a branch**, choose **main** and **/(root)**, and click **Save**. GitHub will display the actual site URL when deployment completes. The files need no build command. After that setting is saved, verify the actual GitHub-provided URL, all relative assets and the desktop/mobile controls before calling the public demo complete.

No paid resources, other repositories, domains or Vercel projects were changed. The existing owner-only Cloud preview and Library source/screenshots are preserved. The source ZIP's README records the current publishing status; screenshots remain the verified local HTTP renders until public Pages deployment can be checked.
