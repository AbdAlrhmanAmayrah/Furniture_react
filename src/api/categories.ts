import { API_BASE_URL } from './client';

export interface Category {
  id: string;
  name: string;
  description?: string;
  image?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  productsCount?: number;
}

export interface CreateCategoryRequest {
  name: string;
  description?: string;
  image?: string;
}

export interface UpdateCategoryRequest {
  name?: string;
  description?: string;
  image?: string;
  isActive?: boolean;
}

export const getCategories = async (): Promise<Category[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/customer/categories`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'تعذر تحميل الأقسام');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Failed to fetch categories:', error);
    throw new Error('تعذر تحميل الأقسام');
  }
};

export const getCategory = async (id: string): Promise<Category> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/customer/categories/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'تعذر تحميل القسم');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Failed to fetch category:', error);
    throw new Error('تعذر تحميل القسم');
  }
};

export const createCategory = async (token: string, data: CreateCategoryRequest): Promise<Category> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/categories`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'تعذر إنشاء القسم');
    }

    const responseData = await response.json();
    return responseData;
  } catch (error) {
    console.error('Failed to create category:', error);
    throw new Error('تعذر إنشاء القسم');
  }
};

export const updateCategory = async (token: string, id: string, data: UpdateCategoryRequest): Promise<Category> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/categories/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'تعذر تحديث القسم');
    }

    const responseData = await response.json();
    return responseData;
  } catch (error) {
    console.error('Failed to update category:', error);
    throw new Error('تعذر تحديث القسم');
  }
};

export const deleteCategory = async (token: string, id: string): Promise<void> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/categories/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'تعذر حذف القسم');
    }
  } catch (error) {
    console.error('Failed to delete category:', error);
    throw new Error('تعذر حذف القسم');
  }
};

export const toggleCategoryStatus = async (token: string, id: string, isActive: boolean): Promise<Category> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/categories/${id}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ isActive }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'تعذر تغيير حالة القسم');
    }

    const responseData = await response.json();
    return responseData;
  } catch (error) {
    console.error('Failed to toggle category status:', error);
    throw new Error('تعذر تغيير حالة القسم');
  }
};