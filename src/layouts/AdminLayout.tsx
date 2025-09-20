import React, { useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import logo from '../assets/abd.png'

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()

  const adminLinks = [
    { to: '/admin', label: 'نظرة عامة', icon: 'bi-speedometer2', end: true },
    { to: '/admin/categories', label: 'الأقسام', icon: 'bi-grid' },
    { to: '/admin/products', label: 'المنتجات', icon: 'bi-box' },
    { to: '/admin/products/new', label: 'إضافة منتج', icon: 'bi-plus-circle' },
    { to: '/admin/orders', label: 'الطلبات', icon: 'bi-receipt' },
  ]

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <nav className="navbar" style={{ background: 'var(--color-dark-brown)' }}>
        <div className="container-fluid d-flex align-items-center gap-3">
          <img src={logo} alt="شعار مفروشات سليم" style={{ height: 40, borderRadius: 8, background: 'var(--color-beige)', padding: 2, boxShadow: '0 2px 8px #0001' }} />
          <span className="navbar-brand ms-auto" style={{ color: 'var(--color-gold-accent)', fontWeight: 'bold', letterSpacing: 1 }}>لوحة التحكم</span>
          <button 
            className="btn btn-outline-light d-lg-none ms-auto" 
            type="button" 
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <i className="bi bi-list"></i>
          </button>
        </div>
      </nav>

      <div className="container-fluid">
        <div className="row">
          {/* Sidebar */}
          <div className={`col-lg-2 border-end p-0 ${sidebarOpen ? 'd-block' : 'd-none d-lg-block'}`} style={{ background: 'var(--color-beige)', minHeight: '100vh', boxShadow: '2px 0 8px #c9a66b22' }}>
            <div style={{ padding: '1.5rem 0 0 0', background: 'var(--color-dark-brown)' }} className="text-center mb-2">
              <img src={logo} alt="شعار مفروشات سليم" style={{ height: 48, borderRadius: 12, background: 'var(--color-beige)', padding: 4, boxShadow: '0 2px 8px #0001' }} />
              <div style={{ color: 'var(--color-gold-accent)', fontWeight: 'bold', fontSize: 20, marginTop: 8 }}>لوحة التحكم</div>
            </div>
            <aside className="list-group list-group-flush" style={{ background: 'linear-gradient(180deg, var(--color-beige) 80%, var(--color-sand) 100%)', minHeight: '80vh', borderRadius: 0 }}>
              {adminLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) => 
                    `list-group-item list-group-item-action sidebar-link${isActive ? ' active-admin-link' : ''}`
                  }
                  onClick={() => setSidebarOpen(false)}
                >
                  <i className={`bi ${link.icon} me-2`}></i>
                  {link.label}
                </NavLink>
              ))}
            </aside>
          </div>

          {/* Overlay for mobile */}
          {sidebarOpen && (
            <div 
              className="offcanvas-backdrop fade show d-lg-none"
              onClick={() => setSidebarOpen(false)}
            />
          )}

          {/* Content */}
          <main className="col-12 col-lg-10 p-4">
            <Outlet />
          </main>
        </div>
      </div>

      <style>{`
        .sidebar-link {
          background: transparent !important;
          color: var(--color-dark-brown) !important;
          border: none !important;
          font-weight: 500;
          font-size: 1.08rem;
          padding: 1rem 1.5rem;
        }
        .sidebar-link:hover {
          background: var(--color-light-brown) !important;
          color: var(--color-off-white) !important;
        }
        .active-admin-link {
          background: var(--color-gold-accent) !important;
          color: var(--color-dark-brown) !important;
          font-weight: bold;
          border-right: 4px solid var(--color-brown);
          box-shadow: 0 2px 8px #c9a66b33;
        }
        .list-group-item-action {
          transition: all 0.3s ease;
        }
        .offcanvas-backdrop {
          position: fixed;
          top: 0;
          right: 0;
          z-index: 1040;
          width: 100vw;
          height: 100vh;
          background-color: #000;
          opacity: 0.5;
        }
        
        @media (max-width: 992px) {
          .col-lg-2 {
            position: fixed;
            top: 0;
            right: 0;
            z-index: 1050;
            width: 280px;
            height: 100vh;
            overflow-y: auto;
          }
        }
      `}</style>
    </div>
  )
}