---
source:
  reference: "case study: https://acedesign.io/work/alpaca"
  renders: .scratch/design-ref/alpaca/
  sampled: colours (magick point samples and reduced-colour crops of 10, 02, 09, 11, 13, 16, 20)
  estimated: sizes, radii (measured on renders shown at about 2x)
  modes: light, dark
colors:
  paper: "#FFFFFF"
  paper-dark: "#0A0A0A"
  surface: "#F5F5F5"
  surface-dark: "#1A1A1A"
  ink: "#242424"
  ink-dark: "#EEEEEE"
  button: "#333333"
  button-dark: "#EEEEEE"
  wash: "#EBEBEB"
  wash-dark: "#232323"
  prose: "#565656"
  prose-dark: "#A1A1A1"
  hairline: "#EBEBEB"
  hairline-dark: "#1D1D1D"
  underline: "#C4C4C4"
  underline-dark: "#4D4D4D"
  field: "#8F8F8F"
  field-dark: "#636363"
  signal-blue: "#0092FF"
  alert-red: "#CB274C"
  alert-red-dark: "#F0708A"
  meter-off: "#D6D6D6"
  meter-off-dark: "#303030"
  card-stock: "#FFFFFF"
  card-stock-dark: "#191715"
typography:
  body: { family: system-ui, size: 16px, weight: 400, line-height: 1.625 }
  statement: { family: system-ui, size: 20px, weight: 400, line-height: 1.625 }
  section-title: { family: system-ui, size: 16px, weight: 600, line-height: 1.625 }
  row: { family: system-ui, size: 14px, weight: 500, line-height: 20px }
  control: { family: system-ui, size: 14px, weight: 500, line-height: 20px }
  dense: { family: system-ui, size: 14px, weight: 400, line-height: 1.625 }
  evidence: { family: ui-monospace, size: 12px, weight: 400, line-height: 1.625 }
  wordmark: { family: Poppins, size: 20px, weight: "550 (500 stroked 0.013em)", tracking: -0.05em, outlined: true }
  score: { family: Kanit, size: "250 card units", weight: 900, line-height: 1, tracking: -0.05em }
rounded: { control: 9999px, row-card: 16px, block: 16px, card: "36 card units" }
spacing: { column: 624px, gutter: 24px, page-top: 48px, header: 40px, header-to-statement: 24px, statement-to-action: 20px, section-gap: 48px, page-break: 64px, title-gap: 16px, card-gap: 8px, card-x: 16px, control: 40px, row-y: 12px }
components:
  button-primary: { fill: "{colors.button}", text: "{colors.paper}", radius: "{rounded.control}", height: 40px }
  button-secondary: { fill: "{colors.surface}", border: none, text: "{colors.ink}", hover: "{colors.wash}", radius: "{rounded.control}" }
  input: { fill: "{colors.surface}", border: none, text: "{colors.ink}", placeholder: "{colors.prose}", radius: "{rounded.control}", height: 40px, shadow: xs }
  row-card: { fill: "{colors.surface}", border: none, radius: "{rounded.row-card}", gap: 8px, hover: "{colors.wash}" }
  accordion-item: { fill: "{colors.surface}", border: none, radius: "{rounded.row-card}", padding-x: 16px }
  tabs: { fill: "{colors.surface}", indicator: "{colors.wash}", radius: "{rounded.control}", height: 40px, shadow: xs }
  focus-ring: { colour: "{colors.signal-blue}", width: 3px, opacity: 50% }
  meter: { on: "{colors.ink}", off: "{colors.meter-off}", ticks: 20 }
  logo-mark: { fill: currentColor, size: 0.64em, gap: 0.14em, position: before the word, on the baseline }
  score-card: { fill: ["{colors.card-stock}", "{colors.card-stock-dark}"], radius: "{rounded.card}" }
shadcnMapping:
  "--background": ["#FFFFFF", "#0A0A0A"]
  "--foreground": ["#242424", "#EEEEEE"]
  "--card": ["#F5F5F5", "#1A1A1A"]
  "--card-foreground": ["#242424", "#EEEEEE"]
  "--popover": ["#F5F5F5", "#1A1A1A"]
  "--popover-foreground": ["#242424", "#EEEEEE"]
  "--primary": ["#333333", "#EEEEEE"]
  "--primary-foreground": ["#FFFFFF", "#0A0A0A"]
  "--secondary": ["#F5F5F5", "#1A1A1A"]
  "--secondary-foreground": ["#242424", "#EEEEEE"]
  "--muted": ["#EBEBEB", "#232323"]
  "--muted-foreground": ["#565656", "#A1A1A1"]
  "--accent": ["#EBEBEB", "#232323"]
  "--accent-foreground": ["#242424", "#EEEEEE"]
  "--destructive": ["#CB274C", "#F0708A"]
  "--border": ["#EBEBEB", "#1D1D1D"]
  "--input": ["#8F8F8F", "#636363"]
  "--ring": ["#008EFA", "#0092FF"]
  "--meter-off": ["#D6D6D6", "#303030"]
  "--underline": ["#C4C4C4", "#4D4D4D"]
  "--radius": "0.625rem"
---

# DESIGN — humantaste

humantaste scores how human a website looks. The interface wears the Alpaca system (Ace's case study): pure greys on white, pill controls, and lists made of stacked cards. Surfaces stand out by their fill, never by a border. The score card, the logo and the one-column layout are humantaste's own and sit outside the skin. `src/styles/globals.css` holds the values; this file says what each one is for. The capture ledger is `docs/design/alpaca-skin.md`.

## Overview

One reading column on white. The logo and the GitHub button, a one-sentence statement, the URL field, then sections whose titles sit above stacks of row cards. On a report, the score card fills the column and is the only thing in colour; everything else is ink, grey prose, filled grey cards and one blue reserved for focus. Alpaca's sidebar and app chrome are not part of the skin.

## Colour

- Neutrals are pure greys with no tint, as in the reference: white paper, `#242424` ink, `#565656` prose. Surfaces (`card`: cards, the field; `secondary`: secondary buttons) are one step off the page, `#F5F5F5`; `muted` is one step further, `#EBEBEB`, for hover fills and blocks inside a card.
- The reference's dark button `#333333` is `--primary`. In dark mode the primary inverts to `#EEEEEE` on `#0A0A0A`: the reference's dark `#252525` button is a quiet fill beside its blue CTA, and humantaste has one primary per view that must read as one.
- The reference's blue `#0092FF` is the focus ring only. White text on it measures 3.2:1, below 4.5:1 for 14px labels, so no button takes it as a fill. In light mode the ring steps down to `#008EFA`, so it holds 3:1 on `card` (WCAG 1.4.11).
- Text has two levels, `foreground` and `muted-foreground`, and no third. Evidence, the How it works footer and the placeholder are `muted-foreground`; the reference's placeholder grey `#A0A0A0` measures 2.6:1 and is not used for text.
- Nothing has a border. The URL field is a filled pill at 1.09:1 against the page, below the 3:1 WCAG 1.4.11 asks of a field's edge; this is a deliberate choice, and the placeholder, the `Score it` button inside it and the focus ring identify it. `input` stays declared for the disabled and invalid states.
- `underline` is the resting link underline (`#4D4D4D` at 2.3:1 on the dark page, `#C4C4C4` at 1.7:1 on white), `muted-foreground` its hover colour. It is its own token: `border` is a surface hairline, too close to the page to read as a line under text.
- `destructive` is the reference's alert red `#CB274C`; its dark value has no reference sample and is the light red lifted to 7:1 on `#0A0A0A`.
- The score card's materials (its varnish, sheen and spectrum, gradients included) belong to the score card alone. The logo is one ink: the text colour.
- Dark mode follows `prefers-color-scheme`, with no toggle. Its page is `#0A0A0A`, darker than the reference's `#1A1A1A`; surfaces keep their separation by measured contrast: card `#1A1A1A` at 1.14:1 on the page, wash `#232323` at 1.11:1 on the card. The score card follows the theme too: Pearl, white, in light mode; Gloss, dark, in dark mode.

## Typography

- Geist Variable on every platform, then the system UI stack. Text from 16px up is tracked -1%; 14px and smaller stays at 0. The reference sets Inter; humantaste stays off it because a page set in Inter alone is one of the patterns it scores down.
- Kanit Black Italic is the display face, kept to one job: the score on the card.
- The wordmark is Poppins Medium, outlined in `src/lib/logo.ts`, so the site loads no Poppins.
- 16px is the reading size; the home statement steps up to 20px. Controls, row cards, metadata and the footer's paragraphs are 14px; evidence is 12px monospace.
- Weight carries hierarchy within a size: 600 for section titles and accordion titles, 500 for row titles and controls, 400 for prose. Counts, points, scores and seconds use `tabular-nums`.

## Shape and depth

- Controls are pills, as in the reference: buttons, icon buttons and the URL field (`rounded-full`).
- No borders on cards, buttons or the field: a surface stands out by its fill alone. Row cards are 16px-radius `card` fills with no shadow, stacked 8px apart. Accordion items and list rows are row cards. Borders stay transparent so the focus ring, the invalid state and forced-colors mode still draw an edge.
- Secondary buttons and the field are flat, the same fill as the row cards and no shadow.
- Code-like blocks (the prompt) are `CodeBlock`s: 16px-radius blocks on `muted`, no header or file label, wrapped lines, folded to 256px under a fade with a `Show more` button below so the page scrolls and not the block, a copy button at the top-right corner that shows on hover or focus. The screenshot gets a 1px pure black or white outline at 10%.
- Icons are Phosphor, regular weight, 16px inside controls.

## Layout

- **Column**: `max-w-column` (624px, a 576px measure inside the 24px gutters), 48px from the top; the page ends on the footer's panorama. Sections sit 48px apart, and 64px from the footer; a section's title sits 16px above its content.
- **Header**: a 40px row, the logo at the leading edge, a secondary GitHub button at the trailing edge. The content starts 48px under it, except the home statement, 24px under it.
- **Home**: the statement and, 20px under it, the form, then Recently scored as a stack of row cards.
- **Report**: the score card (the column's full width), then the share row and the scan line, then the patterns as accordion cards, then Behind the score as tabs, then the skills worth installing as link row cards, most GitHub stars first, five to a page (external links, the star count and an arrow at the trailing edge, the arrow alone until GitHub has given a count, the list in `src/lib/data/taste-skills.json`), then Score another site. A visitor who arrives on a stored report, usually from a shared link, gets the form as Score your site right under Behind the score instead.
- **Footer**: on every page, one 14px line in `muted-foreground`: "© 2026 Humantaste", then Contact and Privacy as links, split by middle dots. The report puts How it works above it, the methodology in two short paragraphs; the home and the info pages leave it out. The page closes on the panorama, a drawing of a painter at a lake in one thin line weight, on every page, bleeding off both sides and the bottom. It is black ink on transparent (`assets/images/footer-panorama.webp`), masked over `foreground`, so it is one ink in both modes and reads as a negative in dark. From 1024px the footer text rests in its empty sky; below that the text ends 32px above it and the drawing crops to the painter, 224px tall at least. The score card prints a crop of the same drawing (`assets/images/card-scene.webp`).
- **Contact and Privacy**: a section-title `h1` and sections 48px apart, prose only. The words live in `src/lib/info-pages.ts`, which also feeds their Markdown.
- No sidebar, no app chrome: the reference's shell is out of scope.

## Components

- **Card** (`Card`): a `card` fill with no border or ring; only the loading state uses it.
- **Row card** (`Item variant="outline"`): host, a 20-tick meter and the score in one line; the whole card is the link and fills with `muted` on hover.
- **Accordion card** (`AccordionItem`): closed, the title and its value (points) on one 48px line; open, the content inside the same card, 16px side padding.
- **Tabs** (`Tabs`): a 40px `card` pill with `shadow-xs` holding 32px pill tabs; the active tab sits on a `muted` indicator that slides to it (200ms `ease-out`). The panel has no surface of its own: its content sits on the page, 16px under the pill. The score steps inside are row cards built like the pattern rows: the step in ink at 600, its value in prose grey on the trailing edge, the same 48px line. Behind the score uses them, so the report's details read as one section and not as more pattern cards.
- **Pagination** (`Pagination`): centred 16px under the list it pages, only when there is more than one page. 40px pills: the current page is a secondary button, the others ghost. `Previous` and `Next` lose their words on a phone and fade to 50% at the ends. Five number slots at most, the rest folded into an ellipsis. The page lives in the URL (`?page=2`, bare for page 1), and turning it keeps the scroll position.
- **Share row**: `Share on X` as the view's one primary button (a link to X's composer, the report's URL closing the text so the post unfurls with the score card), then two secondary icon buttons, `Copy share link` and `Copy image`; after a copy the icon turns to a check. If the browser blocks it, the icon turns to a warning and one `destructive` sentence sits under the row until the next try. An incomplete report is not stored, so it has no share row. The agent prompt is copied from the `Prompt` tab in Behind the score.
- **URL field** (`InputGroup`): one 40px filled pill; the input on the left and the dark `Score it` pill inside it on the right (`InputGroupAddon align="inline-end"`, `InputGroupButton variant="default" size="sm"`, 32px tall, 4px inset). An invalid URL rings the whole pill in `destructive`.
- **Meter**: 20 ticks, 2px wide, `foreground` up to the score and `meter-off` after.
- **Logo** (`Logo`, geometry in `src/lib/logo.ts`): a minimal paint palette (a disc with a filleted thumb bite and a hole at its centre of mass) before the word, in one ink. It sizes off the font size: `text-xl` in the header, the size of the statement. On the score card it sits at the bottom left in `foreground`; the score card's cover and the favicon are the mark alone.
- **Score card** (`HoloCard`, `holo-card.css`): the footer's drawing is printed on the card, the pointer (or the gyroscope) is the light, and the score's level is the material. It follows the theme. In light mode it is Pearl: white enamel, the drawing a blind print at 8%, the level a sheen laid over the whole card that slides with the tilt; on white a light cannot brighten a line, so its materials are deep inks. In dark mode it is Gloss: matte dark stock, the drawing printed in varnish that the light picks out in a pool. The number, the meter and the lit drawing wear the level's material; the type, the QR code and the logo stay one flat ink, so the code always scans. The effects stay stylised: no photoreal metal, no gold, and nothing offset, so every line stays sharp wherever the light goes.
- **Score card levels**: Matte (0–44): the unvarnished print, a flat number and no light. Chrome (45–74): silver (graphite on Pearl), no colour. Holo (75–89): on Pearl, Nacre, a silvery ink turning faintly between blue and lilac; on Gloss, a pearl thin film. Prismatic (90–100): dispersed light, the full spectrum in order (on Pearl, a sheen of spectral bands across the card), the number edged in the spectrum and the card alone framed in a spectral hairline. The thresholds live in `tierFor` (`src/lib/score.ts`).
- **Site card** (`/og.png`, `SiteCardImage` in `og.server.tsx`): the share image of every page without a score of its own. Two sentences on white, the first in ink and the second in prose grey, with the logo in ink at the bottom left.
- **Score card front**: the score at the top left with what it is beside it ("out of 100", then "How human this website looks."), and the QR code at the top right; the free height between; at the foot, the site, the meter, then the logo at the leading edge. The card carries no opinion on the score: Jev's read weighs the score and shows only in Behind the score. The share image (`og.server.tsx`) draws the same layout as the Pearl card at rest, whatever the theme; it leaves out the number's spectrum rim, which the renderer cannot stroke.

## States

- Focus: a 3px blue ring at 50% (`ring`) on every control, links and cards included.
- Hover only where a pointer can hover: row cards and secondary buttons step from `card` to `muted`, link underlines step up to `muted-foreground`. Accordion triggers don't underline.
- Copied: the icon cross-fades to a check (scale 0.25 → 1, 4px blur, 300ms `ease-swap`), and an `<output>` announces the result.
- Loading: no score card yet. A `Card` the score card's size holds the Scan spinner (40px) above one 20px line, 16px on a phone, that rolls through what the scan checks every 1.7s; the lines run on a clock, not on progress. The current line wears the `shimmer` utility, the one moving gradient allowed outside the score card. When the score is ready the content fades (180ms) and the score card lands on the `Card`, ready to peel.
- Fresh score: a scan that just ran (not one read from the store) lands under a cover: a stylised chrome sheet, silver bands under fine ruled lines, with the mark printed on it in a dark film the lines run through; the same at every level, so the level stays a surprise. The sheet runs past the bottom-right corner into a clear tab, its ink thinning out onto it, and the cover reads "Pull to see the score" beside it, the way packaging says how it opens. A hand shows the pull up to three times once the card is on screen; hovering the tab lifts it a little. Dragging lifts the corner toward the viewer, then folds it back over the cover, its underside the sheet's dull back. The cover only shines while it turns: flat and still, it shows its print and no glare. Once a tenth of the cover is off, the reader can swing the tip down or to the right and the peel front pivots after it. At nine tenths the rest lets go and the cover flies off and the front lights up, as it does from a tap on the tab or the keyboard; let go any earlier, however fast, and the cover stays exactly where it was left, so it can be peeled in several pulls, picked up again by the tab or anywhere on its bare back; only a corner that lifted without folding over drops back. Once the reader touches the tab, the cover makes sound: the adhesive crackles as fast as it peels, the tab ticks as it lifts, the corner slaps back when it lands and the sheet flutters off on release; the hint stays silent. Reduced motion skips the cover.
- Rescore: `Score again` leaves the report as it is while the scan runs. Once the new score is ready, the old card tips back the way it landed and fades (300ms `ease-out`) while the patterns and Behind the score fade under it (180ms); then the new card lands under its cover and they fade back in, exactly as for a fresh score. Reduced motion fades the old card out and the new one in, and nothing else moves.
- Motion access: on iOS, where the browser needs a tap before it can read the gyroscope, a reader who hasn't decided gets a `Dialog` as the card arrives (`popover` fill, 16px radius, no border or blur, a 40% black scrim). An `IconStack` above the title and text says what the motion does and that the browser asks next; `Turn on motion` raises the browser's prompt, `Skip for now` holds off for the session. Reduced motion, and browsers with no prompt, never see it.
- Errors: one sentence in `destructive` that says what to do next.

## Do / Don't

- Do lay out primitives; the look lives in the theme and the primitives. A className on a primitive carries layout only.
- Do turn a list into stacked filled row cards, never into ruled flat rows.
- Don't put a border on a card, a button or the field; step the fill instead.
- Do keep the card's materials for the score card, and blue for focus.
- Don't add gradients, glows, blur, emoji, pills above headings or tracked uppercase labels. humantaste scores sites down for each of these.
- Don't bring in the reference's sidebar, its Inter face or its blue fills.
