// src/components/SortBar.tsx
interface SortBarProps {
  sort: string
  onSortChange: (sort: string) => void
}

const TABS = [
  { value: 'popular', label: 'Popular' },
  { value: 'latest', label: 'Latest' },
  { value: 'topSales', label: 'Top Sales' },
]

export default function SortBar({ sort, onSortChange }: SortBarProps) {
  const priceAsc = sort === 'priceAsc'
  const priceDesc = sort === 'priceDesc'

  return (
    <div className="sort-bar">
      <span className="sort-bar__label">Sort by</span>
      <div className="sort-bar__tabs">
        {TABS.map((tab) => (
          <button
            key={tab.value}
            type="button"
            className={`sort-bar__tab${sort === tab.value ? ' is-active' : ''}`}
            onClick={() => onSortChange(tab.value)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="sort-bar__price">
        <button
          type="button"
          className={`sort-bar__tab${priceAsc ? ' is-active' : ''}`}
          onClick={() => onSortChange(priceAsc ? 'popular' : 'priceAsc')}
        >
          Price ↑
        </button>
        <button
          type="button"
          className={`sort-bar__tab${priceDesc ? ' is-active' : ''}`}
          onClick={() => onSortChange(priceDesc ? 'popular' : 'priceDesc')}
        >
          Price ↓
        </button>
      </div>
    </div>
  )
}
