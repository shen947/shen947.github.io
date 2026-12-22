# shen947.github.io

Shubham Singh's personal site, served by GitHub Pages from `main` at https://shen947.github.io. Plain HTML, CSS and one small script. No build step.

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

## The idea

"Give me the mess. I'll build the system." The page pitches Shubham, not one project. Every project opens with its messy input (what someone said, or a screenshot) and answers with what he built. The first version of the site is on the branch `site-v1`.

## Files

- `index.html`: hero, four `.panel` projects, `.story` (about, work figures, awards, study), `.end` (contact).
- `style.css`: all styles, tokens at the top. After any CSS or JS change, bump the `?v=` queries in `index.html` and `404.html`.
- `mess.js`: the hero. WebGL points move from messy lines of text to a portrait. `GRID` is a 108 x 108 brightness map of his photo, `LINES` holds the messy phrases. The still `img/portrait.webp` shows when motion is reduced, scripts are off, or there is no graphics chip. `?force` runs the animation anyway and `?sorted` jumps to the finished portrait.
- `fonts/`: Anek Latin (Ek Type, SIL Open Font License), variable width and weight, plus the rupee sign.
- `img/og.png`: 1200 x 630 share image. Bump its `?v=` when it changes.

## Adding or updating a project

1. Copy a `.panel`. `.say` is the real messy input, quoted from the project; `.gloss` explains it in plain English; then the name, two or three plain sentences and links.
2. Keep four panels, or five at most. Smaller work goes in the "Also built" line.
3. Neighbouring panels must differ in colour. On a desktop each panel must fit one screen, because the next one slides over it: check at 1280 x 720.
4. Screenshots show the real running product, as WebP, with no personal data.
5. New awards and certificates go at the top of their list in `.story`.

## Design rules

- Colours: account-book red, ink blue, marigold, plum, white. One solid colour per section. No gradients.
- One typeface. Narrow type is what people say; wide type is what gets built.
- The hero is the only animation. Sentence case everywhere. No em dashes, no hype words.

## Before pushing

- Open the page at 1440 x 900 and 375 wide and look at it.
- If tools allow: Lighthouse (aim to keep 100 in all four categories) and an axe accessibility scan (0 violations).
- Commit messages are plain sentences; end with `Co-Authored-By: Claude <noreply@anthropic.com>` when Claude helped.
