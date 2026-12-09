// src/components/FlashSaleSection.tsx
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { products } from '../data/mock'
import ProductCard from './ProductCard'

function useCountdown(seconds: number) {
  const [left, setLeft] = useState(seconds)
  useEffect(() => {
    const timer = setInterval(() => {
      setLeft((s) => (s > 0 ? s - 1 : seconds))
    }, 1000)
    return () => clearInterval(timer)
  }, [seconds])

  const h = String(Math.floor(left / 3600)).padStart(2, '0')
  const m = String(Math.floor((left % 3600) / 60)).padStart(2, '0')
  const s = String(left % 60).padStart(2, '0')
  return { h, m, s }
}

export default function FlashSaleSection() {
  const flashProducts = products.filter((p) => p.flash).slice(0, 6)
  const { h, m, s } = useCountdown(2 * 3600 + 32 * 60 + 59)

  return (
    <section className="flash-sale">
      <div className="flash-sale__header">
        <h2 className="flash-sale__title">
          <span className="flash-sale__bolt">⚡</span> FLASH DEALS
          <span className="flash-sale__countdown">
            <span className="flash-sale__time">{h}</span>:
            <span className="flash-sale__time">{m}</span>:
            <span className="flash-sale__time">{s}</span>
          </span>
        </h2>
        <Link to="/search?flash=1" className="flash-sale__see-all">
          See All ›
        </Link>
      </div>
      <div className="flash-sale__row">
        {flashProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
