import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import Login from '../pages/Login'
import Register from '../pages/Register'
import SiteLayout from '../layouts/SiteLayout'
import AdminLayout from '../layouts/AdminLayout'
import AdminHome from '../pages/admin/AdminHome'
import Categories from '../pages/admin/Categories'
import CartPage from '../pages/Cart'
import CheckoutPage from '../pages/Checkout'
import OrdersPage from '../pages/admin/Orders'
import CustomOrderPage from '../pages/CustomOrder'
import Test3DConverter from '../pages/Test3DConverter'
import ProtectedRoute from '../components/ProtectedRoute';

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<SiteLayout><Home /></SiteLayout>} />
        <Route path="/login" element={<SiteLayout><Login /></SiteLayout>} />
        <Route path="/register" element={<SiteLayout><Register /></SiteLayout>} />
        <Route path="/admin" element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }>
          <Route index element={<AdminHome />} />
          <Route path="categories" element={<Categories />} />
          <Route path="orders" element={<OrdersPage />} />
        </Route>

        <Route path="/cart" element={<SiteLayout><CartPage /></SiteLayout>} />
        <Route path="/checkout" element={<SiteLayout><CheckoutPage /></SiteLayout>} />
        <Route path="/custom-order" element={<SiteLayout><CustomOrderPage /></SiteLayout>} />
        <Route path="/test-3d" element={<SiteLayout><Test3DConverter /></SiteLayout>} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminHome />} />
          <Route path="categories" element={<Categories />} />
          <Route path="orders" element={<OrdersPage />} />
        </Route>

        {/* 404 Page */}
        <Route path="*" element={
          <SiteLayout>
            <div className="container text-center py-5">
              <div className="row justify-content-center">
                <div className="col-md-6">
                  <div className="card shadow-lg border-0">
                    <div className="card-body py-5">
                      <h1 className="display-1 text-primary">404</h1>
                      <h2 className="h3 text-darkBrown mb-4">الصفحة غير موجودة</h2>
                      <p className="text-muted mb-4">
                        عذراً، الصفحة التي تبحث عنها غير موجودة.
                      </p>
                      <a href="/" className="btn btn-primary">
                        العودة إلى الرئيسية
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SiteLayout>
        } />
      </Routes>
    </BrowserRouter>
  )
}