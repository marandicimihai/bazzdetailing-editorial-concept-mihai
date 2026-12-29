# BazzDetailing — editorial design concept

A standalone, unofficial Romanian landing-page demo for Mihai's portfolio presentation. This is original HTML/CSS/JavaScript, not a screenshot used as a website. It is not affiliated with or approved by BazzDetailing. There are no forms, analytics, requests for personal data, bookings, or payments. The primary CTA leads to the on-page service strip; the secondary link leads to the verified address and public information sources.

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

Passes: spacing uses a 4px rhythm; graphite neutrals and one green accent; a shared arrow vocabulary with no decorative icon set; Romanian copy limited to public services; 400–600 type weights; asymmetric desktop / stacked mobile layout; visible keyboard focus and useful in-page navigation; one approved cropped illustration; no entrance effects or looping motion, with reduced-motion support.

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

## Scoped polish pass

Mihai requested a light Unslop pass rather than a redesign. The before page and the two preferred references (Pasio Coffee and Follow Me Flowers) were captured and inspected at 1440px desktop and 390px mobile. Their useful content, quieter labeling and photographic focus informed the detail work; their subject, serif styling, palette and page structures were not copied.

Actual audit findings: a headline usable by almost any service business; a pretend enquiry button/modal; tiny numbered service categories; repeated generic service descriptions; redundant image/demo copy; decorative rules competing with the photograph. No pill badges, cards, gradients or glows existed, so none were invented as problems to fix.

Changes: service-specific Romanian headline; white display text with less aggressive letter spacing and one medium weight; green reserved for the main action and existing wordmark rule; direct service/address anchors; removal of the simulated enquiry modal and its helper text; simpler unboxed service strip; a discreet footer illustration credit; public directory/Instagram links; shorter visible unofficial-demo disclosure. The approved BMW asset, clipping viewport, typography family, palette, desktop split, mobile stack and sections remain. Escape now restores focus to the mobile menu button, and in-page navigation moves focus to the destination heading. No claims, services, images or transactional functions were added.

## Validation

Chromium through the real HTTP entry point, at widths 320, 390, 700, 768, 1024, 1440 and 1920. Overflow, mobile menu, Escape/focus restoration, useful service/address anchors, asset loading, noindex and Romanian language are checked. The display remains static and respects reduced motion. Before/after desktop/mobile screenshots and side-by-side comparisons accompany the polish delivery. Automated accessibility checks supplement visual and keyboard inspection; they do not certify every assistive technology.

## Publishing status

Source is published at [marandicimihai/bazzdetailing-editorial-concept-mihai](https://github.com/marandicimihai/bazzdetailing-editorial-concept-mihai), branch `main`. After Mihai updated the Codex Connector installation to All repositories, the Cloud access check confirmed push permission and Git push succeeded. Only this new demo repository was changed.

GitHub Pages is enabled on `main` / root, and the public entry point is [the BazzDetailing concept](https://marandicimihai.github.io/bazzdetailing-editorial-concept-mihai/). The original deployment was verified at 1440×1000 and 390×844, including the approved BMW asset, all CSS/JS/font loads, no horizontal overflow, and keyboard controls. The scoped polish is published to this same entry point and checked again after deployment.

No paid resources, other repositories, domains or Vercel projects are involved. Existing Library source and previews remain available through version history. The illustration provenance and font license above apply unchanged.

## Layout alternatives

The comparison page is at `/variants/`, with Studio Night at `/variants/a/` and Atelier Editorial at `/variants/b/`. These have their own stylesheet and reuse only the existing approved BMW image and font. Studio Night is a full-height image scene; Atelier Editorial leads with a panoramic image band above a broad typographic row. The original retains its layout, styles, scripts and assets, with only the later-requested public label cleanup in its HTML. Exact visual references, composition principles, image provenance and licenses are documented in [variants/SOURCES.md](variants/SOURCES.md).
