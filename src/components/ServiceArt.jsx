// The small picture at the top of each service tile: a glimpse of what that service delivers,
// drawn with Kahawa Roasters' colours so the section reads as one client's work.
// `name` comes from src/data/services.js. Decoration only: the tile's heading says what it is,
// so the picture is hidden from screen readers.
const drawings = {
  // Logo and brand identity: the client's word mark.
  mark: <span className="art__word">Kahawa</span>,
  // Brand guidelines and packaging: the palette, as on a guidelines page.
  palette: (
    <>
      <span className="art__chip art__chip--roast" />
      <span className="art__chip art__chip--highland" />
      <span className="art__chip art__chip--husk" />
    </>
  ),
  // Websites and landing pages: a page with a heading, two lines of text and a button.
  page: (
    <>
      <span className="art__line art__line--head" />
      <span className="art__line" />
      <span className="art__line art__line--short" />
      <span className="art__button" />
    </>
  ),
  // Online shops: three products, each a coffee bag and a price line.
  shop: (
    <>
      {[0, 1, 2].map((n) => (
        <span key={n} className="art__product">
          <span className="art__bag" />
          <span className="art__line art__line--short" />
        </span>
      ))}
    </>
  ),
}

export default function ServiceArt({ name }) {
  const shapes = drawings[name]
  // An unknown name draws nothing instead of crashing the page.
  if (!shapes) return null

  return (
    <div className={`art art--${name}`} aria-hidden="true">
      {shapes}
    </div>
  )
}
