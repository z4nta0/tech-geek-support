# Project CLAUDE.md: tech-geek-support

TechGeek.support, z4nta0's free tech help site for everyday people (React,
Vite, React Router), deployed on Netlify at https://techgeek.support/. Every
rule in the user-level CLAUDE.md applies here, from the rebuild on (decided by
the user 2026-10-16); this file records only what's specific to this project.
TechGeek.dev (`../tech-geek-dev`) is the source of this project's configs and
test suites, TechGeek.cards (`../tech-geek-cards`) the closest worked example
of a sister site built on the shared design from its first day, and the
shared design comes from `techgeek-design` (`../techgeek-design`, installed
from its `v0.7.3` tag; `v0.7.2` brought the skip link, the scroll
restoration on back, forward, and reload, and the menu closing on any link
click, and `v0.7.3` lifts the skip link on hover only while it's focused,
updated 2026-11-16).

## Origin and sibling sites
This repository once held the portfolio, the support articles, and the
greeting cards on one site. It split into three sister sites that share one
design: techgeek.dev (the portfolio), techgeek.cards (the cards), and
techgeek.support (this project, converted last, since it was the live site).
- **Cut down to Support only** on 2026-10-16 (the `support-only` branch,
  merged as version 1.10.0), then rebuilt from TechGeek.dev's configs on the
  `rebuild` branch.
- **No redirects** from the old portfolio and card addresses (`/work`,
  `/fathersdaycard`, and the like), decided by the user 2026-10-16: they
  weren't live long or shared much, so they reach the 404 page.
- **History purge** (2026-10-12): every PNG, video, `node_modules/`, and
  `dist/` was removed from the whole history, taking the repository from
  about 310 MB to under 10 MB. Large image originals are never committed.

## Kind of site
Decided by the user 2026-10-16. z4nta0's real help site, indexed with normal
SEO (never the demo treatment), and free.
- **Audience**: everyday, non-technical people with device problems, and
  people who want to understand what something is or how it works (AI, the
  cloud, ...). Never developers or coding questions, which have far better
  resources elsewhere, so there are no programming topics. Exception
  (decided by the user 2026-12-09): setting up AI to run on your own
  computer is in scope, its developer-leaning steps included (WSL, and
  using a local model in VS Code), since the install is what an everyday
  reader needs help with; the coding itself stays out.
- **Feel**: calm and reassuring first, techy but never intimidating, with a
  small touch of whimsy that never undercuts competence.
- **Pages**: Home, Articles (the help center, each article at its own
  address), About, Contact (the question form, the site's main action), and
  a 404, following TechGeek.dev's and TechGeek.cards' page conventions.
- **Topics**: Windows, Mac, iPhone, iPad, Android, Linux, Smart Home,
  Internet & Wi-Fi, Email & Accounts, Scams & Safety, AI (added by the user
  2026-12-23, since AI articles keep coming), and Understanding Tech (the
  "What is...?" questions).
- **Promise**: all help is free, and every question is answered by email
  within 24 hours.
- **Question form**: Netlify Forms, as on the sister sites (replacing the old
  EmailJS function): a hidden copy of form `question` in `index.html`
  registers its fields (name, email, topic, question, and the `bot-field`
  honeypot), and the page posts them form-encoded to `/`. The email address is
  optional (decided by the user 2026-10-16): its hint says it's only used to
  reply and that without it there's no reply or follow-up question, so the
  visitor checks back for an article, and the thank-you says the same when
  none was given. Netlify emails each
  submission to contact@techgeek.support with the visitor's email as the
  reply-to.
- **Help tips** (decided by the user 2026-10-17): the email and question
  hints sit behind a small "?" button (`pages/contact/help-tip.tsx`) that
  follows each label, opening a bubble on a mouse hover or on a click or tap,
  and closing on Escape, a press elsewhere, or focus moving elsewhere (added
  2026-11-15, in the audit, since the email tip's bubble hid the field Tab
  moved on to); each field still names its bubble for screen readers. The
  password warning also shows as the question box's placeholder, so every
  visitor sees it before typing.
  The labels ease from the base plus 2 size toward the base plus 1 size with
  the form's own width (`3.8cqi`), and the email label reads "Your email
  (optional)", so every label and its tip stay on one line at every width;
  the longer "Your email address" couldn't fit beside its tip above
  1,024px at a readable size. The name and email boxes show "John" and
  "you@example.com" as placeholders.
- **Structured data**: a `WebSite` for this domain whose author is the same
  `Person` TechGeek.dev describes (`https://techgeek.dev/#person`), as
  TechGeek.cards does.
- **Voice**: page copy speaks in the first person as "the Tech Geek"
  (decided by the user 2026-10-16), the friendlier name for z4nta0, which is
  a developer moniker; z4nta0 appears only in the author meta and the
  structured data. Home's eyebrow reads "Your friendly neighborhood Tech
  Geek", a nod to Spider-Man's tagline and the site's touch of whimsy.
  Articles speak to the reader as "you".
- **Privacy** (decided by the user 2026-10-16): a visitor's email address has
  one purpose, letting z4nta0 reply, and the copy says so plainly: never
  sold, shared, added to a mailing list, or used for anything else. Copy
  never claims it isn't stored, since Netlify Forms keeps each submission in
  the site's dashboard until it's deleted. A question that becomes an article
  is rewritten from scratch, so nothing in it points back to whoever asked.
- **Article link previews** (decided by the user 2026-10-16): each article
  gets its own preview card and tags when shared, as each card does on
  TechGeek.cards, built in the SEO step.
- **Ko-fi** (decided by the user 2026-11-01, following TechGeek.dev): the
  README ends with the shared Support section, and About closes with a white
  Support My Work band below the privacy panel, its "Buy Me a Coffee" button
  opening https://ko-fi.com/techgeekdev in a new tab from `TIP_URL_STR` in
  `pages/about/about.tsx`. Its wording follows dev's, said for this site: the
  help is free and always will be, and a tip is never expected.
  `tests/interaction/ko-fi.spec.ts` checks the link.
- **License** (decided by the user 2026-11-01, per the user-level Licenses
  rule): the code is source available under the PolyForm Noncommercial
  License 1.0.0 in `LICENSE.md`, whose note keeps the written content,
  images, and TechGeek name and marks all rights reserved, so the site never
  calls its code open source.
- **Future feature, not now**: talking with z4nta0 directly (live help or
  booked sessions), which the user may add once they know they have the
  time.

## Theme
Decided by the user 2026-10-16, mixing the three directions offered:
- **Hero**: "Calm Signal": the pitch beside the signal rings
  (`ui/signal-rings.tsx`), a speech bubble at the center of soft teal rings
  that ripple out once as the page opens, with an orange sparkle that pops in
  after them. In one column (768px and below) the rings lead the hero on their
  own row, a step smaller (about 243px, the p10 step) at every width down to
  320px, as the sister sites' stacked pictures do, with a small drawing of the
  site's motif on each side (speech bubbles, signal arcs, a sparkle, dots)
  filling the room down to 441px and hidden below, where it would shrink to
  specks (decided by the user 2026-10-19, replacing the 2026-10-17 small rings
  beside the eyebrow). The heading's last line and the Ask a Question button
  fall below an iPhone SE's first screen, the same tradeoff the sister sites
  accept. The eyebrow's label eases from the base plus 1 size toward the base
  size below about 455px (`3.2vw`), so it stays on one line down to about
  350px; below that it wraps, too long for a 320px screen at any readable size
  (decided by the user 2026-10-19).
- **About hero** (decided by the user 2026-10-19): the same stacked layout as
  Home's, following TechGeek.dev's About page: at 768px and below the portrait
  leads the hero, a step smaller (about 183 by 242px, the p09 step, dev's size)
  at every width down to 320px, with the same two drawings beside it down to
  441px, kept clear of the pale teal circle behind the photo. The drawings come
  from one shared component, `ui/hero-flourish.tsx`.
- **The portrait's own render** (decided by the user 2026-11-15): this site's
  frame shows the portrait larger than dev's (up to about 315 by 417px, at
  1,000px wide and up, in all three engines), so it keeps its own copy of the
  original, `design/images/originals/self-portrait.jpg` (1,374 by 2,048px,
  copied from TechGeek.dev and ignored by git), and `npm run images`
  (`design/images/render.mts`) writes `pages/about/self-portrait.webp` at
  three times that width, 945 by 1,251px (the height keeps the 642 by 850
  shape the frame has always shown, as closely as whole pixels allow, so the
  page's layout barely moves), cut around its center and encoded at 0.93
  quality, the lowest that looked the same as the original at 3x zoom (decided
  by the user 2026-11-15: dev's 0.85, and anything up to 0.92, visibly
  smoothed the photo's grain). A fresh checkout copies the original from dev
  first. Since 2026-12-10 it also writes two smaller copies, 531 by 703px for
  dense phones (three times the 177px the portrait shows at 768px and below)
  and 315 by 417px for less dense screens, at the same quality.
- **Topic tiles**: "Fix-it Kit": soft ivory tiles with a dashed, stitched
  border inset from the edge and a hint line under each topic, carrying
  "Friendly Conversation"'s small speech-bubble icon. At 640px and below the
  twelve tiles become one column of short rows, the icon beside the name and
  hint, since two across left no room for "Understanding" (2026-10-16, to be
  reviewed in the manual responsive pass). The twelve tiles are the twelve
  topics: when AI made a twelfth topic on 2026-12-23, the user moved the
  "Something else" tile out to a line under the grid ("Something else? Ask
  me anyway"), so the grid still fills even rows at every width.
- **Card text and WebKit** (decided by the user 2026-11-16): the titles and
  hints inside Home's topic tiles and the Articles cards keep `pointer-events
  : none`, an exception to the user-level note that a text glyph needs none.
  Measured in the audit: without it, WebKit's feedback probe missed the phone
  "Understanding Tech" tile's pressed look under reduced motion in 4 of 4
  runs, while Chromium and Firefox didn't need it.
- **How it works**: "Calm Signal"'s three white step cards, chosen to match
  the hero.
- **Articles help card** (decided by the user 2026-10-17): above 1,024px the
  Articles page shows a card beside the list that stays in view as it scrolls,
  with the small rings, an invitation to ask, the promise, the Ask a Question
  button, and a safety note. It grows from about 321px to 426px and sits flush
  with the content's right edge, the list stays aligned with the heading, and
  the topic pills spread each full row to both edges, the last row packed left.
  At 1,024px and below, where the pills need three rows or more below about
  860px, every row packs left instead. The page's Still Stuck panel sits
  centered below the list and the card, fitted to its text.
- **Closing panels** (decided by the user 2026-10-17): the Still Stuck panels
  on the Articles and article pages, and About's closing panel, get generous
  room: both Still Stuck panels sit the p06 step below what comes before
  them, and all three pad their text one step more above and below than at
  their sides.
- **Contact sidebar** (decided by the user 2026-10-17): below the form, from
  1,024px down to 641px, the two white notes share a row and the safety card
  sits centered under them at the same width, the Card Grids rule's centered
  odd card exception; three across only fit down to about 880px, where the
  email address started breaking mid-word. At 640px and below they stack.
- **Bar wordmark**: "TechGeek.support" is the family's longest wordmark, so
  this site sets the package's `--bra-wor-siz` to ease it down below about
  440px (about 14px at 320px), keeping the menu button on screen without a
  breakpoint (decided by the user 2026-10-17, over stacking the wordmark on
  two lines). The full bar needs about 940px, which is why the package's bar
  keeps its menu up to 1,024px from `v0.3.0` on.
- **Breakpoints**: the family's 640, 768, and 1,024px, plus 440px, added
  for the hero's flourishes (decided by the user 2026-10-19).
- **Colors**: the family's palette, plus one role this site adds, the teal
  accent family: `--act-mai-col` (#2A9D8F, for drawings, dots, and fills,
  never buttons or links, which stay orange; about 2.9:1 on the ivory, so
  never text), `--act-dar-col` (about #007063, its text and icon shade), and
  `--act-tin-col` (#D3EEE9). The names match TechGeek.cards' berry role.
- **Type**: the family's three faces; leads and article text read a step
  larger than the family's body size (the base plus 2, about 19.3px), since
  many readers here are older or nervous about technology.

## Articles
Decided by the user 2026-10-16; the workflow is still being refined.
- **Research first**: an AI agent finds the problems everyday people actually
  struggle with (social media, forums, search data), records how and where
  each was found, and drafts the article; the user reviews it and adds photos
  or videos where they help.
- **Drafts** live in `research/articles/` as Markdown, each with its research
  notes (why the problem was chosen, where it was found, the official sources
  its steps were checked against, and media suggestions), which are never
  published. The starter set is one article per topic.
- **Published articles are Markdown** (decided by the user 2026-10-16), one
  folder per article, `src/articles/<slug>/`, holding `article.md` and the
  optimized photos it uses, so everything for one article sits together; the
  folder's name is the article's address (`/articles/<slug>`). Photo
  originals live outside the site in `design/articles/<slug>/`, per the
  Images rule. Once a draft is reviewed, its article moves to
  `src/articles/` and its research notes stay in `research/articles/`, so
  the two never drift apart as copies.
- **Markdown formatting** (decided by the user 2026-10-16): article files are
  content, formatted like JSON and the plain-text config files rather than
  code. The front matter starts on line 1, the file ends with exactly one
  newline, the front matter's keys are alphabetical (`published`, `summary`,
  `title`, `topics`, and `updated` when an article is revised), each paragraph
  or list item sits on one unwrapped line so an edit stays small in a diff,
  and the Copy rules apply. No What/Why/How comments, since it's content.
  `topics` lists the identifiers from `ui/topics.ts` (`internet-wi-fi`),
  comma-separated, main topic first (see "Several topics" below), and
  `summary` is 120 to 125 characters, as it's the search description:
  the shared rule's 125 keeps it whole on a phone's link card, and link
  preview checkers flag anything under 120 (decided by the user
  2026-10-17, after a preview checker flagged four articles as short).
- **Several topics** (decided by the user 2026-12-23): an article can belong
  to more than one topic (`topics: iphone, android, understanding-tech`), and
  it's listed under each one on the Articles page and Home's topic tiles. Its
  page shows a pill per topic, and "More on this topic" lists articles
  sharing any of them, the ones sharing most first. Where one topic is
  needed, the first is used: the cards' pill, the back link, the preview
  card, and the `article:section` tag, while every topic also becomes an
  `article:tag`. The build refuses an unknown or repeated topic. iOS isn't a
  topic; iPhone and iPad stand in for it until an article fits iOS better.
  The filter tests word their counts with `couTexFun`
  (`tests/support/articles.ts`), so a topic gaining an article changes no
  test.
- **"Okay", never "OK"** (decided by the user 2026-12-12): an article spells
  the word out as "okay" in its prose ("what needs your okay first"),
  setting it in quotes only where it's quoted as a word. A button or message
  whose own label reads "OK" is named as the screen shows it, in bold like
  any other button.
- **Its own page** (built 2026-10-16): link scrapers never run the site's
  script, so the build (`artPagFun` in `vite.config.ts`) writes a copy of the
  page per article, `articles/<slug>.html`, carrying its title, description,
  link preview tags (`og:type` article, its date and topic), and its own
  `Article` structured data, with a rewrite rule ahead of the catch-all in
  `_redirects`, and adds every article to the sitemap with its last change.
  The dev server serves both the same way. Code that runs in Node reads the
  articles through `scripts/article-files.ts`, since the site's catalog loads
  them through Vite.
- **Broken articles stop the build** (decided by the user 2026-11-16):
  `scripts/article-files.ts`, which the build and the dev server read, throws
  for a missing front matter field, a topic `ui/topics.ts` doesn't list, or a
  photo or video the body names that isn't in the article's folder, naming
  the article, so a broken article can't ship. Since 2026-12-10 the catalog in
  `ui/articles.ts` gets its details from the same reader, through the
  `?summary` plugin in `vite.config.ts`, so it runs no checks of its own.
- **Apostrophes in the raw tags** (2026-12-10): a link preview checker read the
  cryptography article's description as 63 characters, stopping at the
  apostrophe in "Here's", though the tag was complete. The build now writes an
  apostrophe in an article's tags as `&#39;`, and that summary was reworded
  without one.
- **Page title**: the article's title plus " | TechGeek.support" when both fit
  within 60 characters, or the title alone otherwise (`ui/article-title.ts`).
- **Preview image**: `public/social/<slug>.png`, the article's topic and title
  over the wordmark between the signal rings, drawn from
  `design/og-image/card.html`, which also draws the site's `og-image.png`.
  Run `npm run og-images` after adding or retitling an article.
- **Closing line**: every article ends by inviting the reader to ask, in the
  first person ("Ask me at TechGeek.support. It's free, and I'll reply within
  24 hours."), decided by the user 2026-10-16.
- **Supported Markdown**: the site reads articles with its own small parser
  (`utils/markdown.ts`), never a library and never raw HTML: `##` and `###`
  headings, paragraphs, numbered steps (`1.`), bullet lists (`-`), tips
  (`> **Tip:** ...`), a photo or video alone on its line (`![alt
  text](photo.webp "Optional caption")`, a `.mp4` making it a video), and
  inside a line **bold**, *italic*, `` `code` `` (decided by the user
  2026-12-09, for anything typed exactly, such as a command, drawn as a white
  mono chip that keeps a touching comma or bracket on its line), and
  `[links](/articles/...)`. An HTML
  comment (`<!-- Image: what it should show -->`) is skipped, which keeps a
  reminder of a photo still to add without showing anything.
- **Photo sizes, still to do** (decided by the user 2026-10-17): the Images
  rule asks for every image's intrinsic `width` and `height` in its markup,
  and the article page's `<img>` has neither yet, since no article has a
  photo. The first article with a photo adds reading each photo's size at
  build time and rendering both attributes.
- **Video, still to do** (decided by the user 2026-11-16): `public/_headers`'
  Permissions-Policy turns fullscreen off, which would block a video's
  fullscreen button, so the first article with a video changes it to
  `fullscreen=(self)` and updates the security headers check with it.
- **Link styles** (decided by the user 2026-11-16, reached 2026-12-09): an
  article's body links (`.bodLinAnc`) and its "More on this topic" list
  (`.relLinAnc`) first rendered with the Qwen articles, the first with body
  links and the first topic with more than one article, so the shared article
  state moved to the Qwen install article, where the feedback probe reads
  their hover, press, and focus.
- **Mac steps unchecked** (2026-12-09): the user vets each article's steps on
  real machines but has no Mac yet, so the Mac steps (so far the Qwen
  articles') wait until the user has one.

## Rebuild
Done. Built on the `rebuild` branch from TechGeek.dev's configs, released as
v2.0.0 on 2026-10-17, and deployed, with the sitemap submitted to Google and
Bing. The test server runs on port 5196 (the sister sites use 5190 through
5195).
- **The steps it took**: the scaffold, three theme directions offered before
  any styling, the pages, the researched starter articles reviewed by the
  user, the test suites, SEO and link previews, the user's manual responsive
  and accessibility passes (added 2026-10-16), and the close-out: the README,
  three rule audit rounds until clean, and the version bump.
- **How the passes were verified** (decided by the user 2026-10-17): each fix
  got the typecheck, lint, build, and an accessibility scan of its page in all
  three engines, and the full suites ran once after the last fix.

## Test suites
Copied from TechGeek.dev on 2026-10-16 and adapted the same day. Playwright
suites live in `tests/`, one project per suite and engine in
`tests/playwright.config.ts`, which starts its own dev server on port 5196.
- **States** (`tests/support/states.ts`): Home, Articles, one article (the Qwen
  install one, which has steps, bullets, tips, code, body links, and related
  articles, standing in for every article, since they share one page; the
  slow Wi-Fi one until 2026-12-09), About, Contact, and the 404 at 390px
  and 1,440px, plus the phone menu open.
- **Reachable states** (added 2026-11-15, in the audit, from TechGeek.cards):
  the looks a control leads to and a visitor can stay on live in their own
  support files, kept out of the rendering suite: the Articles list narrowed
  by a pressed pill and by a `?topic=` address (`tests/support/articles.ts`),
  and each help tip open, the form after a refused empty send, and its sent
  and failed results (`tests/support/contact.ts`, which answers Netlify's
  POST with a 200 or a 500), the sent one also without an email address,
  whose thank-you reads differently (added 2026-11-16), each at both widths. axe, the scripted checks,
  and the security browser spec load them all. Every topic has an article, so
  the empty topic's invitation is a look no control reaches and is left out.
- **Scripted checks** (added 2026-11-15, in the audit, from TechGeek.dev's
  and TechGeek.cards'): the names check fails a tree with no link or button
  and a new tab link whose name doesn't end in its note; the Tab walk fails
  one that reaches no stop and lists every enabled, drawn, non-inert element
  from its first stop on that Tab never reached (only the open dialog's while
  a modal dialog is open), a start already showing the keyboard's ring
  counting as the first stop, and judging whether a stop is covered at the
  middle of its first line, since a link that wraps (the first came with the
  Qwen articles, 2026-12-09) has a box whose middle falls between its pieces;
  and the reduced motion check records every lasting animation and transition
  from the start of the load.
- **SEO** reads the article list through `scripts/article-files.ts`, so a new
  article is checked (head, raw preview tags, Article data, sitemap entry,
  preview image) without editing the suite. The raw page checks (Home's title
  and description, and the link preview tags of Home and the Article data and
  link preview tags of every article's own `articles/<slug>.html`) read the
  build from the preview on 5206 (changed 2026-11-15, in the audit), since
  scrapers read what ships; `vite preview` serves each article's address from
  its `.html` copy, as `_redirects` does on Netlify.
- **Comment text**: the scripted accessibility suite fails any page whose
  visible text carries a `What:`, `Why:`, or `How:` label, the sign of a JSX
  comment written where it renders as text.
- **Skip link** (from the design package's `v0.7.2`, 2026-11-15): the main
  content is everything between the bar and the footer, so `app.tsx`'s
  `<main>` carries `id='main'` and `tabIndex={ -1 }` for the bar's skip link.
  The feedback probe focuses the skip link before hovering it, since it waits
  above the screen until it's focused, and fails a state with no menu open
  where it doesn't find the skip link waiting there.
- **Feedback probe** (rebuilt 2026-11-15, in the audit, from TechGeek.cards',
  helpers in `tests/support/feedback.ts`): on every shared state and the
  reachable ones above, each reachable link, button, and field is read at
  rest, hovered, pressed, unfocused, and focused through `focus( {
  focusVisible : true } )`, and every property that changes on it or inside
  it, its `::before` and `::after` included, has to ease, or switch at once
  under reduced motion. It reads the properties this site's controls change:
  color, background, border color, box shadow, transform, the separate
  `translate` the step and promise cards lift through, opacity, and on focus
  the outline's color, offset, and width. The toggled states are flipped off,
  on, and off by their attributes, before the controls are probed, since
  probing moves focus and closes an open tip: the menu toggle, the bar's and
  drawer's current links, the open drawer and scrim, the scrolled bar, the
  chosen topic pill, an open tip's button and bubble, and the sending button.
  Home's How It Works step cards and About's promise cards, which lift
  without being controls, are hovered too. The shared states' first Tab has
  to land on the skip link and draw a 2px ring. After probing the skip link
  the probe waits for it to slide back out, since before `v0.7.3` the
  package's skip link lifted on hover even while unfocused, so a pointer
  landing on the brand link mid-slide held it in view and hung WebKit's next
  hover (the audit's question 4, fixed in the package). The probe's first
  run found the Contact fields' focus outline snapping (fixed the same day).
- **Navigation and menu** (audit 2026-11-15, from TechGeek.cards): the
  navigation spec checks exact restores through back, forward, and a reload
  (which reads `history.scrollRestoration` as `manual`), a fresh load at the
  top, a hash winning over a saved position (refusing any scroll call after
  the hash change, which caught a Firefox gap in the cards version), malformed
  saved positions, an instant jump with smooth scrolling on, and the skip link
  on every page; the menu spec checks plain, Ctrl or Cmd, and middle clicks
  each close the menu; the names check fails a new tab link without its note.
- **Security** (audit 2026-11-15, from TechGeek.cards): `tests/security/`
  checks `public/_headers`' policy and hardening headers, the built catch-all
  rewrite, the build for secrets, and `npm audit` in Chromium only, and loads
  every state, the reachable ones above included, from a `vite preview` build
  on port 5206 with the headers applied, failing on any CSP violation or a new
  tab link without `noopener` and `noreferrer`. The policy allows no `data:`
  image, which the headers check fails: the Contact select's arrow is its own
  `pages/contact/select-arrow.svg` (since 2026-11-15, per the user-level rule
  "## Dropdown Arrows: An SVG File"), and `vite.config.ts` turns off asset
  inlining, so every asset ships as a file. WebKit's own report about the
  select's inline style is ignored, as on TechGeek.cards. Chromium runs as
  full headless Chrome (`channel : 'chromium'`).
- **Speed** (2026-11-15, following TechGeek.cards' fixes): the feedback
  probe waits for each look's animations to finish (`aniFinFun`) rather than a
  fixed pause, its tests run in parallel across 6 workers, and the dev
  server's watcher ignores `tests/output`, so the full run takes about 8
  minutes in all three engines rather than over an hour.
- **Card grids** (added 2026-11-15, in the audit, from TechGeek.dev's):
  `tests/responsive/grids.spec.ts` groups each card grid's cards into rows at
  every responsive width and fails uneven rows: Home's topic tiles, newest
  articles, and steps, and About's promises. The Contact sidebar follows the
  centered odd card exception, its one leftover card at the others' width
  and centered within 2px.
- **Help tips** (added 2026-11-15, in the audit): `tests/interaction/
  help-tip.spec.ts` pins each tip open and checks it closes when Tab moves
  focus on, on Escape, and on a press elsewhere, read from the button's
  `aria-expanded`. The Tab walk alone can't show it for the question tip,
  whose bubble leaves the middle of the box below it clear (measured: with
  the focus close turned off, only the email tip's walk failed).
- **Topic filter** (added 2026-11-15, in the audit): pressing a topic
  button fades the Articles list, its count, and the empty topic message up
  on the decelerating curve, keyed on the articles shown, and only after a
  first choice, so it never plays over the page's entrance;
  `tests/interaction/filter.spec.ts` reads the count's and the list's
  computed animation names and their keyframes before and after two presses,
  with and without reduced motion, and checks both remount on each press while
  the count's live region stays. A press writes the topic into the address
  with `history.replaceState`, outside the router (decided by the user
  2026-11-16), since a router navigation sent the page to its top through the
  design package's scroll hook; the page holds the choice itself until a real
  router navigation, and the spec checks a press keeps the scroll position at
  phone width, a reload keeps the topic, the footer's "Articles" link
  clears it, and Back from an article or from that link brings back the
  topic, its count, and the scroll position.
- **Rendering** baselines live in `tests/rendering/baselines`, captured on
  this Linux machine; refresh them with `npm run test:rendering --
  --update-snapshots` when a page is meant to look different.

## Page speed
Started by the user 2026-12-10, from PageSpeed's phone report on Home, which
already scored 100 in its four main categories and 2 of 4 in Agentic Browsing.
Following pomme-deterre-eats' fixes:
- **The script is split by page**: every page but Home loads its code as a file
  of its own (`PAG_LOD_OBJ` in `app.tsx`), and each article's text is a file
  of its own (`artTexFun` in `ui/articles.ts`), while every article's details
  come with the app. `main.tsx` waits for the first page's code before
  rendering. Home's script went from 121 KB to 92 KB compressed and its
  stylesheet from 11 KB to 7 KB. Each article's raw page loads its own files
  early (`modTagFun`).
- **No top-level await in `main.tsx`**: the wait is a promise chain, since an
  await there made the build move what the pages share into files of their
  own, giving Home three stylesheets and six scripts in place of one of each
  (measured 2026-12-10).
- **A missing file reloads the site once** (`utils/reload.ts`), checked by
  `tests/interaction/page-load.spec.ts`.
- **Tests open a split page through `opePagFun`** (`tests/support/states.ts`),
  since a page can render after the load event: a test that scrolled right
  after `goto` failed in WebKit in 6 of 15 runs.
- **Also**: the fonts are preloaded, `_headers` lets browsers keep `/assets/`
  for a year, the build and the dev server write `llms.txt` from the pages and
  articles, every `/.well-known/` address answers 404, and scripts ship with
  source maps, since the repository is public.
- **About's portrait** (2026-12-10, from its phone report, the only page with
  findings after the first round): the test phone downloaded the 129 KB copy
  and now gets a 21 KB one. `pages/about/portrait-sources.ts` holds the copies'
  widths and the `sizes`, read by the page's image and by the preload, since
  any difference between the two downloads a second copy. The build writes
  About a raw page of its own, `about.html`, which keeps Home's tags and loads
  the portrait and the page's files early; `tests/interaction/portrait.spec.ts`
  checks each kind of screen downloads one copy, the right one.
- **Left as is**: the stylesheet still blocks the first paint, since the
  security policy rules out inlining it. React and the router make up most of
  Home's script, so PageSpeed may still list some of it as unused.

## Hosting and DNS
Set up with the user 2026-10-17, following TechGeek.dev's steps (see its
CLAUDE.md, "Putting a new TechGeek domain behind Cloudflare"). techgeek.support
is registered at name.com (its December 24, 2026 expiration taken care of by
the user on 2026-10-17) and uses Cloudflare's nameservers (corey and khloe), on
the Free plan, in front of Netlify. The switch reached the `.support` registry
within minutes, but resolvers held Netlify's nameservers for up to an hour
(their TTL is 3,600 seconds), so Cloudflare took longer to activate than for
the sister sites.
- **Records**: `@` and `www` are proxied CNAMEs to the site's `.netlify.app`
  address (Cloudflare flattens the one on the bare domain), replacing the
  fixed A addresses Netlify's zone had. Titan's two MX records (priorities 10
  and 20; the second was missing before and added during the move), SPF, the
  `titan1._domainkey` DKIM key, the Google Search Console verification, and a
  new DMARC record (`p=none`, reports to contact@techgeek.support) are DNS
  only.
- **Settings**: SSL/TLS Full (strict), Automatic HTTPS Rewrites on, Always Use
  HTTPS and HSTS off, and a minimum of TLS 1.2.
- **DNSSEC** (turned on the same day, as for techgeek.cards): Cloudflare signs
  the zone, and its DS record (key tag 2371, algorithm 13, digest type 2) is
  entered at name.com, with Max Sig Life left blank. Google's and
  Cloudflare's resolvers both returned verified answers. Before ever moving
  the domain off Cloudflare, turn DNSSEC off there and remove the DS record at
  name.com, then wait a day before changing nameservers.
- **Redirects and HSTS come from Netlify, not Cloudflare**: Netlify sends
  `http` to `https` and `www` to the bare domain, and `public/_headers` sends
  HSTS and every other security header. Cloudflare passes all of it through.
- **Checked through Cloudflare** on the day: every page, an article's own page
  and its raw preview tags, the redirects, every security header, the crawler
  files, icons, and preview images, the sitemap's articles, the mail and
  verification records, and that TLS 1.0 and 1.1 are refused.
- **Netlify's DNS zone** was deleted the same day, right after DNSSEC went
  on, with no trouble. Netlify still
  issues the site's own certificate, which Full (strict) requires: the
  current one (a wildcard, which only Netlify's own zone could issue) runs to
  December 29, 2026, so check the project's Domain management, HTTPS section
  after its renewal (about late November 2026), and if renewal fails, set `@`
  and `www` to DNS only for a few minutes, renew, and proxy them again.
