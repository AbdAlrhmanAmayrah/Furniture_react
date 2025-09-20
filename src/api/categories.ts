export interface Category {
  id: string;
  name: string;
  description?: string;
  image?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// بيانات وهمية للفئات (سيتم استبدالها ب API حقيقي)
const mockCategories: Category[] = [
  {
    id: '1',
    name: 'غرف المعيشة',
    description: 'أثاث وغرف معيشة فاخرة',
    image: '/api/placeholder/300/200',
    isActive: true,
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01'
  },
  {
    id: '2',
    name: 'غرف النوم',
    description: 'أسرة وخزانات ملابس',
    image: '/api/placeholder/300/200',
    isActive: true,
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01'
  },
  {
    id: '3',
    name: 'طاولات وكراسي',
    description: 'طاولات طعام وكراسي مريحة',
    image: '/api/placeholder/300/200',
    isActive: true,
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01'
  },
  {
    id: '4',
    name: 'تخزين وخزائن',
    description: 'خزائن وأنظمة تخزين ذكية',
    image: '/api/placeholder/300/200',
    isActive: true,
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01'
  }
];

export const getCategories = async (): Promise<Category[]> => {
  try {
    // محاكاة API call
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockCategories;
  } catch (error) {
    console.error('Failed to fetch categories:', error);
    throw new Error('تعذر تحميل الأقسام');
  }
};

export const getCategory = async (id: string): Promise<Category> => {
  try {
    await new Promise(resolve => setTimeout(resolve, 300));
    const category = mockCategories.find(c => c.id === id);
    if (!category) throw new Error('القسم غير موجود');
    return category;
  } catch (error) {
    console.error('Failed to fetch category:', error);
    throw new Error('تعذر تحميل القسم');
  }
};

export const createCategory = async (token: string, data: Partial<Category>): Promise<Category> => {
  try {
    await new Promise(resolve => setTimeout(resolve, 800));
    const newCategory: Category = {
      id: Date.now().toString(),
      name: data.name || 'قسم جديد',
      description: data.description,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    return newCategory;
  } catch (error) {
    console.error('Failed to create category:', error);
    throw new Error('تعذر إنشاء القسم');
  }
};

export const updateCategory = async (token: string, id: string, data: Partial<Category>): Promise<Category> => {
  try {
    await new Promise(resolve => setTimeout(resolve, 600));
    const category = mockCategories.find(c => c.id === id);
    if (!category) throw new Error('القسم غير موجود');
    
    const updatedCategory = { ...category, ...data, updatedAt: new Date().toISOString() };
    return updatedCategory;
  } catch (error) {
    console.error('Failed to update category:', error);
    throw new Error('تعذر تحديث القسم');
  }
};

export const deleteCategory = async (token: string, id: string): Promise<void> => {
  try {
    await new Promise(resolve => setTimeout(resolve, 400));
    const categoryIndex = mockCategories.findIndex(c => c.id === id);
    if (categoryIndex === -1) throw new Error('القسم غير موجود');
  } catch (error) {
    console.error('Failed to delete category:', error);
    throw new Error('تعذر حذف القسم');
  }
};

export const toggleCategoryStatus = async (token: string, id: string): Promise<Category> => {
  try {
    await new Promise(resolve => setTimeout(resolve, 400));
    const category = mockCategories.find(c => c.id === id);
    if (!category) throw new Error('القسم غير موجود');
    
    const updatedCategory = { 
      ...category, 
      isActive: !category.isActive,
      updatedAt: new Date().toISOString()
    };
    return updatedCategory;
  } catch (error) {
    console.error('Failed to toggle category status:', error);
    throw new Error('تعذر تغيير حالة القسم');
  }
};