import React, { useState, useRef, useEffect } from 'react';
import * as THREE from 'three';

interface ImageTo3DConverterProps {
  onConversionComplete?: (modelData: any) => void;
}

export default function ImageTo3DConverter({ onConversionComplete }: ImageTo3DConverterProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isConverting, setIsConverting] = useState(false);
  const [conversionProgress, setConversionProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [modelUrl, setModelUrl] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const animationRef = useRef<number | null>(null);

  // تنظيف الذاكرة عند إلغاء المكون
  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (modelUrl) {
        URL.revokeObjectURL(modelUrl);
      }
    };
  }, [modelUrl]);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
        setModelUrl(null);
        setError(null);
        
        // تنظيف أي نموذج سابق
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
          animationRef.current = null;
        }
        if (rendererRef.current) {
          rendererRef.current.dispose();
          rendererRef.current = null;
        }
        sceneRef.current = null;
      };
      reader.readAsDataURL(file);
    }
  };

  const init3DScene = () => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf8f9fa);
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ 
      canvas: canvasRef.current,
      alpha: true,
      antialias: true
    });

    renderer.setSize(300, 300);
    renderer.setClearColor(0x000000, 0);

    // إضاءة
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(1, 1, 1).normalize();
    scene.add(directionalLight);

    const pointLight = new THREE.PointLight(0xffffff, 0.5);
    pointLight.position.set(-2, 2, 2);
    scene.add(pointLight);

    camera.position.z = 5;

    sceneRef.current = scene;
    rendererRef.current = renderer;

    return { scene, camera, renderer };
  };

  const create3DModel = (scene: THREE.Scene) => {
    // إنشاء مكعب مع تفاصيل أكثر
    const geometry = new THREE.BoxGeometry(2, 2, 2);
    
    // إنشاء مادة (material) مع لون بني جميل
    const material = new THREE.MeshPhongMaterial({ 
      color: 0x7B4F3F,
      shininess: 30,
      specular: 0x222222
    });
    
    const cube = new THREE.Mesh(geometry, material);
    scene.add(cube);

    // إضافة شبكة أرضية
    const gridHelper = new THREE.GridHelper(4, 10, 0x000000, 0x000000);
    (gridHelper.material as THREE.Material).opacity = 0.2;
    (gridHelper.material as THREE.Material).transparent = true;
    scene.add(gridHelper);

    return cube;
  };

  const animateModel = (scene: THREE.Scene, camera: THREE.PerspectiveCamera, renderer: THREE.WebGLRenderer, model: THREE.Mesh) => {
    const animate = () => {
      animationRef.current = requestAnimationFrame(animate);
      
      model.rotation.x += 0.01;
      model.rotation.y += 0.01;
      
      renderer.render(scene, camera);
    };
    
    animate();
  };

  const simulate3DConversion = async () => {
    if (!selectedImage) return;

    setIsConverting(true);
    setError(null);
    setConversionProgress(0);

    try {
      // محاكاة عملية التحويل
      for (let i = 0; i <= 100; i += 10) {
        setConversionProgress(i);
        await new Promise(resolve => setTimeout(resolve, 150));
      }

      // تهيئة المشهد 3D
      const { scene, camera, renderer } = init3DScene() || {};
      if (!scene || !camera || !renderer) {
        throw new Error('فشل في تهيئة المشهد 3D');
      }

      // إنشاء النموذج 3D
      const model = create3DModel(scene);
      
      // التحريك
      animateModel(scene, camera, renderer, model);

      // إنشاء رابط تحميل وهمي
      const mockModelUrl = URL.createObjectURL(new Blob(['3D Model Data'], { type: 'model/gltf' }));
      setModelUrl(mockModelUrl);

      if (onConversionComplete) {
        onConversionComplete({
          url: mockModelUrl,
          format: 'gltf',
          size: '1.8MB',
          vertices: '2.4K',
          triangles: '1.2K'
        });
      }

    } catch (err) {
      setError('فشل في تحويل الصورة إلى 3D');
      console.error('Conversion error:', err);
    } finally {
      setIsConverting(false);
      setConversionProgress(100);
    }
  };

  const handleDownload = () => {
    if (modelUrl) {
      const link = document.createElement('a');
      link.href = modelUrl;
      link.download = '3d-model.gltf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleReset = () => {
    setSelectedImage(null);
    setModelUrl(null);
    setError(null);
    
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
    if (rendererRef.current) {
      rendererRef.current.dispose();
      rendererRef.current = null;
    }
    sceneRef.current = null;

    // تنظيف حقل الإدخال
    const input = document.getElementById('3d-upload') as HTMLInputElement;
    if (input) input.value = '';
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
      <h3 className="text-xl font-bold text-darkBrown mb-4 text-center">
        <i className="bi bi-box-seam me-2"></i>
        محول 2D إلى 3D
      </h3>

      <div className="space-y-4">
        {/* تحميل الصورة */}
        <div className="border-2 border-dashed border-gray-300 rounded-2xl p-6 text-center hover:border-primary transition-colors">
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
            id="3d-upload"
            disabled={isConverting}
          />
          <label
            htmlFor="3d-upload"
            className={`cursor-pointer block ${isConverting ? 'opacity-50' : ''}`}
          >
            {selectedImage ? (
              <div className="space-y-3">
                <img
                  src={selectedImage}
                  alt="الصورة المختارة"
                  className="mx-auto rounded-lg shadow-md border"
                  style={{ maxHeight: '150px', maxWidth: '100%', objectFit: 'contain' }}
                />
                <p className="text-sm text-green-600">
                  <i className="bi bi-check-circle-fill me-2"></i>
                  جاهز للتحويل
                </p>
              </div>
            ) : (
              <div className="space-y-3 py-4">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
                  <i className="bi bi-image text-2xl text-gray-400"></i>
                </div>
                <div>
                  <p className="font-medium text-darkBrown">انقر لتحميل صورة المنتج</p>
                  <p className="text-sm text-gray-500">JPG, PNG - دقة واضحة</p>
                </div>
              </div>
            )}
          </label>
        </div>

        {/* زر التحويل */}
        {selectedImage && !isConverting && !modelUrl && (
          <button
            onClick={simulate3DConversion}
            className="w-full bg-gradient-to-r from-darkBrown to-primary text-white py-3 px-6 rounded-xl font-semibold hover:from-primary hover:to-brown transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            disabled={isConverting}
          >
            <i className="bi bi-magic me-2"></i>
            تحويل إلى 3D
          </button>
        )}

        {/* شريط التقدم */}
        {isConverting && (
          <div className="space-y-3 p-4 bg-gray-50 rounded-xl">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-darkBrown">جاري إنشاء النموذج 3D...</span>
              <span className="text-sm text-gray-500">{conversionProgress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-300"
                style={{ width: `${conversionProgress}%` }}
              ></div>
            </div>
            <p className="text-xs text-gray-500 text-center">
              {conversionProgress < 50 ? 'جاري معالجة الصورة...' : 
               conversionProgress < 80 ? 'جاري إنشاء النموذج...' : 
               'جاري إضافة التفاصيل...'}
            </p>
          </div>
        )}

        {/* معاينة 3D */}
        {(selectedImage || modelUrl) && (
          <div className="space-y-4">
            <div className="text-center">
              <h4 className="font-semibold text-darkBrown mb-3">المعاينة ثلاثية الأبعاد</h4>
              <div className="border-2 border-dashed border-gray-300 rounded-2xl p-4 bg-gray-50 min-h-[300px] flex items-center justify-center">
                <canvas
                  ref={canvasRef}
                  className="mx-auto rounded-lg shadow-inner"
                  style={{ 
                    width: '280px', 
                    height: '280px', 
                    background: 'transparent',
                    cursor: 'grab'
                  }}
                  onMouseDown={() => {
                    if (canvasRef.current) {
                      canvasRef.current.style.cursor = 'grabbing';
                    }
                  }}
                  onMouseUp={() => {
                    if (canvasRef.current) {
                      canvasRef.current.style.cursor = 'grab';
                    }
                  }}
                />
                {!modelUrl && !isConverting && (
                  <div className="absolute text-center">
                    <i className="bi bi-box-seam text-4xl text-gray-300 mb-2"></i>
                    <p className="text-gray-400">سيظهر النموذج 3D هنا</p>
                  </div>
                )}
              </div>
            </div>

            {modelUrl && (
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={handleDownload}
                  className="bg-green-600 text-white py-2 px-4 rounded-xl font-medium hover:bg-green-700 transition-colors flex items-center justify-center"
                >
                  <i className="bi bi-download me-2"></i>
                  تحميل النموذج
                </button>
                <button
                  onClick={handleReset}
                  className="bg-gray-200 text-darkBrown py-2 px-4 rounded-xl font-medium hover:bg-gray-300 transition-colors flex items-center justify-center"
                >
                  <i className="bi bi-arrow-repeat me-2"></i>
                </button>
              </div>
            )}
          </div>
        )}

        {/* رسائل الخطأ */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <div className="flex items-center">
              <i className="bi bi-exclamation-triangle-fill text-red-500 me-2"></i>
              <span className="text-red-700">{error}</span>
            </div>
          </div>
        )}

        {/* معلومات */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <h4 className="font-semibold text-blue-900 mb-2 flex items-center">
            <i className="bi bi-info-circle-fill me-2"></i>
            نصائح للتحويل الأمثل
          </h4>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• استخدم صوراً ذات خلفية موحدة</li>
            <li>• تأكد من إضاءة جيدة على المنتج</li>
            <li>• الصور الأمامية تعطي نتائج أفضل</li>
            <li>• تجنب الصور المشوشة أو المظلمة</li>
          </ul>
        </div>
      </div>
    </div>
  );
}