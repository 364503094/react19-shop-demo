import { Link } from 'react-router'

const categories = [
  { id: 'women', name: "Women's Apparel", icon: '👗' },
  { id: 'mobile', name: 'Mobile & Gadgets', icon: '📱' },
]

export default function CategorySection() {
  return (
    <section className="category-section">
      <h2>CATEGORIES组件</h2>
      <div className="category-grid">
        {categories.map((c) => (
          <Link key={c.id} to={`/category/${c.id}`} className="category-item">
            <span>{c.icon}</span>
            <span>{c.name}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}