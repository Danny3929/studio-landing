// The four services Jenga Studios offers. Content lives here, not in the JSX, so the tiles
// can change without touching a component.
//  - `benefit` says what the service does for the client.
//  - `art` names the small picture of what the service delivers, in components/ServiceArt.jsx.
// 2026-12-22 (look B): the "What we do" label above the heading was dropped (an ALL-CAPS label,
// listed in Joy's guide as an AI default); the heading already says it. All other words unchanged.
export const servicesIntro = {
  heading: 'Four building blocks for a business that gets chosen',
}

export const services = [
  {
    id: 'brand-identity',
    title: 'Logo and brand identity',
    benefit: 'People recognise you.',
    art: 'mark',
  },
  {
    id: 'guidelines-packaging',
    title: 'Brand guidelines and packaging',
    benefit: 'You look consistent everywhere.',
    art: 'palette',
  },
  {
    id: 'websites',
    title: 'Websites and landing pages',
    benefit: 'People can find you.',
    art: 'page',
  },
  {
    id: 'online-shops',
    title: 'Online shops',
    benefit: 'You can sell around the clock.',
    art: 'shop',
  },
]
