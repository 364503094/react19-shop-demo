// src/components/CategorySidebar.tsx
import { categories } from '../data/mock'

interface CategorySidebarProps {
  activeId: string
  onSelect: (categoryId: string) => void
}

export default function CategorySidebar({ activeId, onSelect }: CategorySidebarProps) {
  const active = categories.find((c) => c.id === activeId)
  const children = active?.children ?? []

  return (
    <aside className="category-sidebar">
      <h2 className="category-sidebar__title">☰ All Categories</h2>
      <ul className="category-sidebar__list">
        {categories.slice(0, 10).map((category) => (
          <li key={category.id}>
            <button
              type="button"
              className={`category-sidebar__item${activeId === category.id ? ' is-active' : ''}`}
              onClick={() => onSelect(category.id)}
            >
              <span className="category-sidebar__emoji">{category.emoji}</span>
              {category.name}
            </button>
          </li>
        ))}
      </ul>

      {children.length > 0 && (
        <div className="category-sidebar__sub">
          <p className="category-sidebar__sub-title">
            <span className="category-sidebar__arrow">›</span> {active?.name}
          </p>
          <ul>
            {children.map((sub) => (
              <li key={sub.id}>
                <button type="button" className="category-sidebar__sub-item">
                  {sub.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  )
}
