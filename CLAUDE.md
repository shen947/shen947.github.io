# shen947.github.io

Shubham Singh's personal site, served by GitHub Pages from `main` at https://shen947.github.io. Plain HTML and CSS, no build step, no JavaScript.

## Standing rule

Whenever a project of Shubham's is created or changes in a way a visitor would notice (new project, new live demo, new headline feature, a result such as a hackathon placing), update this site and his GitHub profile in the same piece of work:

1. **This site** (`index.html`): see "Adding or updating a project" below.
2. **Profile README** (`shen947/shen947`, file `README.md`): the "Featured projects" table, the "Recognition" line and the stack line.
3. **The project's repo**: About description (one sentence, under 350 characters), website link, and topics. These are repo settings: the GitHub API path is blocked from Claude's cloud sandbox, so set them in the browser (the gear next to "About").
4. **Pins** on github.com/shen947 if the project should be among the top four to six.

Show Shubham a short list of what will change before pushing or saving public changes, unless he already asked for the update in that conversation.

## Never put on the site or profile

- Personal plans of any kind. Ask Shubham before adding anything that is not about a project, a role or a result.
- Employer code, data, internal names or screenshots. Only the résumé-level figures already on the page.
- Projects Shubham has not made public himself.
- Invented numbers, testimonials or logos. Every figure must come from the project's README, tests or Shubham himself.

## Files

- `index.html`: the one page. Sections in order: hero (`#top`), project index (`#work`), one `section.stack` per featured project, `#practice` (at work), `#record` (table), footer letter close.
- `style.css`: all styles. Its first lines are the Hallmark design stamp, critique and waiver comments: keep them at the top. After any CSS change, bump the `?v=` query on the stylesheet link in `index.html` and `404.html` so cached visitors get the new file.
- `img/`: WebP images. Each picture `name.webp` (up to 1600px wide) also has `name-800.webp`; the `<img>` carries `srcset` with both, plus `width`, `height`, `alt` and `loading="lazy"`.
- `fonts/`: self-hosted Hanken Grotesk, Newsreader and IBM Plex Mono (latin; latin-ext only for the ₹ sign).
- `sitemap.xml`: update `lastmod` when the page changes.
- `404.html`, `robots.txt`, `favicon.svg`, `img/og.png` (1200x630 social preview).

## Adding or updating a project

1. **Index row** in `#work`: `<th scope="row">` with the name (linked to its section if it has one), a description of eight words or fewer, and one link (`Try it` if there is a live demo, otherwise `Code`). The table should hold six to eight rows; drop the weakest when it grows past that.
2. **Stack section** (only for the four or so strongest projects): copy an existing `section.stack`. Left pane: `h2` with the name, one `.lead` sentence, a `dl.facts` with one or two real figures (figure in `dd`, label in `dt`), and quiet buttons. Right side: one or two real screenshots in `.shot__frame` with `data-kind="product"` and a one-line factual caption. Neighbouring stack sections alternate: at most one more `stack--well` band.
3. **Screenshots**: capture the real running product (never a mock), 1440 x 900 at 2x, convert to WebP at 1600 and 800 wide. Check for personal data before using one.
4. **Record table**: add hackathon results and role changes under the right `tbody` group, newest first, year in the `.num` cell.

## Design rules (Almanac theme)

- Colours and fonts only through the tokens at the top of `style.css`. Magenta (`--color-accent`) stays under about 5% of any screen: the one filled button (in the hero), link underlines, the current row.
- Square corners, two rule weights, no shadows, no gradients, no emoji icons. Figures in IBM Plex Mono: right-aligned in tables, starting at the text edge in `dl.facts`.
- Labels and captions in sentence case, never uppercase or letter-spaced. No middle-dot strings, no arrows glued to links.
- Copy: plain and specific. No em dashes, no hype words (seamless, robust, effortless, next-generation…).
- Keep total visible words near 450 and about 80 per screen; add pictures or figures rather than paragraphs.

## Before pushing

- Open the page at 1440 x 900 and 375 wide and look at it.
- If tools allow: Lighthouse (aim to keep 100 in all four categories) and an axe accessibility scan (0 violations).
- Commit messages are plain sentences; end with `Co-Authored-By: Claude <noreply@anthropic.com>` when Claude helped.
