# DESIGN.md: Jenga Studios, look B "Brand book"

Chosen by Dan on 22 Dec 2026 from three looks (`prompts/02-directions.md`). Applies to the Hero and
Services sections (the practice task in Joy's Design Prompting Guide). The other sections still use the
first look; carrying look B further is a separate decision.

## Brief
- **Audience:** owners of small Kenyan businesses (a coffee roaster, a boutique, a restaurant).
- **Feeling:** "these people will make my shop look serious."
- **Main action:** Start your project.
- **Idea:** show the work instead of describing it. The hero holds one page from the brand book made for
  Kahawa Roasters (an invented client from the Work section).

## Colour (60 / 30 / 10)
| Role | Light | Dark | Token |
|---|---|---|---|
| Page, 60% | `#FFFFFF` paper | `#141518` | `--book-paper` |
| Second surface, 30% | `#EEF0F2` mist | `#1F2125` | `--book-mist` |
| Text | `#24262B` graphite | `#ECEDEF` | `--book-text` |
| Muted text | `#5E636B` | `#A3A8B0` | `--book-muted` |
| Action, 10% (only for buttons) | `#2B3FD6` | `#8B97FF` | `--book-action` |

The only warm colours are the client's own (Roast `#5B3A29`, Highland `#9CC7E0`, Husk `#E9DFC8`),
inside the brand-book page and the service pictures. They stay the same in dark mode, as artwork does.

Contrast, measured: text 15.1:1 (light) and 15.6:1 (dark); muted text at least 5.3:1 on mist (light)
and 6.7:1 (dark); main button text 7.5:1 (light) and 7.3:1 (dark); swatch labels at least 7.6:1.

## Type
- Schibsted Grotesk only, weights 400, 500, 700. Headings 700 with tight tracking (-0.035em hero,
  -0.03em section heading). Hero `clamp(42px, 5vw, 62px)`, line height 1.02; section heading
  `clamp(32px, 3.6vw, 48px)`; tile titles 22px; body 17px, lead 20px.
- Gloock appears only as Kahawa's own heading font, inside their brand book.

## Layout and shape
- Hero: words left (1.15 fr), brand-book page right (0.85 fr) from 900 px; one column below.
- Services: a bento on a 6-column grid (wide 4 + narrow 2, then 3 + 3); two columns from 600 px,
  one on phones. Each tile has a small picture of what that service delivers.
- Corners 6 px (4 px inside the brand book). No shadows, no borders: surfaces change instead.
- Spacing on the 8 px scale already in `tokens.css`.

## Motion
Only a 0.15 s colour change on button hover. Nothing moves; all transitions are off under
`prefers-reduced-motion`.

## Avoided (from Joy's AI-defaults list)
Cream and terracotta, an ALL-CAPS label above headings, middle-dot meta lines, one half of the
headline in a different colour or italic, identical rounded cards with soft shadows, gradients, emojis,
arrows on buttons, pill buttons.

## Words
Unchanged, except the line above the headline reads "in Nairobi" instead of "· Nairobi", and the
"What we do" label above the services heading was dropped.
