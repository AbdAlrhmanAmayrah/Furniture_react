import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { authApi, AuthResponse, RegisterRequest, LoginRequest, User } from '../api/auth';

type AuthState = {
  token: string | null;
  refreshToken: string | null;
  user: User | null;
  expiresAt: string | null;
}

type AuthContextValue = AuthState & {
  login: (credentials: LoginRequest) => Promise<void>;
  register: (userData: RegisterRequest) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const STORAGE_KEY = 'ec_auth';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    token: null,
    refreshToken: null,
    user: null,
    expiresAt: null
  });

  useEffect(() => {
    // تحميل بيانات المصادقة من localStorage
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as AuthState;
        
        // التحقق من صلاحية التوكن
        if (parsed.expiresAt && new Date(parsed.expiresAt) > new Date()) {
          setState(parsed);
        } else {
          // محاولة تجديد التوكن إذا انتهت صلاحيته
          if (parsed.refreshToken) {
            authApi.refreshToken(parsed.refreshToken)
              .then(handleAuthSuccess)
              .catch(() => {
                localStorage.removeItem(STORAGE_KEY);
                console.log('انتهت صلاحية الجلسة، يرجى تسجيل الدخول مرة أخرى');
              });
          }
        }
      }
    } catch (error) {
      console.error('خطأ في تحميل بيانات المصادقة:', error);
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    // حفظ بيانات المصادقة في localStorage
    if (state.token) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [state]);

  const handleAuthSuccess = (response: AuthResponse) => {
    setState({
      token: response.token,
      refreshToken: response.refreshToken,
      user: response.user,
      expiresAt: response.expiresAt
    });
  };

  const register = async (userData: RegisterRequest) => {
    const response = await authApi.register(userData);
    handleAuthSuccess(response);
  };

  const login = async (credentials: LoginRequest) => {
    const response = await authApi.login(credentials);
    handleAuthSuccess(response);
  };

  const logout = () => {
    if (state.token) {
      // محاولة تسجيل الخروج من الخادم (بدون انتظار النتيجة)
      authApi.logout(state.token).catch(error => {
        console.error('خطأ في تسجيل الخروج من الخادم:', error);
      });
    }
    
    // مسح البيانات المحلية فوراً
    setState({
      token: null,
      refreshToken: null,
      user: null,
      expiresAt: null
    });
    
    console.log('تم تسجيل الخروج بنجاح');
  };

  const value = useMemo<AuthContextValue>(() => ({
    ...state,
    login,
    register,
    logout,
    isAuthenticated: !!state.token && state.expiresAt 
      ? new Date(state.expiresAt) > new Date() 
      : false
  }), [state]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}