import React, { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import type { Category, CreateCategoryRequest, UpdateCategoryRequest } from '../../api/categories'
import { getCategories, createCategory, updateCategory, deleteCategory, toggleCategoryStatus } from '../../api/categories'

export default function Categories() {
  const { token } = useAuth()
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [editing, setEditing] = useState<Category | null>(null)
  const [form, setForm] = useState<CreateCategoryRequest>({ 
    name: '', 
    description: '', 
    image: '' 
  })
  const [showModal, setShowModal] = useState(false)

  const modalId = useMemo(() => 'catModal', [])

  async function load() {
    setLoading(true)
    setError(null)
    try {
      const data = await getCategories()
      setCategories(data)
    } catch (e: any) {
      setError(e?.message || 'تعذر تحميل الأقسام')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { 
    load() 
  }, [])

  function openCreate() {
    setEditing(null)
    setForm({ name: '', description: '', image: '' })
    setShowModal(true)
  }

  function openEdit(cat: Category) {
    setEditing(cat)
    setForm({ 
      name: cat.name, 
      description: cat.description || '', 
      image: cat.image || '' 
    })
    setShowModal(true)
  }

  function closeModal() {
    setShowModal(false)
    setEditing(null)
  }

  async function save(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setSuccess(null)

    if (!token) {
      setError('يجب تسجيل الدخول كمدير')
      return
    }

    try {
      setLoading(true)
      if (editing) {
        await updateCategory(token, editing.id, form)
        setSuccess('تم تحديث القسم بنجاح')
      } else {
        await createCategory(token, form)
        setSuccess('تم إضافة القسم بنجاح')
      }
      closeModal()
      await load()
    } catch (e: any) {
      setError(e?.message || 'حدث خطأ أثناء حفظ القسم')
    } finally {
      setLoading(false)
    }
  }

  async function remove(id: string) {
    if (!confirm('هل أنت متأكد من حذف هذا القسم؟')) return
    
    if (!token) {
      setError('يجب تسجيل الدخول كمدير')
      return
    }

    try {
      await deleteCategory(token, id)
      setSuccess('تم حذف القسم بنجاح')
      await load()
    } catch (e: any) {
      setError(e?.message || 'فشل في حذف القسم')
    }
  }

  async function toggle(id: string, currentStatus: boolean) {
    if (!token) {
      setError('يجب تسجيل الدخول كمدير')
      return
    }

    try {
      await toggleCategoryStatus(token, id, !currentStatus)
      setSuccess('تم تغيير حالة القسم بنجاح')
      await load()
    } catch (e: any) {
      setError(e?.message || 'فشل في تغيير حالة القسم')
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-l from-cream to-beige rounded-3xl p-6 shadow-xl border border-sand">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-darkBrown mb-2">إدارة الأقسام</h1>
            <p className="text-taupe">إدارة أقسام المنتجات في المتجر</p>
          </div>
          <button 
            className="mt-4 sm:mt-0 px-6 py-3 bg-darkBrown text-cream rounded-2xl font-semibold hover:bg-primary transition-all duration-300 shadow-lg hover:shadow-xl"
            onClick={openCreate}
          >
            <i className="bi bi-plus-circle-fill ml-2"></i>
            قسم جديد
          </button>
        </div>
      </div>

      {/* Alerts */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <div className="flex items-center">
            <i className="bi bi-exclamation-triangle-fill text-red-500 ml-3"></i>
            <span className="text-red-700">{error}</span>
          </div>
        </div>
      )}
      
      {success && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4">
          <div className="flex items-center">
            <i className="bi bi-check-circle-fill text-green-500 ml-3"></i>
            <span className="text-green-700">{success}</span>
          </div>
        </div>
      )}

      {/* Categories Table */}
      <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th className="text-center">#</th>
                <th>الاسم</th>
                <th className="d-none d-md-table-cell">الوصف</th>
                <th className="text-center">المنتجات</th>
                <th className="text-center">الحالة</th>
                <th className="text-center" style={{ width: 200 }}>الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="text-center py-5">
                    <div className="d-flex justify-content-center">
                      <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">جاري التحميل...</span>
                      </div>
                    </div>
                  </td>
                </tr>
              ) : categories.length ? (
                categories.map((category, index) => (
                  <tr key={category.id} className="transition-all duration-200 hover:bg-gray-50">
                    <td className="text-center">{index + 1}</td>
                    <td>
                      <div className="d-flex align-items-center">
                        {category.image && (
                          <img 
                            src={category.image} 
                            alt={category.name}
                            className="rounded me-3"
                            style={{ width: 40, height: 40, objectFit: 'cover' }}
                          />
                        )}
                        <span className="fw-semibold text-darkBrown">{category.name}</span>
                      </div>
                    </td>
                    <td className="d-none d-md-table-cell text-muted">
                      {category.description || 'لا يوجد وصف'}
                    </td>
                    <td className="text-center">
                      <span className="badge bg-info px-3 py-2 rounded-pill">
                        {category.productsCount || 0}
                      </span>
                    </td>
                    <td className="text-center">
                      <span className={`badge ${category.isActive ? 'bg-success' : 'bg-secondary'} px-3 py-2 rounded-pill`}>
                        {category.isActive ? 'مفعل' : 'موقوف'}
                      </span>
                    </td>
                    <td className="text-center">
                      <div className="d-flex gap-2 justify-content-center">
                        <button 
                          className="btn btn-sm btn-outline-primary"
                          style={{ color: 'var(--color-brown)', borderColor: 'var(--color-brown)' }}
                          onClick={() => openEdit(category)}
                          title="تعديل"
                        >
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button 
                          className="btn btn-sm btn-outline-secondary"
                          onClick={() => toggle(category.id, category.isActive)}
                          title={category.isActive ? 'تعطيل' : 'تفعيل'}
                        >
                          <i className={`bi ${category.isActive ? 'bi-toggle-on' : 'bi-toggle-off'}`}></i>
                        </button>
                        <button 
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => remove(category.id)}
                          title="حذف"
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="text-center py-5 text-muted">
                    <div className="d-flex flex-column align-items-center">
                      <i className="bi bi-folder-x text-4xl mb-3"></i>
                      <p className="mb-0">لا توجد أقسام</p>
                      <button 
                        className="btn btn-link text-primary mt-2"
                        onClick={openCreate}
                      >
                        إضافة أول قسم
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal fade show d-block" tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header bg-darkBrown text-white">
                <h5 className="modal-title">
                  <i className="bi bi-grid me-2"></i>
                  {editing ? 'تعديل قسم' : 'قسم جديد'}
                </h5>
                <button 
                  type="button" 
                  className="btn-close btn-close-white"
                  onClick={closeModal}
                ></button>
              </div>
              <form onSubmit={save}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label fw-medium">اسم القسم *</label>
                    <input 
                      type="text" 
                      className="form-control"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required 
                      placeholder="أدخل اسم القسم"
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-medium">الوصف</label>
                    <textarea 
                      className="form-control"
                      rows={4}
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      placeholder="وصف القسم (اختياري)"
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-medium">رابط الصورة</label>
                    <input 
                      type="url" 
                      className="form-control"
                      value={form.image}
                      onChange={(e) => setForm({ ...form, image: e.target.value })}
                      placeholder="https://example.com/image.jpg"
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button 
                    type="button" 
                    className="btn btn-secondary"
                    onClick={closeModal}
                  >
                    إلغاء
                  </button>
                  <button 
                    type="submit" 
                    className="btn btn-primary"
                    style={{ backgroundColor: 'var(--color-brown)', borderColor: 'var(--color-brown)' }}
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        جاري الحفظ...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-check-circle me-2"></i>
                        حفظ
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Statistics */}
      <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-6">
        <h3 className="text-lg font-bold text-darkBrown mb-4">إحصائيات الأقسام</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-2xl">
            <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mx-auto mb-2">
              <i className="bi bi-grid text-white text-xl"></i>
            </div>
            <h4 className="text-2xl font-bold text-darkBrown">{categories.length}</h4>
            <p className="text-sm text-taupe">إجمالي الأقسام</p>
          </div>

          <div className="text-center p-4 bg-green-50 rounded-2xl">
            <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mx-auto mb-2">
              <i className="bi bi-check-circle text-white text-xl"></i>
            </div>
            <h4 className="text-2xl font-bold text-darkBrown">
              {categories.filter(c => c.isActive).length}
            </h4>
            <p className="text-sm text-taupe">أقسام نشطة</p>
          </div>

          <div className="text-center p-4 bg-yellow-50 rounded-2xl">
            <div className="w-12 h-12 bg-yellow-500 rounded-xl flex items-center justify-center mx-auto mb-2">
              <i className="bi bi-pause-circle text-white text-xl"></i>
            </div>
            <h4 className="text-2xl font-bold text-darkBrown">
              {categories.filter(c => !c.isActive).length}
            </h4>
            <p className="text-sm text-taupe">أقسام موقوفة</p>
          </div>

          <div className="text-center p-4 bg-purple-50 rounded-2xl">
            <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mx-auto mb-2">
              <i className="bi bi-clock-history text-white text-xl"></i>
            </div>
            <h4 className="text-2xl font-bold text-darkBrown">
              {categories.filter(c => !c.description).length}
            </h4>
            <p className="text-sm text-taupe">بدون وصف</p>
          </div>
        </div>
      </div>

      <style>{`
        .bg-darkBrown { background-color: var(--color-dark-brown); }
        .bg-cream { background-color: var(--color-cream); }
        .bg-beige { background-color: var(--color-beige); }
        .text-darkBrown { color: var(--color-dark-brown); }
        .text-taupe { color: var(--color-taupe); }
        
        .table th {
          border-top: none;
          font-weight: 600;
          color: var(--color-dark-brown);
        }
        
        .modal-content {
          border-radius: 1rem;
          border: none;
          box-shadow: 0 10px 40px rgba(0,0,0,0.2);
        }
        
        .btn {
          transition: all 0.3s ease;
        }
        
        .btn:hover {
          transform: translateY(-2px);
        }
      `}</style>
    </div>
  )
}