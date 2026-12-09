// src/components/PromoCard.tsx
import { Link } from 'react-router'
import type { Promo } from '../data/mock'

interface PromoCardProps {
  promo: Promo
}

export default function PromoCard({ promo }: PromoCardProps) {
  return (
    <Link
      to={promo.to}
      className="promo-card"
      style={{ background: promo.gradient }}
    >
      <span className="promo-card__emoji">{promo.emoji}</span>
      <span className="promo-card__title">{promo.title}</span>
      <span className="promo-card__subtitle">{promo.subtitle}</span>
    </Link>
  )
}
