import { useCart } from '../context/CartContext'

export default function CartPage() {
  const { items, totalPrice, updateQty, removeItem } = useCart()

  return (
    <div className="container py-5" dir="rtl">
      <h1 className="h4 mb-4">السلة</h1>
      <div className="row g-4">
        <div className="col-12 col-lg-8">
          <div className="card shadow-sm border-0">
            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>المنتج</th>
                    <th>السعر</th>
                    <th>الكمية</th>
                    <th>المجموع</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {items.length === 0 ? (
                    <tr><td colSpan={5} className="text-center py-5 text-muted">السلة فارغة</td></tr>
                  ) : items.map((i) => (
                    <tr key={i.id}>
                      <td className="d-flex align-items-center gap-2">
                        {i.image ? <img src={i.image} alt={i.name} style={{ width: 56, height: 56, objectFit: 'cover', borderRadius: 8 }} /> : null}
                        <span className="fw-semibold">{i.name}</span>
                      </td>
                      <td>{i.price} ₪</td>
                      <td>
                        <div className="input-group" style={{ width: 140 }}>
                          <button className="btn btn-outline-secondary" onClick={() => updateQty(i.id, i.quantity - 1)}>-</button>
                          <input className="form-control text-center" value={i.quantity} onChange={(e) => updateQty(i.id, Number(e.target.value) || 0)} />
                          <button className="btn btn-outline-secondary" onClick={() => updateQty(i.id, i.quantity + 1)}>+</button>
                        </div>
                      </td>
                      <td>{i.quantity * i.price} ₪</td>
                      <td>
                        <button className="btn btn-sm btn-outline-danger" onClick={() => removeItem(i.id)}>
                          حذف
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className="col-12 col-lg-4">
          <div className="card shadow-sm border-0 p-3">
            <h2 className="h6">ملخص الطلب</h2>
            <div className="d-flex justify-content-between py-2">
              <span>المجموع</span>
              <span className="fw-bold">{totalPrice} ₪</span>
            </div>
            <a href="/checkout" className="btn btn-primary w-100 mt-3">متابعة الدفع</a>
          </div>
        </div>
      </div>
    </div>
  )
}
