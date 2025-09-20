import React from 'react';
import SiteLayout from '../layouts/SiteLayout';
import MultiImageTo3DConverter from '../components/MultiImageTo3DConverter';

export default function Test3DConverter() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10">
          <div className="text-center mb-5">
            <h1 className="display-5 fw-bold text-darkBrown mb-3">
              محول متعدد الزوايا إلى 3D
            </h1>
            <p className="text-muted fs-5">
              حول مجموعة صور لمنتجك إلى نموذج ثلاثي الأبعاد تفاعلي
            </p>
          </div>

          <MultiImageTo3DConverter 
            onConversionComplete={(data) => {
              console.log('تم إنشاء النموذج:', data);
            }}
          />

          <div className="mt-5 bg-light rounded-2xl p-5">
            <h3 className="text-darkBrown mb-4">كيفية الاستخدام:</h3>
            <div className="row">
              <div className="col-md-3 text-center mb-3">
                <div className="bg-white rounded-2xl p-3 shadow-sm h-100">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-white font-bold">1</span>
                  </div>
                  <h5>اختر الزوايا</h5>
                  <p className="text-muted small">اختر صور المنتج من زوايا مختلفة</p>
                </div>
              </div>
              <div className="col-md-3 text-center mb-3">
                <div className="bg-white rounded-2xl p-3 shadow-sm h-100">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-white font-bold">2</span>
                  </div>
                  <h5>انقر تحويل</h5>
                  <p className="text-muted small">اضغط على زر إنشاء النموذج 3D</p>
                </div>
              </div>
              <div className="col-md-3 text-center mb-3">
                <div className="bg-white rounded-2xl p-3 shadow-sm h-100">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-white font-bold">3</span>
                  </div>
                  <h5>تفاعل مع النموذج</h5>
                  <p className="text-muted small">اسحب لتدوير النموذج 360°</p>
                </div>
              </div>
              <div className="col-md-3 text-center mb-3">
                <div className="bg-white rounded-2xl p-3 shadow-sm h-100">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-white font-bold">4</span>
                  </div>
                  <h5>احفظ النتيجة</h5>
                  <p className="text-muted small">احفظ صورة للنموذج النهائي</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}