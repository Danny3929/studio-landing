import { hero, brandBook } from '../data/hero.js'
import '../styles/hero.css'

// Hero (look B, "Brand book"): headline, supporting line and two calls to action on the left,
// a page from a client's brand book on the right. All words come from src/data/hero.js;
// all colours come from the design tokens.
export default function Hero() {
  const [first, second] = hero.headline

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__text">
          <p className="hero__where">{hero.eyebrow}</p>
          <h1 id="hero-title" className="hero__title">
            {first} <span className="hero__title-second">{second}</span>
          </h1>
          <p className="hero__lead">{hero.supporting}</p>
          <div className="hero__actions">
            <a className="hero__cta hero__cta--main" href={hero.primaryCta.href}>
              {hero.primaryCta.label}
            </a>
            <a className="hero__cta hero__cta--second" href={hero.secondaryCta.href}>
              {hero.secondaryCta.label}
            </a>
          </div>
        </div>

        {/* A real figure: the caption names it for screen readers, and the swatch codes and the
            type rule are readable text, as they would be on the printed page. */}
        <figure className="book">
          <figcaption className="book__caption">
            <span>{brandBook.caption}</span>
            <span>{brandBook.page}</span>
          </figcaption>
          <div className="book__mark">{brandBook.mark}</div>
          <ul className="book__swatches">
            {brandBook.swatches.map((swatch) => (
              <li
                key={swatch.name}
                className={`book__swatch book__swatch--${swatch.tone}`}
                style={{ background: `var(${swatch.token})` }}
              >
                {swatch.name} {swatch.hex}
              </li>
            ))}
          </ul>
          <div className="book__type">
            <span className="book__type-sample" aria-hidden="true">
              {brandBook.typeSample}
            </span>
            <span>{brandBook.typeRule}</span>
          </div>
        </figure>
      </div>
    </section>
  )
}
