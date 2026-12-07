// src/router.tsx
import { createBrowserRouter, Navigate } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import MainLayout from './layouts/MainLayout'
import HomePage from './pages/HomePage'
import SearchPage from './pages/SearchPage'
import ProductDetailPage from './pages/ProductDetailPage'
import CartPage from './pages/CartPage'
import NotFoundPage from './pages/NotFoundPage'

// BASE_URL 形如 '/react19-shop-demo/'，去掉末尾斜杠作为 basename；
// 根路径 '/' 时兜底为 '/'
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <MainLayout />,
      children: [
        { index: true, element: <HomePage /> },
        { path: 'search', element: <SearchPage /> },
        { path: 'product/:productId', element: <ProductDetailPage /> },
        { path: 'cart', element: <CartPage /> },
        // 注意：/404 和 * 不要放在这里
      ],
    },
    // ↓↓↓ 顶层路由：不套 MainLayout，整页渲染 404
    { path: '/404', element: <NotFoundPage /> },
    { path: '*', element: <Navigate to="/404" replace /> },
  ],
  { basename },
)

export default function AppRouter() {
  return <RouterProvider router={router} />
}
