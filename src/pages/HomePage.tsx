// src/pages/HomePage.tsx
import HeroSection from '../components/HeroSection'
import ServiceBar from '../components/ServiceBar'
import CategorySection from '../components/CategorySection'
import FlashSaleSection from '../components/FlashSaleSection'

export default function HomePage() {
  return (
    <div className="home-page">
      <HeroSection />
      <ServiceBar />
      <CategorySection />
      <FlashSaleSection />
    </div>
  )
}
