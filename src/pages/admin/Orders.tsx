import React, { useState } from 'react';

// نموذج بيانات الطلب
const initialOrders = [
  { id: 1, customer: 'محمد ذياب ', phone: '0529999999', address: ' طمرة', status: 'قيد التنفيذ', total: 350 },
  { id: 2, customer: 'أحمد يوسف', phone: '0526666666', address: 'شفاعمر', status: 'مكتمل', total: 1200 },
  { id: 3, customer: 'اميل عواد', phone: '0528888888', address: 'رام الله', status: 'ملغي', total: 500 },
];

const statusColors: Record<string, string> = {
  'قيد التنفيذ': 'badge bg-warning text-dark',
  'مكتمل': 'badge bg-success',
  'ملغي': 'badge bg-danger',
};

export default function OrdersPage() {
  const [orders, setOrders] = useState(initialOrders);
  const [newOrder, setNewOrder] = useState({ customer: '', phone: '', address: '', total: '', status: 'قيد التنفيذ' });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editOrder, setEditOrder] = useState<any>(null);

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!newOrder.customer || !newOrder.phone || !newOrder.address || !newOrder.total) return;
    setOrders([
      ...orders,
      { ...newOrder, id: Date.now(), total: Number(newOrder.total) },
    ]);
    setNewOrder({ customer: '', phone: '', address: '', total: '', status: 'قيد التنفيذ' });
  }

  function handleDelete(id: number) {
    if (window.confirm('هل أنت متأكد من حذف الطلب؟')) {
      setOrders(orders.filter((o) => o.id !== id));
    }
  }

  function handleEdit(order: any) {
    setEditingId(order.id);
    setEditOrder({ ...order });
  }

  function handleEditSave(e: React.FormEvent) {
    e.preventDefault();
    setOrders(orders.map((o) => (o.id === editingId ? { ...editOrder, total: Number(editOrder.total) } : o)));
    setEditingId(null);
    setEditOrder(null);
  }

  function handleStatusChange(id: number, status: string) {
    setOrders(orders.map((o) => (o.id === id ? { ...o, status } : o)));
  }

  return (
    <div>
      <h1 className="h4 mb-4">إدارة الطلبات</h1>
      <div className="card shadow-sm border-0 mb-4" style={{ background: 'var(--color-beige)' }}>
        <div className="card-body">
          <form className="row g-2 align-items-end" onSubmit={handleAdd}>
            <div className="col-md-2">
              <label className="form-label">اسم الزبون</label>
              <input className="form-control" value={newOrder.customer} onChange={e => setNewOrder({ ...newOrder, customer: e.target.value })} required />
            </div>
            <div className="col-md-2">
              <label className="form-label">رقم الهاتف</label>
              <input className="form-control" value={newOrder.phone} onChange={e => setNewOrder({ ...newOrder, phone: e.target.value })} required />
            </div>
            <div className="col-md-3">
              <label className="form-label">العنوان</label>
              <input className="form-control" value={newOrder.address} onChange={e => setNewOrder({ ...newOrder, address: e.target.value })} required />
            </div>
            <div className="col-md-2">
              <label className="form-label">المجموع</label>
              <input type="number" min={0} className="form-control" value={newOrder.total} onChange={e => setNewOrder({ ...newOrder, total: e.target.value })} required />
            </div>
            <div className="col-md-2">
              <label className="form-label">الحالة</label>
              <select className="form-select" value={newOrder.status} onChange={e => setNewOrder({ ...newOrder, status: e.target.value })}>
                <option>قيد التنفيذ</option>
                <option>مكتمل</option>
                <option>ملغي</option>
              </select>
            </div>
            <div className="col-md-1 d-grid">
              <button className="btn btn-primary" style={{ backgroundColor: 'var(--color-brown)', borderColor: 'var(--color-brown)' }}>إضافة</button>
            </div>
          </form>
        </div>
      </div>

      <div className="card shadow-sm border-0" style={{ background: 'var(--color-cream)' }}>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>الزبون</th>
                  <th>الهاتف</th>
                  <th>العنوان</th>
                  <th>المجموع</th>
                  <th>الحالة</th>
                  <th>إجراءات</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o, idx) => (
                  editingId === o.id ? (
                    <tr key={o.id} style={{ background: 'var(--color-sand)' }}>
                      <td>{idx + 1}</td>
                      <td><input className="form-control" value={editOrder.customer} onChange={e => setEditOrder({ ...editOrder, customer: e.target.value })} /></td>
                      <td><input className="form-control" value={editOrder.phone} onChange={e => setEditOrder({ ...editOrder, phone: e.target.value })} /></td>
                      <td><input className="form-control" value={editOrder.address} onChange={e => setEditOrder({ ...editOrder, address: e.target.value })} /></td>
                      <td><input type="number" className="form-control" value={editOrder.total} onChange={e => setEditOrder({ ...editOrder, total: e.target.value })} /></td>
                      <td>
                        <select className="form-select" value={editOrder.status} onChange={e => setEditOrder({ ...editOrder, status: e.target.value })}>
                          <option>قيد التنفيذ</option>
                          <option>مكتمل</option>
                          <option>ملغي</option>
                        </select>
                      </td>
                      <td>
                        <button className="btn btn-success btn-sm me-2" onClick={handleEditSave}>حفظ</button>
                        <button className="btn btn-secondary btn-sm" onClick={() => setEditingId(null)}>إلغاء</button>
                      </td>
                    </tr>
                  ) : (
                    <tr key={o.id}>
                      <td>{idx + 1}</td>
                      <td>{o.customer}</td>
                      <td>{o.phone}</td>
                      <td>{o.address}</td>
                      <td>{o.total} ₪</td>
                      <td>
                        <span className={statusColors[o.status] || 'badge bg-secondary'}>{o.status}</span>
                        <select className="form-select form-select-sm mt-1" value={o.status} onChange={e => handleStatusChange(o.id, e.target.value)}>
                          <option>قيد التنفيذ</option>
                          <option>مكتمل</option>
                          <option>ملغي</option>
                        </select>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline-primary me-2" style={{ color: 'var(--color-brown)', borderColor: 'var(--color-brown)' }} onClick={() => handleEdit(o)}>
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(o.id)}>
                          <i className="bi bi-trash"></i>
                        </button>
                      </td>
                    </tr>
                  )
                ))}
                {orders.length === 0 && (
                  <tr>
                    <td colSpan={7} className="text-center py-5 text-muted">لا توجد طلبات</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
