import React, { useState } from 'react';

const categories = [
  { id: 'living', name: 'غرف معيشة' },
  { id: 'bedroom', name: 'غرف نوم' },
  { id: 'tables', name: 'طاولات وكراسي' },
  { id: 'storage', name: 'تخزين وخزائن' },
];

const products = {
  living: [
    { id: 'sofa', name: 'كنبة' },
    { id: 'tv', name: 'طاولة تلفزيون' },
  ],
  bedroom: [
    { id: 'bed', name: 'سرير' },
    { id: 'closet', name: 'خزانة ملابس' },
  ],
  tables: [
    { id: 'dining', name: 'طاولة طعام' },
    { id: 'chair', name: 'كرسي' },
  ],
  storage: [
    { id: 'cabinet', name: 'خزانة' },
    { id: 'shelf', name: 'رف' },
  ],
};

const colorCatalog = [
  { name: 'بني غامق', code: '#4B2E2E' },
  { name: 'بني متوسط', code: '#7B4F3F' },
  { name: 'بني فاتح', code: '#A67B5B' },
  { name: 'بيج', code: '#D2B48C' },
  { name: 'كريمي', code: '#F5F5DC' },
  { name: 'ذهبي', code: '#C9A66B' },
  { name: 'أسود', code: '#000' },
];

export default function CustomOrderPage() {
  const [category, setCategory] = useState('');
  const [product, setProduct] = useState('');
  const [color, setColor] = useState('');
  const [dimensions, setDimensions] = useState({ width: '', height: '', depth: '' });
  const [customer, setCustomer] = useState({ name: '', phone: '', notes: '' });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    // هنا يمكن إرسال الطلب للإدارة أو API
  }

  return (
    <div className="container py-5" dir="rtl">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-8">
          <div className="card shadow border-0" style={{ background: 'var(--color-cream)' }}>
            <div className="card-body p-4">
              <h1 className="h4 mb-4 text-center" style={{ color: 'var(--color-brown)' }}>طلب تصميم خاص حسب الطلب</h1>
              {submitted ? (
                <div className="alert alert-success text-center">تم إرسال طلبك بنجاح! سنقوم بالتواصل معك قريباً.</div>
              ) : (
                <form onSubmit={handleSubmit} className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">القسم</label>
                    <select className="form-select" value={category} onChange={e => { setCategory(e.target.value); setProduct(''); }} required>
                      <option value="">اختر القسم</option>
                      {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">المنتج</label>
                    <select className="form-select" value={product} onChange={e => setProduct(e.target.value)} required disabled={!category}>
                      <option value="">اختر المنتج</option>
                      {category && products[category as keyof typeof products].map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                  </div>
                  <div className="col-12">
                    <label className="form-label">اختر اللون</label>
                    <div className="d-flex flex-wrap gap-2">
                      {colorCatalog.map(c => (
                        <div key={c.code} style={{ cursor: 'pointer', border: color === c.code ? '3px solid var(--color-gold-accent)' : '2px solid #eee', borderRadius: 12, padding: 2, transition: 'border 0.2s' }} onClick={() => setColor(c.code)}>
                          <div style={{ width: 38, height: 38, background: c.code, borderRadius: 10, boxShadow: color === c.code ? '0 0 0 2px var(--color-gold-accent)' : '0 1px 4px #0001', display: 'flex', alignItems: 'center', justifyContent: 'center' }} title={c.name}></div>
                          <div className="small text-center mt-1" style={{ color: 'var(--color-brown)' }}>{c.name}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">العرض (سم)</label>
                    <input type="number" className="form-control" value={dimensions.width} onChange={e => setDimensions({ ...dimensions, width: e.target.value })} required min={10} />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">الارتفاع (سم)</label>
                    <input type="number" className="form-control" value={dimensions.height} onChange={e => setDimensions({ ...dimensions, height: e.target.value })} required min={10} />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">العمق (سم)</label>
                    <input type="number" className="form-control" value={dimensions.depth} onChange={e => setDimensions({ ...dimensions, depth: e.target.value })} required min={10} />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">اسمك</label>
                    <input className="form-control" value={customer.name} onChange={e => setCustomer({ ...customer, name: e.target.value })} required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">رقم الهاتف</label>
                    <input className="form-control" value={customer.phone} onChange={e => setCustomer({ ...customer, phone: e.target.value })} required />
                  </div>
                  <div className="col-12">
                    <label className="form-label">ملاحظات إضافية (اختياري)</label>
                    <textarea className="form-control" rows={2} value={customer.notes} onChange={e => setCustomer({ ...customer, notes: e.target.value })} placeholder="مثلاً: نوع الخشب، تفاصيل إضافية..." />
                  </div>
                  <div className="col-12 d-grid mt-3">
                    <button className="btn btn-primary btn-lg" style={{ backgroundColor: 'var(--color-brown)', borderColor: 'var(--color-brown)' }}>إرسال الطلب</button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
