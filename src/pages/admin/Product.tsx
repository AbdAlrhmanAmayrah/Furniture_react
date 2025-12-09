import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getProducts, createProduct, updateProduct, deleteProduct, type Product } from '../../api/product';
import { getCategories, type Category } from '../../api/categories';
import { getBrands, type Brand } from '../../api/brands';

export default function ProductsManagementPage() {
  const { token } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: 0,
    discount: 0,
    quantity: 1,
    categoryId: '',
    rate: 0,
    brandId: '',
    mainImage: null as File | null
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const productsPerPage = 6;

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [productsData, categoriesData, brandsData] = await Promise.all([
        getProducts(),
        getCategories(),
        getBrands()
      ]);
      setProducts(productsData);
      setCategories(categoriesData);
      setBrands(brandsData);
    } catch (err) {
      setError('فشل في تحميل البيانات');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!token) {
      setError('يجب تسجيل الدخول كمدير');
      return;
    }

    try {
      setLoading(true);
      
      if (editingProduct) {
        await updateProduct(token, editingProduct.id, formData);
        setSuccess('تم تحديث المنتج بنجاح');
      } else {
        await createProduct(token, formData);
        setSuccess('تم إضافة المنتج بنجاح');
      }
      
      await loadData();
      resetForm();
    } catch (err: any) {
      setError(err?.message || 'حدث خطأ أثناء حفظ المنتج');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: 0,
      discount: 0,
      quantity: 1,
      categoryId: '',
      rate: 0,
      brandId: '',
      mainImage: null
    });
    setEditingProduct(null);
    setShowForm(false);
  };

  const handleEdit = (product: Product) => {
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
      discount: product.discount || 0,
      quantity: product.quantity,
      categoryId: product.categoryId.toString(), // تحويل إلى string
      rate: product.rate || 0,
      brandId: product.brandId || '',
      mainImage: null
    });
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleDelete = async (productId: string) => {
    if (!window.confirm('هل أنت متأكد من حذف هذا المنتج؟')) return;
    
    try {
      if (token) {
        await deleteProduct(token, productId);
        setSuccess('تم حذف المنتج بنجاح');
        await loadData();
      }
    } catch (err: any) {
      setError(err?.message || 'فشل في حذف المنتج');
    }
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || product.categoryId.toString() === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + productsPerPage);

  const getStatusBadge = (status: string, quantity: number) => {
    if (quantity === 0) return 'bg-red-100 text-red-600';
    switch (status) {
      case 'active': return 'bg-green-100 text-green-600';
      case 'inactive': return 'bg-gray-100 text-gray-600';
      default: return 'bg-yellow-100 text-yellow-600';
    }
  };

  const getStatusText = (status: string, quantity: number) => {
    if (quantity === 0) return 'نفد المخزون';
    switch (status) {
      case 'active': return 'نشط';
      case 'inactive': return 'غير نشط';
      default: return 'قيد المراجعة';
    }
  };

  if (loading && products.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 border-4 border-gray-300 border-t-primary rounded-full animate-spin mx-auto mb-6"></div>
          <h3 className="text-lg font-semibold text-darkBrown mb-2">جاري تحميل المنتجات...</h3>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="bg-gradient-to-l from-cream to-beige rounded-3xl p-6 shadow-xl border border-sand">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-darkBrown mb-2">إدارة المنتجات</h1>
            <p className="text-taupe">إدارة شاملة لجميع منتجات المتجر</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="mt-4 sm:mt-0 px-6 py-3 bg-darkBrown text-cream rounded-2xl font-semibold hover:bg-primary transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <i className="bi bi-plus-circle-fill ml-2"></i>
            إضافة منتج جديد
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

      {/* Filters and Search */}
      <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-semibold text-darkBrown mb-2">البحث</label>
            <div className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="البحث في المنتجات..."
                className="w-full pl-12 pr-4 py-3 border border-sand rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <i className="bi bi-search absolute left-4 top-1/2 transform -translate-y-1/2 text-taupe"></i>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-darkBrown mb-2">تصفية حسب القسم</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-3 border border-sand rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <option value="">جميع الأقسام</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id.toString()}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('');
                setCurrentPage(1);
              }}
              className="w-full px-4 py-3 bg-accent text-darkBrown rounded-xl font-semibold hover:bg-secondary transition-all duration-300"
            >
              <i className="bi bi-arrow-clockwise ml-2"></i>
              إعادة تعيين
            </button>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {paginatedProducts.map((product) => (
          <div key={product.id} className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden hover:shadow-2xl transition-all duration-300">
            <div className="relative">
              <img
                src={product.mainImage}
                alt={product.name}
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-4 right-4">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadge(product.status, product.quantity)}`}>
                  {getStatusText(product.status, product.quantity)}
                </span>
              </div>
              {product.discount > 0 && (
                <div className="absolute top-4 left-4 bg-red-500 text-white px-2 py-1 rounded-lg text-xs font-bold">
                  -{product.discount}%
                </div>
              )}
            </div>

            <div className="p-6">
              <h3 className="text-lg font-bold text-darkBrown mb-2 truncate">{product.name}</h3>
              <p className="text-sm text-taupe mb-3 line-clamp-2">{product.description}</p>
              
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-taupe">القسم:</span>
                  <span className="font-medium text-darkBrown">
                    {categories.find(c => c.id === product.categoryId)?.name || 'غير محدد'}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-taupe">الكمية:</span>
                  <span className={`font-medium ${product.quantity > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {product.quantity}
                  </span>
                </div>
                {product.rate > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-taupe">التقييم:</span>
                    <div className="flex items-center">
                      <span className="font-medium text-darkBrown ml-1">{product.rate}</span>
                      <i className="bi bi-star-fill text-yellow-400 text-xs"></i>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between mb-4">
                <div>
                  {product.discount > 0 ? (
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-bold text-green-600">
                        {(product.price * (1 - product.discount / 100)).toFixed(2)} ₪
                      </span>
                      <span className="text-sm text-gray-400 line-through">
                        {product.price} ₪
                      </span>
                    </div>
                  ) : (
                    <span className="text-lg font-bold text-darkBrown">{product.price} ₪</span>
                  )}
                </div>
              </div>

              <div className="flex space-x-2">
                <button
                  onClick={() => handleEdit(product)}
                  className="flex-1 bg-accent text-darkBrown py-2 px-4 rounded-xl text-sm font-semibold hover:bg-secondary transition-all duration-300"
                >
                  <i className="bi bi-pencil-square ml-1"></i>
                  تعديل
                </button>
                <button
                  onClick={() => handleDelete(product.id)}
                  className="bg-red-100 text-red-600 py-2 px-4 rounded-xl text-sm font-semibold hover:bg-red-200 transition-all duration-300"
                >
                  <i className="bi bi-trash ml-1"></i>
                  حذف
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="bi bi-box text-4xl text-gray-400"></i>
          </div>
          <h3 className="text-lg font-semibold text-darkBrown mb-2">لا توجد منتجات</h3>
          <p className="text-taupe mb-4">لم يتم العثور على منتجات تطابق معايير البحث</p>
          <button
            onClick={() => setShowForm(true)}
            className="px-6 py-3 bg-darkBrown text-cream rounded-xl font-semibold hover:bg-primary transition-all duration-300"
          >
            إضافة أول منتج
          </button>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center space-x-4">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-white border border-sand rounded-xl text-darkBrown hover:bg-accent/10 transition-all duration-300 disabled:opacity-50"
          >
            <i className="bi bi-chevron-right"></i>
          </button>

          <div className="flex space-x-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-4 py-2 rounded-xl transition-all duration-300 ${
                  currentPage === page
                    ? 'bg-darkBrown text-cream shadow-lg'
                    : 'bg-white border border-sand text-darkBrown hover:bg-accent/10'
                }`}
              >
                {page}
              </button>
            ))}
          </div>

          <button
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 bg-white border border-sand rounded-xl text-darkBrown hover:bg-accent/10 transition-all duration-300 disabled:opacity-50"
          >
            <i className="bi bi-chevron-left"></i>
          </button>
        </div>
      )}

      {/* Product Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-l from-darkBrown to-primary p-6 rounded-t-3xl">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-cream">
                  {editingProduct ? 'تعديل المنتج' : 'إضافة منتج جديد'}
                </h2>
                <button
                  onClick={resetForm}
                  className="text-cream hover:text-secondary transition-colors duration-300"
                >
                  <i className="bi bi-x-lg text-xl"></i>
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-darkBrown mb-2">اسم المنتج *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-sand rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-darkBrown mb-2">القسم *</label>
                  <select
                    value={formData.categoryId}
                    onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                    className="w-full px-4 py-3 border border-sand rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                    required
                  >
                    <option value="">اختر القسم</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id.toString()}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-darkBrown mb-2">الوصف</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 border border-sand rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-darkBrown mb-2">السعر (₪) *</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    className="w-full px-4 py-3 border border-sand rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-darkBrown mb-2">الخصم (%)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={formData.discount}
                    onChange={(e) => setFormData({ ...formData, discount: Number(e.target.value) })}
                    className="w-full px-4 py-3 border border-sand rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-darkBrown mb-2">الكمية *</label>
                  <input
                    type="number"
                    min="0"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: Number(e.target.value) })}
                    className="w-full px-4 py-3 border border-sand rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-darkBrown mb-2">التقييم</label>
                  <input
                    type="number"
                    min="0"
                    max="5"
                    step="0.1"
                    value={formData.rate}
                    onChange={(e) => setFormData({ ...formData, rate: Number(e.target.value) })}
                    className="w-full px-4 py-3 border border-sand rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-darkBrown mb-2">الماركة</label>
                  <select
                    value={formData.brandId}
                    onChange={(e) => setFormData({ ...formData, brandId: e.target.value })}
                    className="w-full px-4 py-3 border border-sand rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="">اختر الماركة</option>
                    {brands.map((brand) => (
                      <option key={brand.id} value={brand.id.toString()}>
                        {brand.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-darkBrown mb-2">الصورة الرئيسية</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setFormData({ ...formData, mainImage: e.target.files?.[0] || null })}
                  className="w-full px-4 py-3 border border-sand rounded-xl focus:outline-none focus:ring-2 focus:ring-accent file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-accent file:text-darkBrown hover:file:bg-secondary"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-darkBrown text-cream py-3 px-6 rounded-xl font-semibold hover:bg-primary transition-all duration-300 disabled:opacity-50"
                >
                  {loading ? (
                    <span className="flex items-center justify-center">
                      <div className="w-5 h-5 border-2 border-cream border-t-transparent rounded-full animate-spin ml-2"></div>
                      جاري الحفظ...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center">
                      <i className="bi bi-check-circle-fill ml-2"></i>
                      {editingProduct ? 'تحديث المنتج' : 'إضافة المنتج'}
                    </span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 bg-gray-200 text-darkBrown py-3 px-6 rounded-xl font-semibold hover:bg-gray-300 transition-all duration-300"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Statistics */}
      <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-6">
        <h3 className="text-lg font-bold text-darkBrown mb-4">إحصائيات المنتجات</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-2xl">
            <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mx-auto mb-2">
              <i className="bi bi-box-seam text-white text-xl"></i>
            </div>
            <h4 className="text-2xl font-bold text-darkBrown">{products.length}</h4>
            <p className="text-sm text-taupe">إجمالي المنتجات</p>
          </div>

          <div className="text-center p-4 bg-green-50 rounded-2xl">
            <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mx-auto mb-2">
              <i className="bi bi-check-circle text-white text-xl"></i>
            </div>
            <h4 className="text-2xl font-bold text-darkBrown">
              {products.filter(p => p.status === 'active').length}
            </h4>
            <p className="text-sm text-taupe">نشطة</p>
          </div>

          <div className="text-center p-4 bg-red-50 rounded-2xl">
            <div className="w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center mx-auto mb-2">
              <i className="bi bi-exclamation-triangle text-white text-xl"></i>
            </div>
            <h4 className="text-2xl font-bold text-darkBrown">
              {products.filter(p => p.quantity === 0).length}
            </h4>
            <p className="text-sm text-taupe">نفد المخزون</p>
          </div>

          <div className="text-center p-4 bg-purple-50 rounded-2xl">
            <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mx-auto mb-2">
              <i className="bi bi-currency-dollar text-white text-xl"></i>
            </div>
            <h4 className="text-2xl font-bold text-darkBrown">
              {products.reduce((sum, p) => sum + (p.price * p.quantity), 0).toLocaleString()} ₪
            </h4>
            <p className="text-sm text-taupe">قيمة المخزون</p>
          </div>
        </div>
      </div>
    </div>
  );
}