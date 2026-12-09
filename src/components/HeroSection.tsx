// src/components/HeroSection.tsx
import BannerCarousel from './BannerCarousel'
import PromoCard from './PromoCard'
import { banners, promos } from '../data/mock'

export default function HeroSection() {
  return (
    <section className="home-hero">
      <div className="home-hero__banner">
        <BannerCarousel banners={banners} />
      </div>
      <div className="home-hero__side">
        {promos.map((promo) => (
          <PromoCard key={promo.id} promo={promo} />
        ))}
      </div>
    </section>
  )
}
