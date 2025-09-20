import React from 'react'

export default function AdminHome() {
  const stats = [
    { label: 'المنتجات', value: 128, icon: 'bi-box', link: '/admin/products' },
    { label: 'الطلبات', value: 42, icon: 'bi-receipt', link: '/admin/orders' },
    { label: 'المستخدمون', value: 320, icon: 'bi-people', link: '/admin/customers' },
    { label: 'الأقسام', value: 12, icon: 'bi-grid', link: '/admin/categories' },
  ]

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h3 mb-0" style={{ color: 'var(--color-dark-brown)' }}>نظرة عامة</h1>
        <button className="btn btn-sm btn-outline-secondary">
          <i className="bi bi-arrow-clockwise me-1"></i>
          تحديث
        </button>
      </div>
      
      <div className="row g-4">
        {stats.map((stat) => (
          <div className="col-12 col-md-6 col-xl-3" key={stat.label}>
            <div className="card shadow-sm border-0 h-100" style={{ background: 'var(--color-beige)' }}>
              <div className="card-body">
                <div className="d-flex align-items-center justify-content-between">
                  <div>
                    <h3 className="fw-bold mb-1" style={{ color: 'var(--color-dark-brown)', fontSize: '2rem' }}>{stat.value}</h3>
                    <p className="text-muted mb-0" style={{ color: 'var(--color-taupe)' }}>{stat.label}</p>
                  </div>
                  <div className="bg-gold-accent rounded-circle p-3" style={{ background: 'var(--color-gold-accent)', width: '60px', height: '60px' }}>
                    <i className={`bi ${stat.icon} fs-4 text-white`}></i>
                  </div>
                </div>
                <a href={stat.link} className="btn btn-sm btn-outline-dark-brown mt-3 w-100">
                  <i className="bi bi-arrow-left me-1"></i>
                  عرض التفاصيل
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row mt-5">
        <div className="col-12 col-lg-6">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-dark-brown text-white">
              <h5 className="mb-0">
                <i className="bi bi-clock-history me-2"></i>
                آخر النشاطات
              </h5>
            </div>
            <div className="card-body">
              <div className="list-group list-group-flush">
                <div className="list-group-item d-flex justify-content-between align-items-center">
                  <div>
                    <i className="bi bi-cart-plus text-success me-2"></i>
                    طلب جديد #1234
                  </div>
                  <small className="text-muted">منذ 5 دقائق</small>
                </div>
                <div className="list-group-item d-flex justify-content-between align-items-center">
                  <div>
                    <i className="bi bi-person-plus text-primary me-2"></i>
                    مستخدم جديد
                  </div>
                  <small className="text-muted">منذ 15 دقيقة</small>
                </div>
                <div className="list-group-item d-flex justify-content-between align-items-center">
                  <div>
                    <i className="bi bi-box text-warning me-2"></i>
                    منتج جديد مضاف
                  </div>
                  <small className="text-muted">منذ 30 دقيقة</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-6 mt-4 mt-lg-0">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-dark-brown text-white">
              <h5 className="mb-0">
                <i className="bi bi-lightning me-2"></i>
                إجراءات سريعة
              </h5>
            </div>
            <div className="card-body">
              <div className="row g-2">
                <div className="col-6">
                  <a href="/admin/products/new" className="btn btn-outline-primary w-100 mb-2">
                    <i className="bi bi-plus-circle me-1"></i>
                    منتج جديد
                  </a>
                </div>
                <div className="col-6">
                  <a href="/admin/orders" className="btn btn-outline-success w-100 mb-2">
                    <i className="bi bi-receipt me-1"></i>
                    إدارة الطلبات
                  </a>
                </div>
                <div className="col-6">
                  <a href="/admin/categories" className="btn btn-outline-warning w-100 mb-2">
                    <i className="bi bi-grid me-1"></i>
                    الأقسام
                  </a>
                </div>
                <div className="col-6">
                  <a href="/admin/customers" className="btn btn-outline-info w-100 mb-2">
                    <i className="bi bi-people me-1"></i>
                    العملاء
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .bg-dark-brown { background-color: var(--color-dark-brown) !important; }
        .bg-gold-accent { background-color: var(--color-gold-accent) !important; }
        .btn-outline-dark-brown {
          color: var(--color-dark-brown);
          border-color: var(--color-dark-brown);
        }
        .btn-outline-dark-brown:hover {
          background-color: var(--color-dark-brown);
          color: white;
        }
      `}</style>
    </div>
  )
}