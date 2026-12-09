// src/pages/SearchPage.tsx
// 搜索结果页 / 分类结果页共用：
// - /search?q=xxx&sort=...&page=...&shippedFrom=...&shopType=...
// - /category/:categoryId 时由 CategoryPage 传入 fixedCategoryId
import { useMemo } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { products } from '../data/mock'
import SortBar from '../components/SortBar'
import ProductGrid from '../components/ProductGrid'
import Pagination from '../components/Pagination'
import CategorySidebar from '../components/CategorySidebar'
import SearchFilterSidebar from '../components/SearchFilterSidebar'

const PAGE_SIZE = 10

interface SearchPageProps {
  fixedCategoryId?: string
}

export default function SearchPage({ fixedCategoryId }: SearchPageProps = {}) {
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()

  const q = params.get('q') ?? ''
  const category = fixedCategoryId ?? params.get('category') ?? ''
  const sort = params.get('sort') ?? 'popular'
  const page = Math.max(1, Number(params.get('page') ?? 1))
  const shippedFrom = params.getAll('shippedFrom')
  const shopType = params.getAll('shopType')

  // 统一更新 URL query；数组参数（多选）先删后追加
  const updateParams = (patch: Record<string, string | number | string[]>) => {
    const next = new URLSearchParams(params)
    Object.entries(patch).forEach(([key, value]) => {
      next.delete(key)
      if (Array.isArray(value)) {
        value.forEach((v) => next.append(key, v))
      } else if (value !== '' && value !== undefined) {
        next.set(key, String(value))
      }
    })
    setParams(next)
  }

  // 筛选 / 排序 / 切分类时回到第 1 页
  const resetPage = (patch: Record<string, string | number | string[]>) => {
    updateParams({ ...patch, page: 1 })
  }

  const toggleArray = (key: string, value: string, current: string[]) => {
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value]
    resetPage({ [key]: next })
  }

  const handleSelectCategory = (categoryId: string) => {
    if (fixedCategoryId) {
      navigate(`/category/${categoryId}`)
    } else {
      resetPage({ category: categoryId })
    }
  }

  const filtered = useMemo(() => {
    let list = [...products]

    if (q) {
      const keyword = q.trim().toLowerCase()
      list = list.filter((p) => p.title.toLowerCase().includes(keyword))
    }
    if (category) {
      list = list.filter((p) => p.category === category)
    }
    if (shippedFrom.length > 0) {
      list = list.filter((p) => shippedFrom.includes(p.shippedFrom))
    }
    if (shopType.length > 0) {
      list = list.filter((p) => shopType.includes(p.shopType))
    }

    switch (sort) {
      case 'latest':
        list.sort((a, b) => b.id.localeCompare(a.id))
        break
      case 'topSales':
        list.sort((a, b) => b.sold - a.sold)
        break
      case 'priceAsc':
        list.sort((a, b) => a.price - b.price)
        break
      case 'priceDesc':
        list.sort((a, b) => b.price - a.price)
        break
      default:
        list.sort((a, b) => b.sold - a.sold)
    }
    return list
  }, [q, category, sort, shippedFrom, shopType])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const pageProducts = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  return (
    <div className="search-page">
      <div className="search-page__layout">
        <div className="search-page__sidebar">
          <CategorySidebar activeId={category} onSelect={handleSelectCategory} />
          <SearchFilterSidebar
            shippedFrom={shippedFrom}
            shopType={shopType}
            onToggleShipped={(v) => toggleArray('shippedFrom', v, shippedFrom)}
            onToggleShopType={(v) => toggleArray('shopType', v, shopType)}
          />
        </div>

        <div className="search-page__main">
          <SortBar sort={sort} onSortChange={(s) => resetPage({ sort: s })} />

          <p className="search-page__result-count">
            {q ? `“${q}” 的搜索结果` : category ? '分类商品' : '全部商品'} · 共 {filtered.length} 件
          </p>

          <ProductGrid products={pageProducts} />

          <Pagination
            page={safePage}
            totalPages={totalPages}
            onPageChange={(p) => updateParams({ page: p })}
          />
        </div>
      </div>
    </div>
  )
}
