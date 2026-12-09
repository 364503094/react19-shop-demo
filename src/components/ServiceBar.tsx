// src/components/ServiceBar.tsx
import { Link } from 'react-router'
import { services } from '../data/mock'

export default function ServiceBar() {
  return (
    <section className="service-bar">
      {services.map((service) => (
        <Link key={service.id} to={service.to} className="service-bar__item">
          <span className="service-bar__icon">{service.emoji}</span>
          <span className="service-bar__name">{service.name}</span>
        </Link>
      ))}
    </section>
  )
}
