import { services, servicesIntro } from '../data/services.js'
import ServiceArt from './ServiceArt.jsx'
import '../styles/services.css'

// The services section (look B): a heading and a bento of tiles, one per service in
// src/data/services.js, each with a small picture of what it delivers.
// Adding a service means adding an entry to that file; this component does not change.
export default function Services() {
  return (
    <section data-reveal id="services" className="services" aria-labelledby="services-title">
      <div className="container">
        <h2 id="services-title" className="services__title">
          {servicesIntro.heading}
        </h2>

        <ul className="services__grid">
          {services.map((service) => (
            <li key={service.id} className="service">
              <ServiceArt name={service.art} />
              <h3 className="service__title">{service.title}</h3>
              {service.benefit && <p className="service__benefit">{service.benefit}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
