import { Navigate, Route, Routes } from 'react-router-dom'

import { ROUTES } from '@/constants/routes'
import AdminLayout from '@/layouts/AdminLayout'
import AuthLayout from '@/layouts/AuthLayout'
import Brands from '@/pages/brands/Brands'
import Categories from '@/pages/categories/Categories'
import Customers from '@/pages/customers/Customers'
import Dashboard from '@/pages/dashboard/Dashboard'
import EditProduct from '@/pages/edit-product/EditProduct'
import NewProduct from '@/pages/new-product/NewProduct'
import NotFound from '@/pages/not-found/NotFound'
import Orders from '@/pages/orders/Orders'
import Products from '@/pages/products/Products'
import Profile from '@/pages/profile/Profile'
import Promotions from '@/pages/promotions/Promotions'
import Settings from '@/pages/settings/Settings'
import Unauthorized from '@/pages/unauthorized/Unauthorized'

import AdminRoute from './AdminRoute'
import PrivateRoute from './PrivateRoute'
import PublicRoute from './PublicRoute'

function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicRoute />}>
        <Route element={<AuthLayout />}>
          <Route path={ROUTES.LOGIN} element={<Navigate to={ROUTES.DASHBOARD} replace />} />
        </Route>
        <Route path={ROUTES.UNAUTHORIZED} element={<Unauthorized />} />
      </Route>

      <Route element={<PrivateRoute />}>
        <Route element={<AdminRoute />}>
          <Route element={<AdminLayout />}>
            <Route path={ROUTES.DASHBOARD} element={<Dashboard />} />
            <Route path={ROUTES.PRODUCTS} element={<Products />} />
            <Route path={ROUTES.NEW_PRODUCT} element={<NewProduct />} />
            <Route path={ROUTES.EDIT_PRODUCT} element={<EditProduct />} />
            <Route path={ROUTES.CATEGORIES} element={<Categories />} />
            <Route path={ROUTES.BRANDS} element={<Brands />} />
            <Route path={ROUTES.ORDERS} element={<Orders />} />
            <Route path={ROUTES.CUSTOMERS} element={<Customers />} />
            <Route path={ROUTES.PROMOTIONS} element={<Promotions />} />
            <Route path={ROUTES.SETTINGS} element={<Settings />} />
            <Route path={ROUTES.PROFILE} element={<Profile />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default AppRoutes
