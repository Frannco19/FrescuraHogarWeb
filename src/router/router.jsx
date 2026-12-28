import { createBrowserRouter } from 'react-router'
import { ROLES } from '../config/roles.js'
import MainLayout from '../layouts/MainLayout.jsx'
import CategoriesPage from '../pages/Categories/CategoriesPage.jsx'
import ErrorPage from '../pages/Error/ErrorPage.jsx'
import HomePage from '../pages/Home/HomePage.jsx'
import ImportPage from '../pages/Import/ImportPage.jsx'
import LoginPage from '../pages/Login/LoginPage.jsx'
import NotFoundPage from '../pages/NotFound/NotFoundPage.jsx'
import PriceHistoryPage from '../pages/Products/PriceHistoryPage.jsx'
import ProductDetailPage from '../pages/Products/ProductDetailPage.jsx'
import ProductsPage from '../pages/Products/ProductsPage.jsx'
import LowStockPage from '../pages/Stock/LowStockPage.jsx'
import ProductStockPage from '../pages/Stock/ProductStockPage.jsx'
import SuppliersPage from '../pages/Suppliers/SuppliersPage.jsx'
import UsersPage from '../pages/Users/UsersPage.jsx'
import GuestRoute from './GuestRoute.jsx'
import ProtectedRoute from './ProtectedRoute.jsx'

export const router = createBrowserRouter([
  {
    // Si una página falla, se muestra ErrorPage en lugar de una pantalla en blanco.
    errorElement: <ErrorPage />,
    children: [
      {
        element: <GuestRoute />,
        children: [{ path: '/login', element: <LoginPage /> }],
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            element: <MainLayout />,
            children: [
              { path: '/', element: <HomePage /> },
              { path: '/productos', element: <ProductsPage /> },
              { path: '/productos/:id', element: <ProductDetailPage /> },
              { path: '/productos/:id/historial', element: <PriceHistoryPage /> },
              { path: '/productos/:id/stock', element: <ProductStockPage /> },
              { path: '/stock', element: <LowStockPage /> },
              { path: '/categorias', element: <CategoriesPage /> },
              { path: '/proveedores', element: <SuppliersPage /> },
              {
                element: <ProtectedRoute role={ROLES.admin} />,
                children: [
                  { path: '/importar', element: <ImportPage /> },
                  { path: '/usuarios', element: <UsersPage /> },
                ],
              },
            ],
          },
        ],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
