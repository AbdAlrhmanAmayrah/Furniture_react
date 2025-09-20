import ImageTo3DConverter from '../../components/ImageTo3DConverter';

// داخل المكون، أضف هذا بعد حقل الصورة:
<div className="col-12 mt-4">
  <ImageTo3DConverter 
    onConversionComplete={(modelData) => {
      console.log('تم تحويل النموذج:', modelData);
      // هنا يمكنك حفظ رابط النموذج 3D مع المنتج
    }}
  />
</div>