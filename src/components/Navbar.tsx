import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import logo from '../assets/abd.png'

export default function Navbar() {
  const navigate = useNavigate()
  const { totalQty } = useCart()
  const { user, logout, isAuthenticated } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/login') // التوجيه إلى صفحة login بعد تسجيل الخروج
  }

  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom sticky-top" dir="rtl">
      <div className="container">
        <div className="d-flex align-items-center gap-3">
          <img src={logo} alt="مفروشات عبد" style={{ height: 36, borderRadius: 8, background: 'var(--color-beige)', padding: 2, boxShadow: '0 2px 8px #0001' }} />
          <Link to="/" className="navbar-brand fw-bold" style={{ color: 'var(--color-brown)' }}>مفروشات عبد</Link>
        </div>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar" aria-controls="mainNavbar" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item"><NavLink to="/" className="nav-link">الرئيسية</NavLink></li>
            <li className="nav-item"><a className="nav-link" href="#categories">الأثاث</a></li>
            <li className="nav-item"><a className="nav-link" href="#featured">منتجات مختارة</a></li>
          </ul>
          <form className="d-none d-md-flex me-3" role="search">
            <input className="form-control" type="search" placeholder="ابحث عن قطعة أثاث" aria-label="Search" />
          </form>
          <div className="d-flex align-items-center gap-2">
            <button className="btn btn-outline-secondary position-relative" title="السلة" onClick={() => navigate('/cart')}>
              <i className="bi bi-cart"></i>
              {totalQty > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">{totalQty}</span>
              )}
            </button>
            
            {isAuthenticated && user ? (
              <div className="dropdown">
                <button className="btn btn-outline-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown">
                  <i className="bi bi-person-circle me-2"></i>
                  {user.firstName} {user.lastName}
                </button>
                <ul className="dropdown-menu dropdown-menu-end">
                  <li><span className="dropdown-item-text">مرحباً {user.firstName}!</span></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li><button className="dropdown-item" onClick={() => navigate('/profile')}>
                    <i className="bi bi-person me-2"></i>
                    الملف الشخصي
                  </button></li>
                  <li><button className="dropdown-item" onClick={handleLogout}>
                    <i className="bi bi-box-arrow-left me-2"></i>
                    تسجيل الخروج
                  </button></li>
                </ul>
              </div>
            ) : (
              <>
                <NavLink to="/login" className="btn btn-outline-secondary">
                  <i className="bi bi-box-arrow-in-right me-2"></i>
                  تسجيل الدخول
                </NavLink>
                <NavLink to="/register" className="btn btn-primary" style={{ backgroundColor: 'var(--color-brown)', borderColor: 'var(--color-brown)' }}>
                  <i className="bi bi-person-plus me-2"></i>
                  حساب جديد
                </NavLink>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}