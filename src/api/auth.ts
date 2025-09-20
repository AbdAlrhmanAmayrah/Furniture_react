export interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phoneNumber: string;
  dateOfBirth: string;
  address: string;
  city: string;
  country: string;
  postalCode: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: string;
  address: string;
  city: string;
  country: string;
  postalCode: string;
  role: number;
  createdAt: string;
  isActive: boolean;
}

export interface AuthResponse {
  token: string;
  refreshToken: string;
  user: User;
  expiresAt: string;
}

const API_BASE_URL = 'https://localhost:7164';

export const authApi = {
  // تسجيل مستخدم جديد
  register: async (userData: RegisterRequest): Promise<AuthResponse> => {
    const response = await fetch(`${API_BASE_URL}/Api/Auth/Register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      let errorMessage = 'فشل في عملية التسجيل';
      
      try {
        const errorData = await response.json();
        errorMessage = errorData.message || errorMessage;
      } catch (jsonError) {
        const textError = await response.text();
        errorMessage = textError || errorMessage;
      }
      
      throw new Error(errorMessage);
    }

    return response.json();
  },

  // تسجيل الدخول
  login: async (credentials: LoginRequest): Promise<AuthResponse> => {
    const response = await fetch(`${API_BASE_URL}/Api/Auth/Login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      let errorMessage = 'فشل في عملية الدخول';
      
      try {
        const errorData = await response.json();
        errorMessage = errorData.message || errorMessage;
      } catch (jsonError) {
        const textError = await response.text();
        errorMessage = textError || errorMessage;
      }
      
      throw new Error(errorMessage);
    }

    return response.json();
  },

  // تجديد التوكن
  refreshToken: async (refreshToken: string): Promise<AuthResponse> => {
    const response = await fetch(`${API_BASE_URL}/Api/Auth/Refresh`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ refreshToken }),
    });

    if (!response.ok) {
      let errorMessage = 'فشل في تجديد التوكن';
      
      try {
        const errorData = await response.json();
        errorMessage = errorData.message || errorMessage;
      } catch (jsonError) {
        const textError = await response.text();
        errorMessage = textError || errorMessage;
      }
      
      throw new Error(errorMessage);
    }

    return response.json();
  },

  // تسجيل الخروج
  logout: async (token: string): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/Api/Auth/Logout`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      let errorMessage = 'فشل في تسجيل الخروج';
      
      try {
        const errorData = await response.json();
        errorMessage = errorData.message || errorMessage;
      } catch (jsonError) {
        const textError = await response.text();
        errorMessage = textError || errorMessage;
      }
      
      throw new Error(errorMessage);
    }
  },
};