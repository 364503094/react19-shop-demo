// src/components/CategoryItem.tsx
import { Link } from 'react-router'
import type { Category } from '../data/mock'

interface CategoryItemProps {
  category: Category
}

export default function CategoryItem({ category }: CategoryItemProps) {
  return (
    <Link to={`/category/${category.id}`} className="category-item">
      <span className="category-item__icon">{category.emoji}</span>
      <span className="category-item__name">{category.name}</span>
    </Link>
  )
}
