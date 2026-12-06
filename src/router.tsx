import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import MainLayout from './layouts/MainLayout'
import HomePage from './pages/HomePage'
import SearchPage from './pages/SearchPage'
import ProductDetailPage from './pages/ProductDetailPage'
import CartPage from './pages/CartPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,        // 父路由：布局
    children: [
      { index: true, element: <HomePage /> },            // /
      { path: 'search', element: <SearchPage /> },        // /search
      { path: 'product/:productId', element: <ProductDetailPage /> },
      { path: 'cart', element: <CartPage /> },
    ],
  },
])

export default function AppRouter() {
  return <RouterProvider router={router} />
}