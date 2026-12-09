// src/components/CategorySection.tsx
import { categories } from '../data/mock'
import CategoryItem from './CategoryItem'

export default function CategorySection() {
  return (
    <section className="category-section">
      <h2 className="category-section__title">CATEGORIES</h2>
      <div className="category-section__grid">
        {categories.map((category) => (
          <CategoryItem key={category.id} category={category} />
        ))}
      </div>
    </section>
  )
}
