// src/components/BannerCarousel.tsx
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import type { Banner } from '../data/mock'

interface BannerCarouselProps {
  banners: Banner[]
}

export default function BannerCarousel({ banners }: BannerCarouselProps) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % banners.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [banners.length])

  const current = banners[index]

  return (
    <div className="banner-carousel">
      <Link
        to={current.to}
        className="banner-carousel__slide"
        style={{ background: current.gradient }}
      >
        <span className="banner-carousel__emoji">{current.emoji}</span>
        <span className="banner-carousel__title">{current.title}</span>
        <span className="banner-carousel__subtitle">{current.subtitle}</span>
      </Link>

      <div className="banner-carousel__dots">
        {banners.map((b, i) => (
          <button
            key={b.id}
            type="button"
            className={`banner-carousel__dot${i === index ? ' is-active' : ''}`}
            onClick={() => setIndex(i)}
            aria-label={`切换到第 ${i + 1} 张`}
          />
        ))}
      </div>
    </div>
  )
}
