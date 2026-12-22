// Words for the Hero section. The headline is two sentences so each can start its own line;
// screen readers still read it as one heading.
// 2026-10-27: Dan chose this shorter wording over his first draft ("Build a brand that commands
// respect. Build a digital presence that converts.") because the first draft took 6 lines.
// 2026-12-22 (look B): the small line above the headline says "in Nairobi" instead of joining the
// two parts with a middle dot, which Joy's guide lists as an AI default. Every other word is unchanged.
export const hero = {
  eyebrow: 'Brand and web studio in Nairobi',
  headline: [
    'Build a brand people trust.',
    'Build a business that lasts.',
  ],
  supporting:
    'Jenga Studios helps Kenyan businesses build a brand people remember and a website that brings them customers.',
  primaryCta: { label: 'Start your project', href: '#contact' },
  secondaryCta: { label: 'See our work', href: '#work' },
}

// The picture beside the headline: one page from the brand book we made for Kahawa Roasters,
// an invented client from the Work section. It shows the work instead of describing it.
// `token` names the colour in styles/tokens.css; `hex` is the label printed on the swatch,
// so a swatch always shows the code of the colour it is painted with.
export const brandBook = {
  caption: 'Kahawa Roasters, brand book',
  page: 'Page 3 of 24',
  mark: 'Kahawa',
  swatches: [
    { name: 'Roast', hex: '#5B3A29', token: '--kahawa-roast', tone: 'dark' },
    { name: 'Highland', hex: '#9CC7E0', token: '--kahawa-highland', tone: 'light' },
    { name: 'Husk', hex: '#E9DFC8', token: '--kahawa-husk', tone: 'light' },
  ],
  typeSample: 'Aa',
  typeRule: 'Headings in Gloock. Body in a plain sans. Logo never smaller than 24 px.',
}
