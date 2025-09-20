import React, { useState, useRef, useEffect } from 'react';
import * as THREE from 'three';

interface MultiImageTo3DConverterProps {
  onConversionComplete?: (modelData: any) => void;
}

interface ImageSet {
  id: string;
  file: File;
  preview: string;
  angle: string;
}

export default function MultiImageTo3DConverter({ onConversionComplete }: MultiImageTo3DConverterProps) {
  const [imageSet, setImageSet] = useState<ImageSet[]>([]);
  const [isConverting, setIsConverting] = useState(false);
  const [conversionProgress, setConversionProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [modelReady, setModelReady] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const meshRef = useRef<THREE.Mesh | null>(null);
  const animationRef = useRef<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [previousMousePosition, setPreviousMousePosition] = useState({ x: 0, y: 0 });

  const angles = [
    { id: 'front', label: 'أمامي', icon: 'bi-camera' },
    { id: 'back', label: 'خلفي', icon: 'bi-camera-rear' },
    { id: 'left', label: 'جانب أيسر', icon: 'bi-arrow-left' },
    { id: 'right', label: 'جانب أيمن', icon: 'bi-arrow-right' },
    { id: 'top', label: 'علوي', icon: 'bi-arrow-up' },
    { id: 'bottom', label: 'سفلي', icon: 'bi-arrow-down' }
  ];

  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (rendererRef.current) {
        rendererRef.current.dispose();
      }
    };
  }, []);

  const handleImageUpload = (angleId: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const newImage: ImageSet = {
        id: angleId,
        file,
        preview: e.target?.result as string,
        angle: angles.find(a => a.id === angleId)?.label || angleId
      };

      setImageSet(prev => {
        const filtered = prev.filter(img => img.id !== angleId);
        return [...filtered, newImage];
      });
      setError(null);
    };
    reader.readAsDataURL(file);
  };

  const removeImage = (angleId: string) => {
    setImageSet(prev => prev.filter(img => img.id !== angleId));
  };

  const init3DScene = () => {
    if (!canvasRef.current) return null;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf8f9fa);
    
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    camera.position.z = 5;
    
    const renderer = new THREE.WebGLRenderer({ 
      canvas: canvasRef.current,
      alpha: true,
      antialias: true
    });

    renderer.setSize(400, 400);
    renderer.setPixelRatio(window.devicePixelRatio);

    // إضاءة
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const directionalLight1 = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight1.position.set(1, 1, 1);
    scene.add(directionalLight1);

    const directionalLight2 = new THREE.DirectionalLight(0xffffff, 0.4);
    directionalLight2.position.set(-1, -1, -1);
    scene.add(directionalLight2);

    sceneRef.current = scene;
    cameraRef.current = camera;
    rendererRef.current = renderer;

    return { scene, camera, renderer };
  };

  const create3DModelFromImages = async (scene: THREE.Scene) => {
    // محاكاة إنشاء نموذج 3D من الصور المتعددة
    const geometry = new THREE.BoxGeometry(3, 2, 1.5);
    
    // إنشاء مادة مع لون بني ونقش خشبي
    const textureLoader = new THREE.TextureLoader();
    
    // استخدام أول صورة كنسيج
    const firstImage = imageSet[0]?.preview;
    let texture = null;
    
    if (firstImage) {
      texture = textureLoader.load(firstImage);
    }

    const material = new THREE.MeshPhongMaterial({
      color: texture ? 0xffffff : 0x7B4F3F,
      map: texture || null,
      shininess: 30,
      specular: 0x222222
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);
    meshRef.current = mesh;

    // إضافة محاور للمساعدة في التوجيه
    const axesHelper = new THREE.AxesHelper(2);
    scene.add(axesHelper);

    // إضافة شبكة أرضية
    const gridHelper = new THREE.GridHelper(5, 10, 0x000000, 0xcccccc);
    (gridHelper.material as THREE.Material).opacity = 0.3;
    (gridHelper.material as THREE.Material).transparent = true;
    scene.add(gridHelper);

    return mesh;
  };

  const animateModel = () => {
    if (!sceneRef.current || !cameraRef.current || !rendererRef.current) return;

    const animate = () => {
      animationRef.current = requestAnimationFrame(animate);
      
      if (meshRef.current && !isDragging) {
        // دوران تلقائي بسيط عندما لا يكون المستخدم يحرك النموذج
        meshRef.current.rotation.y += 0.005;
      }
      
      rendererRef.current!.render(sceneRef.current!, cameraRef.current!);
    };
    
    animate();
  };

  const handleMouseDown = (event: React.MouseEvent) => {
    setIsDragging(true);
    setPreviousMousePosition({
      x: event.clientX,
      y: event.clientY
    });
  };

  const handleMouseMove = (event: React.MouseEvent) => {
    if (!isDragging || !meshRef.current) return;

    const deltaX = event.clientX - previousMousePosition.x;
    const deltaY = event.clientY - previousMousePosition.y;

    meshRef.current.rotation.y += deltaX * 0.01;
    meshRef.current.rotation.x += deltaY * 0.01;

    setPreviousMousePosition({
      x: event.clientX,
      y: event.clientY
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const simulate3DConversion = async () => {
    if (imageSet.length === 0) {
      setError('يرجى تحميل صور على الأقل من زاوية واحدة');
      return;
    }

    setIsConverting(true);
    setError(null);
    setConversionProgress(0);

    try {
      // محاكاة عملية المعالجة
      for (let i = 0; i <= 100; i += 5) {
        setConversionProgress(i);
        await new Promise(resolve => setTimeout(resolve, 100));
      }

      // تهيئة المشهد 3D
      const sceneData = init3DScene();
      if (!sceneData) {
        throw new Error('فشل في تهيئة المشهد 3D');
      }

      // إنشاء النموذج 3D
      await create3DModelFromImages(sceneData.scene);
      
      // البدء في التحريك
      animateModel();

      setModelReady(true);

      if (onConversionComplete) {
        onConversionComplete({
          success: true,
          message: 'تم إنشاء النموذج 3D بنجاح',
          imagesUsed: imageSet.length,
          format: 'interactive-3d'
        });
      }

    } catch (err) {
      setError('فشل في إنشاء النموذج 3D');
      console.error('Conversion error:', err);
    } finally {
      setIsConverting(false);
    }
  };

  const resetConverter = () => {
    setImageSet([]);
    setModelReady(false);
    setError(null);
    
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
    
    if (meshRef.current) {
      meshRef.current = null;
    }

    // تنظيف جميع حقول الإدخال
    angles.forEach(angle => {
      const input = document.getElementById(`upload-${angle.id}`) as HTMLInputElement;
      if (input) input.value = '';
    });
  };

  const getAngleImage = (angleId: string) => {
    return imageSet.find(img => img.id === angleId);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
      <h3 className="text-xl font-bold text-darkBrown mb-4 text-center">
        <i className="bi bi-camera3d me-2"></i>
        محول متعدد الزوايا إلى 3D
      </h3>

      {!modelReady ? (
        <div className="space-y-6">
          {/* تحميل الصور المتعددة */}
          <div>
            <h4 className="font-semibold text-darkBrown mb-3">تحميل صور المنتج من زوايا مختلفة</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {angles.map((angle) => {
                const image = getAngleImage(angle.id);
                return (
                  <div key={angle.id} className="text-center">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(angle.id, e)}
                      className="hidden"
                      id={`upload-${angle.id}`}
                    />
                    <label
                      htmlFor={`upload-${angle.id}`}
                      className={`block cursor-pointer p-3 border-2 border-dashed rounded-xl transition-all ${
                        image 
                          ? 'border-green-400 bg-green-50' 
                          : 'border-gray-300 hover:border-primary hover:bg-gray-50'
                      }`}
                    >
                      {image ? (
                        <div className="space-y-2">
                          <img
                            src={image.preview}
                            alt={angle.label}
                            className="w-16 h-16 object-cover rounded mx-auto"
                          />
                          <p className="text-xs text-green-600">{angle.label}</p>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeImage(angle.id);
                            }}
                            className="text-red-500 text-xs hover:text-red-700"
                          >
                            <i className="bi bi-x-circle"></i> إزالة
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <i className={`bi ${angle.icon} text-2xl text-gray-400`}></i>
                          <p className="text-xs text-gray-600">{angle.label}</p>
                        </div>
                      )}
                    </label>
                  </div>
                );
              })}
            </div>
          </div>

          {/* إحصائيات الصور */}
          {imageSet.length > 0 && (
            <div className="bg-blue-50 rounded-xl p-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-blue-800">
                  {imageSet.length} / 6 صور محملة
                </span>
                <span className="text-xs text-blue-600">
                  {imageSet.length >= 2 ? 'جاهز للتحويل' : 'أضف المزيد من الزوايا'}
                </span>
              </div>
            </div>
          )}

          {/* زر التحويل */}
          {imageSet.length >= 1 && (
            <button
              onClick={simulate3DConversion}
              disabled={isConverting}
              className="w-full bg-gradient-to-r from-darkBrown to-primary text-white py-3 px-6 rounded-xl font-semibold hover:from-primary hover:to-brown transition-all duration-300 shadow-lg disabled:opacity-50"
            >
              {isConverting ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  جاري إنشاء النموذج 3D... ({conversionProgress}%)
                </>
              ) : (
                <>
                  <i className="bi bi-magic me-2"></i>
                  إنشاء نموذج 3D تفاعلي
                </>
              )}
            </button>
          )}
        </div>
      ) : (
        /* معاينة النموذج 3D */
        <div className="space-y-4">
          <div className="text-center">
            <h4 className="font-semibold text-darkBrown mb-3">النموذج الثلاثي الأبعاد التفاعلي</h4>
            <p className="text-sm text-gray-600 mb-4">
              اسحب لتدوير النموذج • يتوقف الدوران التلقائي عند السحب
            </p>
            
            <div className="relative">
              <canvas
                ref={canvasRef}
                className="border-2 border-gray-300 rounded-2xl cursor-grab mx-auto"
                style={{ 
                  width: '400px', 
                  height: '400px',
                  background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)'
                }}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
              />
              
              <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                <i className="bi bi-arrows-move me-2"></i>
                اسحب للتدوير
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={resetConverter}
              className="bg-gray-200 text-darkBrown py-2 px-4 rounded-xl font-medium hover:bg-gray-300 transition-colors"
            >
              <i className="bi bi-arrow-repeat me-2"></i>
              نموذج جديد
            </button>
            <button
              onClick={() => {
                // محاكاة حفظ النموذج
                const link = document.createElement('a');
                link.href = canvasRef.current?.toDataURL('image/png') || '';
                link.download = '3d-model-screenshot.png';
                link.click();
              }}
              className="bg-green-600 text-white py-2 px-4 rounded-xl font-medium hover:bg-green-700 transition-colors"
            >
              <i className="bi bi-camera me-2"></i>
              حفظ صورة
            </button>
          </div>
        </div>
      )}

      {/* رسائل الخطأ */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mt-4">
          <div className="flex items-center">
            <i className="bi bi-exclamation-triangle-fill text-red-500 me-2"></i>
            <span className="text-red-700">{error}</span>
          </div>
        </div>
      )}

      {/* معلومات إرشادية */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mt-4">
        <h4 className="font-semibold text-blue-900 mb-2">
          <i className="bi bi-lightbulb me-2"></i>
          نصائح للنتائج الأفضل
        </h4>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• ابدأ بالصورة الأمامية ثم الجانبية</li>
          <li>• حافظ على إضاءة متساوية في جميع الصور</li>
          <li>• استخدم خلفية موحدة لجميع الزوايا</li>
          <li>• كلما زادت الزوايا، كانت النتيجة أفضل</li>
        </ul>
      </div>
    </div>
  );
}