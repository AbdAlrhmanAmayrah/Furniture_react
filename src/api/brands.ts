export interface Brand {
  id: string;
  name: string;
  description?: string;
  logo?: string;
  website?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// بيانات وهمية للماركات (سيتم استبدالها ب API حقيقي)
const mockBrands: Brand[] = [
  {
    id: '1',
    name: 'إيطاليا ديزاين',
    description: 'أثاث إيطالي فاخر بتصميمات عصرية',
    logo: '/api/placeholder/150/150',
    website: 'https://italiadesign.com',
    isActive: true,
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01'
  },
  {
    id: '2',
    name: 'وود كرافت',
    description: 'أثاث خشبي عالي الجودة',
    logo: '/api/placeholder/150/150',
    website: 'https://woodcraft.com',
    isActive: true,
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01'
  },
  {
    id: '3',
    name: 'مودرن هوم',
    description: 'تصميمات عصرية ومريحة',
    logo: '/api/placeholder/150/150',
    website: 'https://modernhome.com',
    isActive: true,
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01'
  },
  {
    id: '4',
    name: 'كلاسيكو',
    description: 'أثاث كلاسيكي أنيق',
    logo: '/api/placeholder/150/150',
    website: 'https://classico.com',
    isActive: true,
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01'
  }
];

export const getBrands = async (): Promise<Brand[]> => {
  try {
    // محاكاة API call
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockBrands;
  } catch (error) {
    console.error('Failed to fetch brands:', error);
    throw new Error('تعذر تحميل الماركات');
  }
};

export const getBrand = async (id: string): Promise<Brand> => {
  try {
    await new Promise(resolve => setTimeout(resolve, 300));
    const brand = mockBrands.find(b => b.id === id);
    if (!brand) throw new Error('الماركة غير موجودة');
    return brand;
  } catch (error) {
    console.error('Failed to fetch brand:', error);
    throw new Error('تعذر تحميل الماركة');
  }
};

export const createBrand = async (token: string, data: Partial<Brand>): Promise<Brand> => {
  try {
    await new Promise(resolve => setTimeout(resolve, 800));
    const newBrand: Brand = {
      id: Date.now().toString(),
      name: data.name || 'ماركة جديدة',
      description: data.description,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    return newBrand;
  } catch (error) {
    console.error('Failed to create brand:', error);
    throw new Error('تعذر إنشاء الماركة');
  }
};

export const updateBrand = async (token: string, id: string, data: Partial<Brand>): Promise<Brand> => {
  try {
    await new Promise(resolve => setTimeout(resolve, 600));
    const brand = mockBrands.find(b => b.id === id);
    if (!brand) throw new Error('الماركة غير موجودة');
    
    const updatedBrand = { ...brand, ...data, updatedAt: new Date().toISOString() };
    return updatedBrand;
  } catch (error) {
    console.error('Failed to update brand:', error);
    throw new Error('تعذر تحديث الماركة');
  }
};

export const deleteBrand = async (token: string, id: string): Promise<void> => {
  try {
    await new Promise(resolve => setTimeout(resolve, 400));
    const brandIndex = mockBrands.findIndex(b => b.id === id);
    if (brandIndex === -1) throw new Error('الماركة غير موجودة');
  } catch (error) {
    console.error('Failed to delete brand:', error);
    throw new Error('تعذر حذف الماركة');
  }
};

export const toggleBrandStatus = async (token: string, id: string): Promise<Brand> => {
  try {
    await new Promise(resolve => setTimeout(resolve, 400));
    const brand = mockBrands.find(b => b.id === id);
    if (!brand) throw new Error('الماركة غير موجودة');
    
    const updatedBrand = { 
      ...brand, 
      isActive: !brand.isActive,
      updatedAt: new Date().toISOString()
    };
    return updatedBrand;
  } catch (error) {
    console.error('Failed to toggle brand status:', error);
    throw new Error('تعذر تغيير حالة الماركة');
  }
};