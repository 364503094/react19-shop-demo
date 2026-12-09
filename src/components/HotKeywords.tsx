// src/components/HotKeywords.tsx
import { Link } from 'react-router'
import { hotKeywords } from '../data/mock'

export default function HotKeywords() {
  return (
    <div className="hot-keywords">
      {hotKeywords.map((word) => (
        <Link
          key={word}
          className="hot-keywords__item"
          to={`/search?q=${encodeURIComponent(word)}`}
        >
          {word}
        </Link>
      ))}
    </div>
  )
}
