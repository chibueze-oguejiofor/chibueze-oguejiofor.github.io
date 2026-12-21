# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal portfolio website for Chibueze Nnamdi Oguejiofor, hosted via GitHub Pages. Built on the Start Bootstrap "Agency" template (Bootstrap 4, SCSS, jQuery), adapted into a **multi-page site**.

## Pages

Seven root HTML files. `contact.html` is a pure meta-refresh redirect to `bio.html` (no navigation, no CSS/JS). The old Contact page was retired in Aug 2026 because its content duplicated the footer; the redirect keeps old links alive. The six real pages are:

- **`index.html`** is the **home page** (since 21 Dec 2026; before that it was a redirect to `bio.html`), laid out like the ubadah.sy home page. It **fits on one screen, footer included**, at most laptop sizes: the owner asked for a home page that needs no scrolling. The longer first paragraph of 21 Dec 2026 (two sentences, ≈385 characters) makes the smallest laptop windows scroll a little. **The owner accepted this** in preference to a smaller font or a layout change, so don't "fix" it unasked. The measured overflow is 5px at 1366×680, 8px at 1280×700, 29px at 1200×700 and 105px at 992×700. `<body class="home">` makes the page a flex column as tall as the window, so the footer sits at the bottom and the hero is centred in the rest. One section, `section.home-page > .page-wrap > .hero-grid`, with two children:
  - **`.hero-text`** (left), from top to bottom:
    - `h1.hero-name`: "Chibueze N." / "Oguejiofor" with a small `<small>Ph.D.</small>`;
    - `p.hero-role`: "Scientist II · Verisk Catastrophe & Risk Solutions, United States", in three `span`s that never break inside from 576px;
    - `.hero-prose`: **only the first bio paragraph** ("I am a research scientist applying my expertise …", two sentences);
    - `a.home-more`: "bio →" to `bio.html`, a small `$primary` link whose arrow nudges right on hover.
  - **`.hero-photo`** (right): the headshot `a.profile-photo > img/Chibueze.jpg`, a circle with a thin blue ring. Under it, `div.scholar-links` holds four **pill buttons with logos**, in the owner's order:
    - CV (`.cv-link`, `fa-file-pdf`, the PDF);
    - ORCID (`.orcid-link`, `img/orcid.svg`);
    - GitHub (`.github-link`, `fab fa-github`);
    - Google Scholar (`.gscholar-link`, `fa-graduation-cap`).

    Each pill hovers in its brand colour.

  Below 992px the order is headshot and buttons (centred), then the text. On a 390×844 phone the paragraph ends on the first screen; "bio →" and the footer are just below it.
- **`bio.html`** is laid out like ubadah.sy/bio: `section.bio-page.page-section#about > .page-wrap`, holding:
  - `h1.page-title` "Bio";
  - `div.bio-grid`, holding:
    - **`div.bio-prose`** (left): **the second and third bio paragraphs** (the Notre Dame doctoral research, then "In addition, I also investigate …");
    - **`div.bio-timeline-section#timeline`** (right): `h2.bio-aside-heading` and the academic timeline as a **plain list**. Each `li.bio-timeline-item` is `p.tl-degree`, `p.tl-place`, `p.tl-years`, then an optional `p.tl-thesis` with the [DOI] link. There are no cards.

  The timeline is taller than the two paragraphs, so there is blank space under them on desktop; the owner wants the timeline on the right regardless. Below 992px the timeline follows the paragraphs, behind a hairline.
- **`research.html`** is a `.tile-grid` of three tiles in the owner's chosen order. The pop-up ids are not in tile order:
  1. Eddies In The Hurricane Eyewall (`#portfolioModal2`)
  2. Turbulence In Hurricanes (`#portfolioModal1`)
  3. Tropical Cyclone Rapid Intensification (`#portfolioModal4`)

  Keep the toolbar section links and the `searchIndex` entries in the same order. Each tile opens a Bootstrap modal. The RI and Turbulence modals carry the verbatim JAS abstracts as two left-aligned paragraphs inside a `div.modal-abstract`, closed by a muted italic `p.item-note` publication line.
- **`publications.html`** is one 896px column with three groups: `ul.pub-list > li` with ids `peer-reviewed`, `thesis-dissertation` and `conferences`.
  - Each group is a light lowercase Newsreader heading (`p.text-muted`) over a `ul.pub-entries` list, one `li` per publication, with no bullets.
  - Groups after the first are set off by a hairline.
  - An entry's links are grouped in a trailing `div.pub-links` row: 13px `text-link`s on their own line below the citation, labels in their written case.
  - **Author lists** are AMS-style:
    - the owner surname-first in bold (`Oguejiofor, C.N.`);
    - coauthors as initials + surname with every known middle initial (`G.H. Bryan`, `R. Rotunno`, `P.P. Sullivan`, `D.H. Richter`, `C.E. Wainwright`, `J.E. Rudzin`);
    - a serial comma and `and` before the last author;
    - title and venue separated by a period.
  - Dashes in venue and title text are spaced hyphens (` - `) site-wide; there are no en or em dashes anywhere.
- **`satellite-products.html`** is a `.tile-grid` of three tiles, with thumbnails CSS-cropped to a square frame, and modals with MP4s.
  - The tiles, in order: SAR (Hurricane Polo, 2026: `cyclone_polo2026.png` / `.mp4`), EarthCARE (Typhoon Fung-Wong, 2025) and Geostationary (Hurricane Melissa, 2025: `hurricane_melissa2025.png` / `.mp4`).
  - **Pop-up videos must be H.264 and under 100 MB.** GitHub rejects any file over 100 MiB. The owner's notebooks export 4K HEVC (level 6), which Firefox and many Chrome setups can't play. Make web copies with the ffmpeg in the owner's `satdl` conda env: `/opt/anaconda3/envs/satdl/bin/ffmpeg -i IN.mp4 -vf "scale=1950:-2:flags=lanczos" -c:v libx264 -preset slow -crf 22 -profile:v high -pix_fmt yuv420p -movflags +faststart -an OUT.mp4`. Raise the CRF if a file is over 50 MB.
  - Keep thumbnails about 1950 px wide (`sips --resampleWidth 1950`).
- **`press.html`** (added 21 Dec 2026) is news coverage of the owner's work: one 896px column, `section.page-section#press > .page-wrap--narrow`, with `h1.page-title` "Press" over a `ul.press-list`.
  - Each item, **newest first**, is an `li.press-item`:
    - `h2.press-title`, the story's headline as a link to it;
    - `p.press-meta`, "Outlet · Month D, YYYY";
    - `p.press-excerpt`, the story's opening sentence, verbatim.
  - Items after the first are set off by a hairline.
  - **To add an item**, copy an `li.press-item` to the top of the list, and add a Press entry to `searchIndex`. The toolbar link has no section list, so the other pages need no change.
  - The first item is the Notre Dame College of Engineering story of 10 Oct 2022 on the NCAR Graduate Visitor Program.

**Every page shares one navigation block, duplicated verbatim** in all 6 real pages (no templating). In order, it contains:

- `a.skip-link`;
- `header.site-header`, holding `a.site-brand` (the name, italic, on two lines, linking to `index.html`) and `button.menu-toggle`. **`index.html` leaves out `.site-brand`**, because its hero is the name.
- `nav#sideNav.side-nav`, holding `ul.side-nav-list`. That list starts with a plain `li` for Home (`a.side-link` to `index.html`, with no section list and no caret), then four `li.has-submenu` items: Bio, Research, Publications and Satellite Products, and last a plain `li` for Press (`a.side-link` to `press.html`, no section list and no caret, by the owner's choice, so that new press items never touch the toolbar). Each `has-submenu` item has:
  - `a.side-link` (rendered lowercase);
  - `button.submenu-toggle`, the caret used in the phone menu;
  - `ul.submenu` with the **section links**:
    - Bio → `#about`, `#timeline`, the CV PDF;
    - Research and Satellite Products → their three tiles as `page.html#portfolioModalN` (the hash opens the pop-up);
    - Publications → `#peer-reviewed`, `#thesis-dissertation`, `#conferences`.
- `div.side-nav-controls`, with `button#search-toggle` and `button#theme-toggle` (both `.nav-icon`).

The page content then sits in `main#main-content.site-main`. The modals stay outside `<main>`.

Rules for changing the navigation:
- Any navigation change must be applied in all 6 files.
- **A renamed or added tile or section needs its submenu entry updated in all 6 files too.**
- Each page hardcodes `active` + `aria-current="page"` on its own link, and `js/agency.js` also sets them by filename.

Contact info lives only in the footer (`footer.site-footer#contact`), which is duplicated on all 6 pages.

## Build Commands

There is no npm toolchain. The former gulp pipeline (`package.json`, `package-lock.json`, `gulpfile.js`, `.travis.yml`, `.browserslistrc`) was removed in Aug 2026 to clear Dependabot alerts. The build uses the globally installed `sass` CLI and `terser`:

- `sass scss/agency.scss css/agency.css --load-path=node_modules` compiles the CSS. This is the file pages link.
- `sass scss/agency.scss css/agency.min.css --load-path=node_modules --style=compressed --no-source-map` builds the minified CSS. It is built but not linked.
- `terser js/agency.js -o js/agency.min.js --compress --mangle` minifies the JS. Pages load the **minified** file.

**Cache busters:** pages link `css/agency.css?v=N` and `js/agency.min.js?v=N`. After changing CSS or JS, bump the corresponding `?v=` in **all 6 pages**, or GitHub Pages serves stale assets.

## Architecture

### Design

**Design (20 Dec 2026 redesign).** At the owner's request, the fonts, font sizes and page arrangement are modeled on https://ubadah.sy/, an Astro + Tailwind site. That means:
- a floating toolbar at the left edge;
- lowercase light-serif page titles;
- a centred content column;
- a quiet footer.

The owner's **colour theme was kept** (see Colours below).

The owner's choices for this redesign:
- until 21 Dec, the bio landing page as name, role and the three paragraphs together on the left; on the right, the headshot, the CV / ORCID / GitHub / Google Scholar pill buttons (logos and brand hovers), then the timeline. This was revised twice on the same day:
  - the first version, a first screen with only the first paragraph and quiet text links, left a large gap on a laptop and split the bio;
  - the timeline then sat under the bio for one deploy, before the owner moved it to the right column;
- **21 Dec 2026: home and bio split**, at the owner's request, after the ubadah.sy home page, so the landing page needs no scrolling. `index.html` became a one-screen home page with the headshot, the pills, the name, the role and the first paragraph, plus a "bio →" link. `bio.html` kept the other two paragraphs, with the timeline still on the right, under a "bio" page title. The owner chose to fit the footer on the first screen too (the photo shrinks on shorter windows), the "bio" title, and the "bio →" link;
- the timeline as a plain list;
- section links kept, as flyouts beside the toolbar;
- the toolbar and footer light, not navy.

The model's particle animation was not wanted; the home page shows the plain headshot. The previous IAS-modeled look (Dec 2026: Gill Sans / Bodoni, navy top navbar, navy footer, outlined timeline cards) is gone.

**Colours** are the navy/blue/white "glacier" theme of https://biaozhao.scholar.princeton.edu/people/biao-zhao-phd, adopted 19 Dec 2026. Its `theme--glacier` custom properties supply the values. The site returns 403 to plain fetches, so read it with headless Chrome.

| Role | Variable / value |
|---|---|
| Page background | `$page-bg: #f8f9fb` |
| Text and headings | `#121212` |
| Links and accents on light surfaces | `$primary: #084266`, over a slate `#bac7d8` underline |
| Toolbar and flyout surfaces | white, with an `rgba($ink, .18)` hairline and a soft shadow |
| Card surfaces | pure white |
| The current-page bar in the toolbar | `$primary` |
| Buttons | navy (`$ink` = `$navy: #042133`) |
| Accent in dark mode | cyan (`$cyan: #4ef1ff`) |

The model's cream and forest green were deliberately not used.

### Layout

Layout constants live in `_variables.scss`:

| Variable | Value | Meaning |
|---|---|---|
| `$rail-bp` | 992px | The toolbar shows from here; below it, the phone layout |
| `$header-h` | 80px | Desktop top strip |
| `$header-h-mobile` | 68px | Phone top bar |
| `$main-offset` | 200px | Left padding of `<main>` that clears the 180px toolbar |
| `$wrap-wide` | 1152px | Content column for bio and tile pages |
| `$wrap-narrow` | 896px | Content column for publications |

`.page-wrap` / `.page-wrap--narrow` centre the column in the space right of the toolbar.

### Styles

All custom styling lives in `scss/`; there are no inline `<style>` blocks in the HTML. The entry point `scss/agency.scss` imports the files below.

**`base/`:**
- `_variables.scss`: the palette, the navy-tinted dark palette `$dark-*`, and the layout constants above.
- `_mixins.scss`: the font stacks and mixins:
  - `body-font` and `heading-font`; the old names `heading-font-text`, `serif-font`, `script-font` and `caps-size-adjust` survive as aliases or no-ops;
  - `text-link`: `$primary` text with a 1px `$slate` underline at a 0.2em offset, which turns `currentColor` on hover while the text turns `$navy`;
  - `label-link`: `text-link` at 13px;
  - `label-font`: 12px tracked uppercase.
- `_page.scss`: the globals:
  - `:root { --header-h }` and `scroll-padding-top`;
  - body 16px / 1.5, with headings in Newsreader 300;
  - `.skip-link`;
  - `.site-main` (padded clear of the toolbar from 992px);
  - `.page-section` padding;
  - `.page-wrap`;
  - `.page-title`, the lowercase h1 at 60 / 48 / 36px;
  - the Bootstrap `.container`, which only the modals still use;
  - the publications list styles.

**`components/`:**
- `_buttons.scss`: `.btn` at 14px / 500 in normal case with a 4px radius. `.btn-primary` is navy with white text and turns `$primary` blue on hover. In dark mode it is outlined in `$sky` and fills `$sky` with navy text.
- `_navbar.scss`: the **left toolbar, top strip and phone menu**.
  - **From 992px**, `.side-nav` is fixed at `left: 0; top: 50%` (vertically centred), 180px wide, white at 95% with a hairline and soft shadow.
    - `.side-link` labels are 14px lowercase at 70% text.
    - The current page is at weight 500, with a full-height 2px `$primary` bar from `::before`.
    - On hover, a half-height faint bar appears and a 1px underline grows in from the left (`::after`, `scaleX`).
    - Each `.has-submenu` opens its `.submenu` as an **opaque flyout panel to the right of the toolbar** on `:hover` / `:focus-within`. An invisible `::before` bridge lets the pointer cross the gap.
    - `.site-header` is a fixed 80px strip in the page colour at 80% with a 12px backdrop blur. It ignores pointer events, except for the name at top 24px / left 24px.
  - **Below 992px**, `.site-header` is a fixed top bar (name left, menu button right). The menu button toggles `html.menu-open`, which turns `.side-nav` into a full-screen overlay:
    - centred Newsreader 24px links (Home has no caret, so its link drops the caret offset);
    - the caret buttons that expand each page's section list;
    - then the search and theme buttons.
    - The page behind is scroll-locked.
  - Z-order: the phone bar (1035) and overlay (1032) sit under Bootstrap's modal backdrop (1040), so pop-ups dim them.
- `_theme.scss`: the **search panel and dark mode**. It is imported last so its overrides win.

**`layout/`:**
- `_team.scss`: the home page, then the bio page.
  - **One screen (home).** `body.home` is a flex column with `min-height: 100vh` / `100svh`. `.site-main` grows (`flex: 1 0 auto`), and `.home-page` centres the hero vertically, so the footer sits at the window's bottom.
  - **The home grid.** `.hero-grid` places its two children by `grid-template-areas`:
    - below 992px, one column: `photo / text`;
    - from 992px, `"text photo"`, centred vertically against each other.
  - **Column sizes (home).** The right column is 300px with a 40px gap at 992–1199px, where the pills stack one to a row. From 1200px it is `clamp(320px, 28vw, 420px)` with a 64px gap, so the pills always fit two to a row.
  - **Photo size (home).** The `--home-photo` custom property on `.home-page` sets it:
    - 180px on phones and 220px from 576px;
    - `clamp(160px, 100vh - 520px, 220px)` at 992–1199px;
    - `clamp(200px, min(28vw, 100vh - 420px), 420px)` from 1200px.

    The subtracted heights are the header, the padding, the pills and the footer. If any of those change, re-measure that `scrollHeight === innerHeight`.
  - **The name and role line.** The name size is fluid, `clamp(2.75rem, 1rem + 4.2vw, 4.5rem)`, so "Oguejiofor" never wraps. The role line drops to 16px at 992–1199px. Right at 992px it wraps to three lines at its separators.
  - **The bio grid.** `.bio-grid` is one column (`prose / timeline`) below 992px, where `.bio-timeline-section` sits 40px below the paragraphs over a `$hairline` rule with 32px padding. From 992px it is `minmax(0, 2fr) minmax(300px, 1fr)`, after ubadah.sy/bio's `2fr 1fr`, with a 48 / 64px gap, and the timeline loses the rule. `.bio-prose` paragraphs are 16px apart.
  - **Pills.** `.scholar-links` is a grid, `repeat(auto-fit, minmax(150px, 1fr))` with a 10px gap and a 360px max. It is 2×2 from 1200px and on phones, and one column at 992–1199px. The `.scholar-link` pills restore the pre-Dec-20 style and brand hovers:
    - white, with a `#d9dce1` border and a 100px radius, at 15px / 500;
    - hovers: ORCID green, Google Scholar blue, GitHub gray, and CV in `$primary`.

    The dark-mode versions are in `_theme.scss`.
- `_press.scss`: the press list.
  - Hairlines between items, 40px apart.
  - The headline is Newsreader 20px / 400, in the text colour over the slate `text-link` underline, turning `$primary` on hover.
  - The outlet and date are 14px `$muted`; the excerpt is 16px / 1.625.
  - In dark mode the headline is `$dark-text` and turns `$cyan` on hover (restated in `_theme.scss`).
- `_timeline.scss`: the plain timeline list. It uses 14px text, a medium-weight degree, the institution at 75% and the years and thesis in `$muted`. The heading is an 18px lowercase light serif.
- `_portfolio.scss`: the tiles and modals.
  - **The grid.** `.tile-grid` is a CSS grid: 3 columns from 992px, 2 from 576px, 1 below, with a 32 / 40px gap.
  - **The card.** Each `.portfolio-item` is a column flexbox with `.portfolio-card` (`flex: 1`), so tiles in a row are equal height. The card is white with a 1px `$hairline` frame. On hover it lifts by `translateY(-4px)` with a `0 12px 24px rgba(0,0,0,.1)` shadow and the frame darkens to `#333`. This is the profconradi.com model: no scale, no colour accent.
  - **The link.** `a.portfolio-link` wraps only the `<img>` and has a **white backing**, because some thumbnails are transparent PNGs.
  - **Thumbnail frames:**
    - `#research … img { aspect-ratio: 1200 / 920 }`;
    - `#satellite-products … img { aspect-ratio: 1 / 1 }`.
  - **Captions.** The `h4` is Newsreader 20px / 400. The `p` is 15px muted. The trailing DOI `> a` is a `label-link` pinned to the caption bottom.
  - **Modals.**
    - The background is `$page-bg` and the `h2` is Newsreader 300 at 40 / 30 / 26px. The titles are in their written case (no `text-uppercase`).
    - Body text is 18px / 28px, and `p.item-intro` / `p.item-note` are italic.
    - `.modal-abstract` is left-aligned.
    - `video { max-width: 100%; height: auto }`.
- `_footer.scss`: `.site-footer`, the five contact icons as plain `$muted` icons that turn `$primary` on hover, then the "Connect with me" `p.footer-label`.
- Dead layout files: `_masthead.scss`, `_services.scss` and `_contact.scss`.

### Typography

The site uses two Google Fonts families, after ubadah.sy:
- **Text** is `$font-sans`: **Libre Franklin**.
- **Headings** are `$font-display`: **Newsreader**, a variable serif whose optical-size axis follows the font size through `font-optical-sizing: auto`.

Both load from one Google Fonts `<link>` (plus two `preconnect` hints), just after the Font Awesome link in each page's `<head>`:

```
family=Libre+Franklin:ital,wght@0,300..700;1,400
family=Newsreader:ital,opsz,wght@0,6..72,200..800;1,6..72,300..500
```

Sizes follow the model:

| Element | Size |
|---|---|
| Body | 16px / 1.5 |
| Prose (bio paragraphs, pop-up text) | 18px / 28px (16px / 1.625 under 768px) |
| Page titles | Newsreader 300, 60px from 1024px, 48px from 768px, 36px on phones; lowercase via CSS |
| Publication group headings | 24px light, lowercase |
| Timeline heading | 18px light, lowercase |
| Tile titles | 20px |
| Toolbar labels | 14px lowercase |
| Small links | 13px |
| Home-page name | Newsreader 700, up to 72px |

`text-transform: lowercase` is the only case change. Content is stored in its normal case.

### Dark mode

An inline boot script in each page's `<head>`, just before the CSS link, applies `dark-mode` on `<html>` from `localStorage('theme')`, falling back to the system `prefers-color-scheme`. This prevents a flash of the wrong theme. The toolbar's `#theme-toggle` button (moon / sun icon) toggles the class and persists the choice.

All dark styles live in one `html.dark-mode` block in `scss/components/_theme.scss`. The palette is navy-tinted:

| Role | Value |
|---|---|
| Page | `#0b1620` |
| Tile surfaces | `#12202c` |
| Pop-ups, flyouts and the search panel | `#0f1c28` |
| Hairlines | `#233243` |
| Text | `#e6ebf1` |
| Muted text | `#a4b1c0` |
| Links | `$cyan` (`dark-text-link`) |
| Toolbar bar and headshot ring | `$sky` |
| Toolbar | the page colour at 95% with a white 15% hairline |

**Specificity gotchas** (each has bitten once):
- The leading `html.dark-mode` adds (0,1,1) to every dark rule. So a dark *rest-state* rule silently beats the matching light-mode `:hover` rule. Wherever dark mode restyles a rest state that has a light hover on the same property, the hover is restated in the dark block: toolbar links, icon buttons, flyout links, `.portfolio-card`, links, the home page's `.scholar-link` pills and "bio →" link, and `.btn-primary`, whose light hover is `!important`, so the dark one is too.
- In the other direction, a dark rule must be spelled at least as specifically as the light one it overrides. For example, the flyout panel needs `.side-nav-list > li.has-submenu > .submenu`.

### Search

The toolbar's search button toggles a floating panel built by `js/agency.js`.
- **Shape and position.** It is in the toolbar's surface style, `min(560px, 100vw − 32px)` wide. From 992px it sits at 96px from the top, centred over the content column; below 992px it sits just under the top bar.
- **Behaviour:**
  - results appear live as you type;
  - Enter opens the first result;
  - Escape closes search first and then the phone menu;
  - a second click, the × button or a click outside also closes it;
  - `aria-expanded` on the button tracks it.
- **Data.** The searchable content is a **hand-maintained static index array (`searchIndex`) in `js/agency.js`**. When adding or changing site content, update the matching index entries and re-minify.
- **Styles** are at the top of `_theme.scss`: result labels in `$primary`, matches marked with `rgba($primary, .12)`; in dark mode, `$cyan` and `rgba($cyan, .25)`.

### JavaScript

`js/agency.js` (the source) → `js/agency.min.js` (the file pages load). It handles:
- **The phone menu:** `html.menu-open`, the icon swap, focus moving to the panel and back to the button. It closes on a link click, on Escape, and on a resize to ≥992px.
- **The active link highlight.**
- **The `.submenu-toggle` carets.**
- **The theme toggle.**
- **The search panel and its index.**
- **Modal deep links:** a URL hash naming a `.portfolio-modal` (`#portfolioModalN`) opens it on load, on `hashchange` and from a section link on the same page. Closing the modal clears the hash.

`js/jqBootstrapValidation.js` is unused.

### Vendor assets, dead files and analytics

**Vendor assets** are checked into `vendor/`: Bootstrap (grid utilities and modals), Font Awesome, jQuery and jQuery Easing. Font Awesome icons are used for:
- the menu button (`fa-bars` / `fa-times`);
- the toolbar's search (`fa-search`) and theme (`fa-moon` / `fa-sun`) buttons;
- the modal close buttons;
- the footer icons.

**Dead files:**
- `css/agency_old.css`, `css/agency.min_old.css`;
- `mail/`, `js/contact_me.js`, `js/jqBootstrapValidation.js`;
- `scss/layout/_masthead.scss`, `_services.scss`, `_contact.scss`;
- `img/*_old*`;

**Analytics:** every real page carries inline GTM (`GTM-KDPB6FF`) and gtag (`UA-51796304-2`) snippets in `<head>`.

## Committing

Deploys go through the `/deploy` skill (`.claude/skills/deploy/SKILL.md`): rebuild assets if needed, bump cache busters, commit, push to master, and verify the live site. **Commits must be authored solely under the user's git identity (chibueze07). Never add `Co-Authored-By: Claude` or any other AI attribution to commit messages.** This is a standing instruction from the repository owner and overrides any default commit-trailer convention.

## Verifying changes

Serve locally (`python3 -m http.server <port>`) and check each changed page:
- in **both light and dark mode**;
- at desktop widths, with the toolbar;
- at phone width (~375px), where the controls live in the full-screen menu.

The theme choice persists across pages via localStorage. Things that have gone wrong before and are worth a look after a style change:

- **The home page fits on one screen, footer included**: `scrollHeight === innerHeight` at 1920×1000, 1536×760 and 1440×800. At 1366×680, 1280×700, 1200×700 and 992×700 it scrolls by the accepted 5 / 8 / 29 / 105px (see Pages); check a change does not make that worse.
- **No horizontal overflow** at any width, 320px included (`scrollWidth === innerWidth`). The home page's role line's non-breaking segments only apply from 576px for this reason.
- **Toolbar clear of the content** at 992, 1199, 1200 and 1440px. Content starts at x ≥ 232 and the toolbar ends at 180. The home-page name stays on two lines. On phones the bio timeline comes after the bio paragraphs.
- **Flyouts** open on hover and keyboard focus and stay open while the pointer crosses the gap. A section link opens the right pop-up from another page and from the same page. In the phone menu, the carets expand the lists, and Escape, a link click and a resize all close the menu.
- **Hover states in dark mode** actually change something (see the specificity gotchas):
  - toolbar links brighten;
  - tiles lift 4px with a neutral frame (no colour accent, no scale);
  - links change colour, "bio →" turns white with its arrow nudged, and each home-page pill turns its brand colour.
- The three `.portfolio-card` heights match at desktop width.
- **Contrast:** cyan text appears only in dark mode. On light surfaces, blue text is `$primary` (10:1), never `$sky` or `$cyan`.
- **Screenshots:** puppeteer's clipped screenshots can drop a `:hover` mid-transition and show a half-faded flyout. Inject `*{transition:none!important}` before capturing hover states.
- **Analytics:** automated test loads should block the Google Analytics / Tag Manager hosts, so test visits are not recorded.
