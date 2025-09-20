import Navbar from '../components/Navbar'
import heroImg from '../assets/furniture.jpg'
import "@google/model-viewer";
import entranceVideo from '../assets/entrance.mp4';
import { useCart } from '../context/CartContext'
import { useNavigate } from 'react-router-dom'
import { useRef, useState } from 'react';

const categories = [
  { 
    id: 'c1', 
    name: 'غرف معيشة', 
    icon: 'bi-sofa',
    image: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=400&h=300&fit=crop',
    description: 'كنب ومقاعد مريحة لغرف المعيشة'
  },
  { 
    id: 'c2', 
    name: 'غرف نوم', 
    icon: 'bi-moon',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&h=300&fit=crop',
    description: 'أسرة وخزانات ملابس أنيقة'
  },
  { 
    id: 'c3', 
    name: 'طاولات وكراسي', 
    icon: 'bi-table',
    image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=300&fit=crop',
    description: 'طاولات طعام وكراسي مريحة'
  },
  { 
    id: 'c4', 
    name: 'تخزين وخزائن', 
    icon: 'bi-boxes',
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=400&h=300&fit=crop',
    description: 'خزائن وأنظمة تخزين ذكية'
  }
]

const products = [
  { 
    id: 'p1', 
    name: 'كنبة قماش فاخرة', 
    price: 1499, 
    image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=400&h=300&fit=crop',
    model: 'https://modelviewer.dev/shared-assets/models/Astronaut.glb',
    category: 'غرف معيشة',
    rating: 4.8
  },
  { 
    id: 'p2', 
    name: 'طاولة قهوة خشب طبيعي', 
    price: 399, 
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop',
    model: 'https://modelviewer.dev/shared-assets/models/RobotExpressive.glb',
    category: 'طاولات وكراسي',
    rating: 4.5
  },
  { 
    id: 'p3', 
    name: 'سرير مودرن مع تخزين', 
    price: 1899, 
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&h=300&fit=crop',
    model: 'https://modelviewer.dev/shared-assets/models/ShopifyShoe.glb',
    category: 'غرف نوم',
    rating: 4.9
  },
  { 
    id: 'p4', 
    name: 'خزانة ملابس كبيرة', 
    price: 1299, 
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=400&h=300&fit=crop',
    model: 'https://modelviewer.dev/shared-assets/models/Astronaut.glb',
    category: 'تخزين وخزائن',
    rating: 4.7
  },
  { 
    id: 'p5', 
    name: 'كنبة ركنية فاخرة', 
    price: 2199, 
    image: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=400&h=300&fit=crop',
    model: 'https://modelviewer.dev/shared-assets/models/RobotExpressive.glb',
    category: 'غرف معيشة',
    rating: 4.6
  },
  { 
    id: 'p6', 
    name: 'طاولة طعام خشبية', 
    price: 899, 
    image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=300&fit=crop',
    model: 'https://modelviewer.dev/shared-assets/models/ShopifyShoe.glb',
    category: 'طاولات وكراسي',
    rating: 4.4
  }
]

export default function Home() {
  const { addItem } = useCart()
  const navigate = useNavigate()
  const [arProduct, setArProduct] = useState<string | null>(null);
  const [visibleProducts, setVisibleProducts] = useState(6);
  const modelViewerRef = useRef<HTMLDivElement>(null);

  function add(p: typeof products[number]) {
    addItem({ id: p.id, name: p.name, price: p.price, image: p.image }, 1)
  }

  const selectedProduct = products.find(p => p.id === arProduct);

  const loadMoreProducts = () => {
    setVisibleProducts(prev => prev + 3);
  }

  return (
    <div dir="rtl">
      {/* Hero Section */}
      <section className="py-5 bg-light border-bottom position-relative overflow-hidden">
        <div className="container position-relative z-2">
          <div className="row align-items-center g-4">
            <div className="col-12 col-lg-6">
              <h1 className="display-5 fw-bold mb-3" style={{ color: 'var(--color-dark-brown)' }}>
                أثاث أنيق، راحة تدوم
              </h1>
              <p className="text-muted mb-4 fs-5">
                اكتشف مجموعتنا المختارة من الأثاث العصري المصمم ليمنح منزلك دفئاً وأناقة. جودة عالية وتصاميم عصرية.
              </p>
              <div className="d-flex gap-3 flex-wrap">
                <a href="#featured" className="btn btn-primary btn-lg px-4 py-3 fw-semibold">
                  <i className="bi bi-cart3 me-2"></i>
                  تسوّق الآن
                </a>
                <a href="#categories" className="btn btn-outline-primary btn-lg px-4 py-3 fw-semibold">
                  <i className="bi bi-grid me-2"></i>
                  استكشف الأقسام
                </a>
              </div>
            </div>
            <div className="col-12 col-lg-6">
              <div className="ratio ratio-16x9 rounded-4 shadow-lg overflow-hidden" style={{ minHeight: 280 }}>
                <video 
                  src={entranceVideo} 
                  autoPlay 
                  loop 
                  muted 
                  playsInline 
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'cover', 
                    borderRadius: '1.5rem',
                    transform: 'scale(1.05)'
                  }} 
                />
              </div>
            </div>
          </div>
        </div>
        <div className="position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-5 z-1"></div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="py-5 bg-white">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="h1 fw-bold mb-3" style={{ color: 'var(--color-dark-brown)' }}>
              الأقسام
            </h2>
            <p className="text-muted fs-5">
              اكتشف مجموعتنا المتنوعة من الأثاث المنزلي
            </p>
          </div>
          
          <div className="row g-4">
            {categories.map((category) => (
              <div className="col-12 col-md-6 col-lg-3" key={category.id}>
                <div className="card border-0 shadow-sm h-100 transition-all hover-lift">
                  <div className="position-relative overflow-hidden">
                    <img 
                      src={category.image} 
                      alt={category.name}
                      className="card-img-top" 
                      style={{ height: 200, objectFit: 'cover' }}
                    />
                    <div className="position-absolute top-0 end-0 m-3">
                      <div className="bg-primary text-white rounded-circle p-2" style={{ width: 50, height: 50 }}>
                        <i className={`bi ${category.icon} fs-4`}></i>
                      </div>
                    </div>
                  </div>
                  <div className="card-body text-center py-4">
                    <h3 className="h5 fw-bold mb-2" style={{ color: 'var(--color-dark-brown)' }}>
                      {category.name}
                    </h3>
                    <p className="text-muted small mb-3">
                      {category.description}
                    </p>
                    <a 
                      href="#" 
                      className="btn btn-outline-primary btn-sm"
                      style={{ color: 'var(--color-brown)', borderColor: 'var(--color-brown)' }}
                    >
                      عرض المنتجات
                      <i className="bi bi-arrow-left ms-2"></i>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section id="featured" className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="h1 fw-bold mb-3" style={{ color: 'var(--color-dark-brown)' }}>
              منتجات مختارة
            </h2>
            <p className="text-muted fs-5">
              اكتشف أفضل منتجاتنا المميزة
            </p>
          </div>

          <div className="row g-4">
            {products.slice(0, visibleProducts).map((product) => (
              <div className="col-12 col-md-6 col-lg-4" key={product.id}>
                <div className="card h-100 border-0 shadow-sm transition-all hover-lift">
                  <div className="position-relative overflow-hidden">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="card-img-top" 
                      style={{ height: 250, objectFit: 'cover' }}
                    />
                    <div className="position-absolute top-0 start-0 m-3">
                      <span className="badge bg-primary px-3 py-2">
                        {product.category}
                      </span>
                    </div>
                    <div className="position-absolute top-0 end-0 m-3">
                      <button 
                        type="button" 
                        className="btn btn-light btn-sm border-0 rounded-circle"
                        title="تجربة المنتج في الواقع المعزز"
                        onClick={() => setArProduct(product.id)}
                        style={{ width: 40, height: 40 }}
                      >
                        <i className="bi bi-camera-fill" style={{ color: 'var(--color-gold-accent)' }}></i>
                      </button>
                    </div>
                  </div>
                  
                  <div className="card-body d-flex flex-column">
                    <div className="d-flex align-items-center justify-content-between mb-2">
                      <h3 className="h6 fw-bold mb-0 flex-grow-1 me-3">
                        {product.name}
                      </h3>
                      <div className="d-flex align-items-center">
                        <i className="bi bi-star-fill text-warning me-1 small"></i>
                        <span className="text-muted small">{product.rating}</span>
                      </div>
                    </div>
                    
                    <div className="text-primary fw-bold fs-5 mb-3" style={{ color: 'var(--color-brown)' }}>
                      {product.price.toLocaleString()} ₪
                    </div>
                    
                    <div className="mt-auto d-grid gap-2">
                      <button 
                        className="btn btn-outline-primary d-flex align-items-center justify-content-center"
                        style={{ color: 'var(--color-brown)', borderColor: 'var(--color-brown)' }}
                        onClick={() => add(product)}
                      >
                        <i className="bi bi-cart-plus me-2"></i>
                        أضف للسلة
                      </button>
                      <button 
                        className="btn btn-primary d-flex align-items-center justify-content-center"
                        style={{ backgroundColor: 'var(--color-brown)', borderColor: 'var(--color-brown)' }}
                        onClick={() => { add(product); navigate('/checkout') }}
                      >
                        <i className="bi bi-lightning-fill me-2"></i>
                        اشتري الآن
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {visibleProducts < products.length && (
            <div className="text-center mt-5">
              <button 
                className="btn btn-outline-primary px-5 py-3"
                style={{ color: 'var(--color-brown)', borderColor: 'var(--color-brown)' }}
                onClick={loadMoreProducts}
              >
                <i className="bi bi-arrow-down-circle me-2"></i>
                عرض المزيد من المنتجات
              </button>
            </div>
          )}
        </div>
      </section>

      {/* AR Modal */}
      {arProduct && selectedProduct && (
        <div className="modal fade show" style={{ display: 'block', background: 'rgba(0,0,0,0.8)' }} tabIndex={-1}>
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content" style={{ borderRadius: 16, overflow: 'hidden' }}>
              <div className="modal-header" style={{ background: 'var(--color-dark-brown)' }}>
                <h5 className="modal-title text-offWhite">
                  <i className="bi bi-camera-vr me-2"></i>
                  تجربة المنتج في الواقع المعزز - {selectedProduct.name}
                </h5>
                <button 
                  type="button" 
                  className="btn-close btn-close-white" 
                  onClick={() => setArProduct(null)}
                ></button>
              </div>
              <div className="modal-body text-center p-0" style={{ background: 'var(--color-cream)' }}>
                <div
                  ref={modelViewerRef}
                  style={{ width: '100%', height: '400px' }}
                  dangerouslySetInnerHTML={{
                    __html: `
                      <model-viewer 
                        alt="${selectedProduct.name}" 
                        src="${selectedProduct.model}" 
                        ar 
                        ar-modes="webxr scene-viewer quick-look"
                        environment-image="https://modelviewer.dev/shared-assets/environments/moon_1k.hdr"
                        poster="${selectedProduct.image}"
                        shadow-intensity="1" 
                        camera-controls 
                        touch-action="pan-y"
                        auto-rotate
                        auto-rotate-delay="3000"
                        style="width: 100%; height: 400px; background-color: #f8f9fa;">
                      </model-viewer>
                    `
                  }}
                />
                <div className="p-3 bg-light">
                  <small className="text-muted">
                    <i className="bi bi-info-circle me-1"></i>
                    استخدم الماوس أو اللمس للتحكم في العرض • اضغط على أيقونة AR لتجربة الواقع المعزز
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .hover-lift {
          transition: all 0.3s ease;
        }
        .hover-lift:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.15) !important;
        }
        .transition-all {
          transition: all 0.3s ease;
        }
        .btn {
          transition: all 0.3s ease;
        }
        .btn:hover {
          transform: translateY(-2px);
        }
      `}</style>
    </div>
  )
}