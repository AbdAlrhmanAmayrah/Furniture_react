export default function Footer() {
  return (
    <footer className="bg-white border-top mt-auto" dir="rtl">
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-12 col-md-4">
            <h5 className="fw-bold text-primary mb-1">مفروشات saleem
              
            </h5>
            <p className="text-muted small mb-1">رام الله</p>
            <p className="text-muted small mb-3">المالك: abdد ( AbdAmayrah)</p>
            <div className="d-flex gap-2">
              <a href="#" className="btn btn-outline-secondary btn-sm"><i className="bi bi-facebook"></i></a>
              <a href="#" className="btn btn-outline-secondary btn-sm"><i className="bi bi-twitter"></i></a>
              <a href="#" className="btn btn-outline-secondary btn-sm"><i className="bi bi-instagram"></i></a>
            </div>
          </div>
          <div className="col-6 col-md-2">
            <h6 className="fw-bold mb-3">الروابط</h6>
            <ul className="list-unstyled text-muted small m-0">
              <li className="mb-2"><a className="text-decoration-none text-muted" href="#categories">الأقسام</a></li>
              <li className="mb-2"><a className="text-decoration-none text-muted" href="#featured">منتجات مختارة</a></li>
              <li className="mb-2"><a className="text-decoration-none text-muted" href="#">حول المتجر</a></li>
            </ul>
          </div>
          <div className="col-6 col-md-3">
            <h6 className="fw-bold mb-3">الدعم</h6>
            <ul className="list-unstyled text-muted small m-0">
              <li className="mb-2"><a className="text-decoration-none text-muted" href="#">الأسئلة الشائعة</a></li>
              <li className="mb-2"><a className="text-decoration-none text-muted" href="#">سياسة الإرجاع</a></li>
              <li className="mb-2"><a className="text-decoration-none text-muted" href="#">اتصل بنا</a></li>
            </ul>
          </div>
          <div className="col-12 col-md-3">
            <h6 className="fw-bold mb-3">النشرة البريدية</h6>
            <form className="d-flex gap-2">
              <input type="email" className="form-control" placeholder="بريدك الإلكتروني" />
              <button className="btn btn-primary">اشترك</button>
            </form>
          </div>
        </div>
      </div>
      <div className="border-top">
        <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center py-3 gap-2">
          <span className="text-muted small">© {new Date().getFullYear()} مفروشات سليم</span>
          <div className="d-flex gap-3 small">
            <a href="#" className="text-muted text-decoration-none">الخصوصية</a>
            <a href="#" className="text-muted text-decoration-none">الشروط</a>
            <a href="#" className="text-muted text-decoration-none">الدعم</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
