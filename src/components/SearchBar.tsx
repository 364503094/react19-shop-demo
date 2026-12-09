// src/components/SearchBar.tsx
import { useState } from 'react'
import { useNavigate } from 'react-router'

interface SearchBarProps {
  initialValue?: string
  placeholder?: string
}

export default function SearchBar({
  initialValue = '',
  placeholder = '搜索商品',
}: SearchBarProps) {
  const navigate = useNavigate()
  const [keyword, setKeyword] = useState(initialValue)

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const q = keyword.trim()
    if (q) {
      navigate(`/search?q=${encodeURIComponent(q)}`)
    }
  }

  return (
    <form className="search-bar" onSubmit={onSubmit} role="search">
      <input
        className="search-bar__input"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder={placeholder}
        aria-label="搜索商品"
      />
      <button type="submit" className="search-bar__btn">
        搜索
      </button>
    </form>
  )
}
