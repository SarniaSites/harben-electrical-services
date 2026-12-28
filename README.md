# Harben Electrical Services Ltd

First-draft website for a Jersey electrical firm: wiring, lighting control, fire alarms, Wi-Fi and data, and conservatory window motors.

**Pages:** Home, Lighting, Electrical, Fire alarms, Wi-Fi data and TV, Conservatory windows, Photos (plus four separate photo pages: kitchens and bathrooms, living rooms and pools, halls stairs and outside, boards and alarms), About, Contact, a thank-you page and a 404.

Plain HTML and Tailwind 3. Built files are committed, nothing loads from a CDN.

## Brand

| Name | Hex | Sampled from | Used for |
|---|---|---|---|
| ink | `#252525` | banner background, `_fb-pack/images/cover.jpg` | dark bands, text |
| putty | `#c5c6c4` | logo lettering | tubes and small text on dark |
| brand | `#0d9499` | the bulb in the logo | drawn tubes, list markers |
| deep | `#07474b` | the same teal, darkened | one band per page, links on light |
| action | `#25b6bb` | the same teal, lightened | call and send buttons |
| mist | `#e6e7e5` | the lettering grey, paled | second background |

**Font:** Rethink Sans throughout, semi-bold for headings. Self-hosted, licence in `assets/fonts/`.

**Motif:** the logo's letters are glass tube, a line that runs, turns a round bend and comes back beside itself. It cuts and outlines photo corners, wipes between pages, marks lists, menus and links, runs over the kitchen photos, and writes 787788 on the home page. The bulb from the logo is on the thank-you and 404 pages.

**Hero photo:** their own pool room (`_fb-pack/images/img-038.jpg`). The room is darkened so the LED strip stands out, and a handrail behind the text is smoothed away. The untouched photo is on the living rooms and pools page.

**Logo:** traced to SVG from the banner, same letters, layout and colours (`images/brand/`). Newer flyers use a different "H" logo in several colours. This site follows the tube logo on the banner and vans. Check which one they want.

## Editing

- Words and photos: `src/pages.mjs`
- Phone, email, address, form address: top of `src/site.mjs`
- Colours: `tailwind.config.js`. Styles: `src/input.css`
- Then `npm install` once, and `npm run build`

## Stock photos to swap

Listed in `images/stock/credits.json`. None is captioned as their work.

| File | Page |
|---|---|
| `cable-trays` | Home tile, Wi-Fi hero, Electrical |
| `living-shelves` | Wi-Fi |
| `breakers-blue-wires` | Electrical |
| `multimeter-cable` | Conservatory windows |
| `jersey-tower` | About hero |

Every other photo is from their own page. The two conservatory page photos show a kitchen roof lantern from their lighting work, so real photos of window motors would help most.

## Assumptions to check with the owner

- **Address.** The page says The Willows, La Route de Millais. A recent flyer says Les Aulnes, La Route de Vinchelez, JE3 2DB. The site only says St Ouen until they confirm.
- **Main number.** The office line, 01534 787788, from the newer flyers. Dayle's mobile is second.
- That Dayle Harben runs the firm, and that they still hold NICEIC approved contractor status (it is on their flyers).
- "Support 24 hours a day, seven days a week" for fire alarms comes from a flyer.
- "Anywhere on the island" comes from "across Jersey" on a flyer.
- How a lighting job goes, the fault table for conservatory windows and the fire alarm descriptions explain what is normal in the trade. Ask them to read these.
- The one review is several years old and from a firm, D&C Installations. Ask if it can be named.
- No opening hours or prices were in the pack, so there are none.

**Left out of the pack:** hiring posts, Christmas offers, the hill climb post, the race car photo, flyers and their artwork, follower and like counts, Carl's mobile (only given for job applications).

## Going live

- [ ] Ask for more written reviews and add them. Swap the stock photos where they have their own
- [ ] They already use harbenelectrical.co.uk and harbenelectrical.com. Confirm who controls them. If a new domain is needed, the client buys it in their own name (about £10 a year for .com, £30 to £40 for .gg)
- [ ] Help the client open a free Cloudflare account in their name, connect this repo to Cloudflare Pages (branch `main`, no build command, output is the repo root) and add the domain
- [ ] Change `url` in `src/site.mjs` to the real domain and run `npm run build`. This updates canonical, share tags, JSON-LD, sitemap and the form's return page
- [ ] **Form address.** The draft posts to the studio inbox, hello@sarnia.site. To use a different one, run `FORM_EMAIL=name@example.com npm run build` or change `formEmail`. Switch it to the client's address at launch and activate FormSubmit
- [ ] Confirm phone numbers, email and address, and get the services wording signed off
- [ ] Check the assumptions above
- [ ] Optional: transfer the repo to the client's own GitHub

Built from the Facebook pack in `_fb-pack/`, which is not published on the live site.
