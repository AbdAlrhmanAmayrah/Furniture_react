export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  discount: number;
  quantity: number;
  categoryId: string;
  categoryName?: string;
  rate: number;
  brandId?: string;
  brandName?: string;
  mainImage: string;
  images?: string[];
  status: 'active' | 'inactive' | 'out_of_stock';
  createdAt: string;
  updatedAt: string;
}

// بيانات وهمية للمنتجات (سيتم استبدالها ب API حقيقي)
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'كنبة جلدية فاخرة',
    description: 'كنبة جلدية إيطالية عالية الجودة مع تصميم عصري',
    price: 2500,
    discount: 10,
    quantity: 15,
    categoryId: '1',
    categoryName: 'غرف المعيشة',
    rate: 4.8,
    brandId: '1',
    brandName: 'إيطاليا ديزاين',
    mainImage: '/api/placeholder/400/300',
    images: ['/api/placeholder/400/300', '/api/placeholder/400/300'],
    status: 'active',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15'
  },
  {
    id: '2',
    name: 'طاولة خشبية كلاسيكية',
    description: 'طاولة من الخشب الطبيعي بتصميم كلاسيكي أنيق',
    price: 800,
    discount: 0,
    quantity: 8,
    categoryId: '3',
    categoryName: 'طاولات وكراسي',
    rate: 4.5,
    brandId: '2',
    brandName: 'وود كرافت',
    mainImage: '/api/placeholder/400/300',
    images: ['/api/placeholder/400/300'],
    status: 'active',
    createdAt: '2024-01-10',
    updatedAt: '2024-01-10'
  },
  {
    id: '3',
    name: 'سرير مودرن',
    description: 'سرير عصري مع تصميم مينيمال وجودة عالية',
    price: 1800,
    discount: 5,
    quantity: 0,
    categoryId: '2',
    categoryName: 'غرف النوم',
    rate: 4.9,
    brandId: '3',
    brandName: 'مودرن هوم',
    mainImage: '/api/placeholder/400/300',
    images: ['/api/placeholder/400/300', '/api/placeholder/400/300'],
    status: 'out_of_stock',
    createdAt: '2024-01-08',
    updatedAt: '2024-01-08'
  },
  {
    id: '4',
    name: 'خزانة ملابس كبيرة',
    description: 'خزانة ملابس فاخرة بتصميم عصري وتخزين ذكي',
    price: 1200,
    discount: 15,
    quantity: 5,
    categoryId: '4',
    categoryName: 'تخزين وخزائن',
    rate: 4.7,
    brandId: '4',
    brandName: 'كلاسيكو',
    mainImage: '/api/placeholder/400/300',
    images: ['/api/placeholder/400/300'],
    status: 'active',
    createdAt: '2024-01-05',
    updatedAt: '2024-01-05'
  }
];

export const getProducts = async (): Promise<Product[]> => {
  try {
    // محاكاة API call
    await new Promise(resolve => setTimeout(resolve, 800));
    return mockProducts;
  } catch (error) {
    console.error('Failed to fetch products:', error);
    throw new Error('تعذر تحميل المنتجات');
  }
};

export const getProduct = async (id: string): Promise<Product> => {
  try {
    await new Promise(resolve => setTimeout(resolve, 400));
    const product = mockProducts.find(p => p.id === id);
    if (!product) throw new Error('المنتج غير موجود');
    return product;
  } catch (error) {
    console.error('Failed to fetch product:', error);
    throw new Error('تعذر تحميل المنتج');
  }
};

export const createProduct = async (token: string, data: any): Promise<Product> => {
  try {
    await new Promise(resolve => setTimeout(resolve, 1000));
    const newProduct: Product = {
      id: Date.now().toString(),
      name: data.name,
      description: data.description || '',
      price: data.price,
      discount: data.discount || 0,
      quantity: data.quantity,
      categoryId: data.categoryId,
      rate: data.rate || 0,
      brandId: data.brandId,
      mainImage: data.mainImage || '/api/placeholder/400/300',
      status: data.quantity > 0 ? 'active' : 'out_of_stock',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    return newProduct;
  } catch (error) {
    console.error('Failed to create product:', error);
    throw new Error('تعذر إنشاء المنتج');
  }
};

export const updateProduct = async (token: string, id: string, data: any): Promise<Product> => {
  try {
    await new Promise(resolve => setTimeout(resolve, 800));
    const product = mockProducts.find(p => p.id === id);
    if (!product) throw new Error('المنتج غير موجود');
    
    const updatedProduct = { 
      ...product, 
      ...data,
      status: data.quantity > 0 ? 'active' : 'out_of_stock',
      updatedAt: new Date().toISOString()
    };
    return updatedProduct;
  } catch (error) {
    console.error('Failed to update product:', error);
    throw new Error('تعذر تحديث المنتج');
  }
};

export const deleteProduct = async (token: string, id: string): Promise<void> => {
  try {
    await new Promise(resolve => setTimeout(resolve, 500));
    const productIndex = mockProducts.findIndex(p => p.id === id);
    if (productIndex === -1) throw new Error('المنتج غير موجود');
  } catch (error) {
    console.error('Failed to delete product:', error);
    throw new Error('تعذر حذف المنتج');
  }
};


export const getProductsByCategory = async (categoryId: string): Promise<Product[]> => {
  try {
    await new Promise(resolve => setTimeout(resolve, 600));
    return mockProducts.filter(p => p.categoryId === categoryId && p.status === 'active');
  } catch (error) {
    console.error('Failed to fetch products by category:', error);
    throw new Error('تعذر تحميل منتجات القسم');
  }
};

export const getProductsByBrand = async (brandId: string): Promise<Product[]> => {
  try {
    await new Promise(resolve => setTimeout(resolve, 600));
    return mockProducts.filter(p => p.brandId === brandId && p.status === 'active');
  } catch (error) {
    console.error('Failed to fetch products by brand:', error);
    throw new Error('تعذر تحميل منتجات الماركة');
  }
};