// src/pages/CategoryPage.tsx
// 分类页：复用 SearchPage 的列表 / 筛选 / 排序 / 分页逻辑，
// 只是分类来源从 query 的 category 改为路由参数 :categoryId。
import { useParams } from 'react-router'
import SearchPage from './SearchPage'

export default function CategoryPage() {
  const { categoryId } = useParams<{ categoryId: string }>()
  return <SearchPage fixedCategoryId={categoryId} />
}
