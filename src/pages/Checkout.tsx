import { useCart } from '../context/CartContext'

export default function CheckoutPage() {
  const { items, totalPrice, clear } = useCart()

  function placeOrder(e: React.FormEvent) {
    e.preventDefault()
    alert('تم تأكيد الطلب. سيتم التواصل معك لإتمام الدفع والتوصيل.')
    clear()
    location.href = '/'
  }

  return (
    <div className="container py-5" dir="rtl">
      <h1 className="h4 mb-4">الدفع</h1>
      <form className="row g-4" onSubmit={placeOrder}>
        <div className="col-12 col-lg-8">
          <div className="card border-0 shadow-sm p-3 mb-3">
            <h2 className="h6">معلومات الشحن</h2>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">الاسم الكامل</label>
                <input className="form-control" required />
              </div>
              <div className="col-md-6">
                <label className="form-label">رقم الهاتف</label>
                <input className="form-control" required />
              </div>
              <div className="col-12">
                <label className="form-label">العنوان - رام الله</label>
                <input className="form-control" placeholder="الحي، الشارع، المبنى" required />
              </div>
            </div>
          </div>

          <div className="card border-0 shadow-sm p-3">
            <h2 className="h6">الدفع</h2>
            <div className="form-check">
              <input className="form-check-input" type="radio" name="pay" id="cod" defaultChecked />
              <label className="form-check-label" htmlFor="cod">الدفع عند الاستلام</label>
            </div>
            <div className="form-check mt-2">
              <input className="form-check-input" type="radio" name="pay" id="card" />
              <label className="form-check-label" htmlFor="card">بطاقة ائتمانية (قريباً)</label>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-4">
          <div className="card shadow-sm border-0 p-3">
            <h2 className="h6">ملخص الطلب</h2>
            <ul className="list-unstyled small">
              {items.map((i) => (
                <li key={i.id} className="d-flex justify-content-between py-1">
                  <span>{i.name} × {i.quantity}</span>
                  <span>{i.price * i.quantity} ₪</span>
                </li>
              ))}
            </ul>
            <div className="d-flex justify-content-between py-2 border-top mt-2">
              <span>الإجمالي</span>
              <span className="fw-bold">{totalPrice} ₪</span>
            </div>
            <button className="btn btn-primary w-100 mt-3" type="submit">تأكيد الطلب</button>
          </div>
        </div>
      </form>
    </div>
  )
}
