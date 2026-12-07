// src/router.tsx
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import MainLayout from './layouts/MainLayout'
import HomePage from './pages/HomePage'
import SearchPage from './pages/SearchPage'
import ProductDetailPage from './pages/ProductDetailPage'
import CartPage from './pages/CartPage'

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
      ],
    },
  ],
  { basename },
)

export default function AppRouter() {
  return <RouterProvider router={router} />
}
