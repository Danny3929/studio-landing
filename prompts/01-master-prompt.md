# 01: Master prompt (Joy's five steps, practice task)

Date: 22 Dec 2026. Task: redo the Hero and one more section (Services) of the Jenga Studios page.
Joy's rule for the task: keep the content, change the design decisions.

## Why a redo
The first version left most decisions to the AI, and it shows the usual AI defaults
(see `docs/screenshots/before/`):
- cream background `#faf3e8` with a terracotta accent `#b5502f` and a Fraunces serif: the most common AI palette;
- the same pair as the example block in Joy's guide (Fraunces + DM Sans);
- a tracked ALL-CAPS label above every heading ("BRAND AND WEB STUDIO · NAIROBI", "WHAT WE DO");
- a meta line joined with a middle dot;
- the second half of the headline in a different colour and italic;
- big rounded corners (12-20 px) on every card, pill buttons everywhere.

## The prompt

**Step 1, role.**
You are a senior UI/UX designer and front-end engineer at a boutique brand studio.
You care about hierarchy, whitespace, typography, accessibility and restraint, and you push back on generic choices.

**Step 2, objective.**
Redesign the Hero and Services sections of a one-page site for Jenga Studios, a fictional brand and web studio
in Nairobi, for owners of small Kenyan businesses (a coffee roaster, a boutique, a restaurant) who want to look
as good as they work. It should make them feel "these people will make my shop look serious", and get them to
press "Start your project".

**Step 3, details.** Fixed by the chosen look (see `02-directions.md` and `03-final-brief.md`).
Constraints that hold for every look:
- Keep all words: headline, supporting line, both buttons, services heading, four services and their benefit lines.
- React + Vite, plain CSS with tokens in `src/styles/tokens.css`. No new libraries.
- Light and dark theme both work. Contrast 4.5:1 for text, 3:1 for buttons and borders.
- Motion only where it explains something; off for `prefers-reduced-motion`.
- Avoid: cream + terracotta, ALL-CAPS labels, middle-dot meta lines, one word in a different colour or italic,
  identical rounded cards with soft shadows, gradients, emojis, arrows appended to buttons.

**Step 4, resources.**
- Images: none are photos. The page uses drawings and type, built in code, so nothing to license.
  The brand book in look B uses Kahawa Roasters, one of the page's own invented clients.
- References (structure only, from `design-refs/awesome-design-md`):
  look A takes its "one bold surface, one action colour" rule from Basecamp's plain-spoken system;
  look B takes Figma's monochrome frame with cut colour blocks, and Apple's one-accent-for-actions rule;
  look C takes Airtable's full-bleed colour bands (sober canvas, one strong band per section).
  These come from the one-line summaries in `design-refs/INDEX.md`; the full reference file of the
  chosen look is read before building.
  No code, text or images are copied from any of them.

**Step 5, questions first.**
Before you write any code, ask me every question you need answered. Do not assume anything about colours, fonts,
content, layout, imagery or behaviour. Ask in groups of no more than 5 questions and wait for my answers.
When you have enough, summarise your understanding as a short design brief and wait for me to say "go".

## Questions asked and answers
See `02-directions.md`. The questions were put to Dan as one quick pick between three complete looks,
since that is how he makes design decisions; his answer is recorded there word for word.
