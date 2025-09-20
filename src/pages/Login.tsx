import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LoginRequest } from '../api/auth';

export default function Login() {
  const [form, setForm] = useState<LoginRequest>({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    
    if (!form.email || !form.password) {
      setError('الرجاء إدخال البريد الإلكتروني وكلمة المرور');
      return;
    }
    
    // التحقق من صحة البريد الإلكتروني
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      setError('صيغة البريد الإلكتروني غير صحيحة');
      return;
    }
    
    setLoading(true);
    try {
      await login(form);
      setSuccess('تم تسجيل الدخول بنجاح!');
      
      // الانتقال إلى الصفحة الرئيسية بعد نجاح التسجيل
      setTimeout(() => {
        navigate('/');
      }, 1500);
      
    } catch (err: any) {
      // معالجة رسائل الخطأ المختلفة
      const errorMessage = err.message || 'البريد الإلكتروني أو كلمة المرور غير صحيحة';
      
      if (errorMessage.includes('email') || errorMessage.includes('Email') || 
          errorMessage.includes('بريد') || errorMessage.includes('إلكتروني')) {
        setError('البريد الإلكتروني غير صحيح');
      } else if (errorMessage.includes('password') || errorMessage.includes('كلمة') || 
                 errorMessage.includes('مرور')) {
        setError('كلمة المرور غير صحيحة');
      } else {
        setError(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-vh-100 bg-light d-flex align-items-center justify-content-center py-4">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <div className="card shadow-lg border-0">
              <div className="card-body p-5">
                <div className="text-center mb-5">
                  <h1 className="h2 fw-bold text-primary mb-3">تسجيل الدخول</h1>
                  <p className="text-muted">أهلا بك في متجرنا الإلكتروني</p>
                </div>

                {error && (
                  <div className="alert alert-danger text-center" role="alert">
                    <i className="bi bi-exclamation-circle me-2"></i>
                    {error}
                  </div>
                )}

                {success && (
                  <div className="alert alert-success text-center" role="alert">
                    <i className="bi bi-check-circle me-2"></i>
                    {success}
                  </div>
                )}

                <form onSubmit={handleSubmit} dir="rtl">
                  <div className="mb-4">
                    <label htmlFor="email" className="form-label fw-medium">البريد الإلكتروني</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      className="form-control form-control-lg"
                      placeholder="your@email.com"
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="password" className="form-label fw-medium">كلمة المرور</label>
                    <input
                      type="password"
                      id="password"
                      name="password"
                      value={form.password}
                      onChange={handleChange}
                      className="form-control form-control-lg"
                      placeholder="••••••••"
                      required
                    />
                  </div>

                  <div className="d-grid mb-4">
                    <button 
                      type="submit" 
                      disabled={loading} 
                      className="btn btn-primary btn-lg"
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                          جاري الدخول...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-box-arrow-in-right me-2"></i>
                          دخول
                        </>
                      )}
                    </button>
                  </div>

                  <div className="d-grid">
                    <Link 
                      to="/register" 
                      className="btn btn-outline-primary btn-lg"
                    >
                      <i className="bi bi-person-plus me-2"></i>
                      إنشاء حساب جديد
                    </Link>
                  </div>

                  <div className="text-center mt-4">
                    <a href="#" className="text-decoration-none text-muted small">
                      <i className="bi bi-question-circle me-1"></i>
                      نسيت كلمة المرور؟
                    </a>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}