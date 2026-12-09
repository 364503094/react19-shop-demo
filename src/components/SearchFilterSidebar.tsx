// src/components/SearchFilterSidebar.tsx
import { shippedFromOptions, shopTypeOptions } from '../data/mock'

interface SearchFilterSidebarProps {
  shippedFrom: string[]
  shopType: string[]
  onToggleShipped: (value: string) => void
  onToggleShopType: (value: string) => void
}

export default function SearchFilterSidebar({
  shippedFrom,
  shopType,
  onToggleShipped,
  onToggleShopType,
}: SearchFilterSidebarProps) {
  return (
    <aside className="filter-sidebar">
      <h2 className="filter-sidebar__title">⚲ SEARCH FILTER</h2>

      <section className="filter-sidebar__group">
        <h3 className="filter-sidebar__group-title">Shipped From</h3>
        {shippedFromOptions.map((option) => (
          <label key={option} className="filter-sidebar__check">
            <input
              type="checkbox"
              checked={shippedFrom.includes(option)}
              onChange={() => onToggleShipped(option)}
            />
            <span>{option}</span>
          </label>
        ))}
      </section>

      <section className="filter-sidebar__group">
        <h3 className="filter-sidebar__group-title">Shop Type</h3>
        {shopTypeOptions.map((option) => (
          <label key={option.value} className="filter-sidebar__check">
            <input
              type="checkbox"
              checked={shopType.includes(option.value)}
              onChange={() => onToggleShopType(option.value)}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </section>
    </aside>
  )
}
