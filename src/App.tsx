import {useState, useMemo, useEffect} from 'react';
import {
  Search,
  Plus,
  Minus,
  ShoppingBag,
  Truck,
  ShieldCheck,
  Banknote,
  Sparkles,
  LayoutGrid,
  List,
  ArrowUpLeft,
  Phone,
  MapPin,
  Clock,
  Check,
} from 'lucide-react';
import {
  PRODUCTS,
  CATEGORIES,
  DEPARTMENT_SHOWCASE,
  HERO_IMAGE,
  formatEGP,
  type Product,
  type ProductCategory,
  type CartItem,
} from './data/products';
import {Header} from './components/Header';
import {ProductVisual} from './components/ProductVisual';
import {ProductModal} from './components/ProductModal';
import {CartDrawer} from './components/CartDrawer';

const CART_STORAGE_KEY = 'albayt_alhadith_cart_v1';

type SortOption = 'featured' | 'price-asc' | 'price-desc';
type ViewMode = 'grid' | 'list';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved) as CartItem[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [selectedCategory, setSelectedCategory] = useState<'الكل' | ProductCategory>('الكل');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedPhone, setCopiedPhone] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const totalCartItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'الكل' || product.category === selectedCategory;
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.brand.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.size.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return [...list].sort((a, b) => a.featuredRank - b.featuredRank);
  }, [selectedCategory, searchQuery, sortBy]);

  const getProductCartQuantity = (productId: string) => {
    return cart.find((item) => item.product.id === productId)?.quantity ?? 0;
  };

  const handleAddToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? {...item, quantity: item.quantity + quantity}
            : item
        );
      }
      return [...prev, {product, quantity}];
    });
    setToastMessage(`تمت إضافة "${product.name}" إلى السلة`);
  };

  const handleUpdateQuantity = (productId: string, nextQuantity: number) => {
    if (nextQuantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? {...item, quantity: nextQuantity} : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleSelectDepartment = (category: ProductCategory) => {
    setSelectedCategory(category);
    const el = document.getElementById('products');
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText('01001234567');
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      setCopiedPhone(false);
    }
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAFBFD] text-[#111827]">
      <Header cartCount={totalCartItems} onOpenCart={() => setCartOpen(true)} />

      <main className="flex-1">
        {/* Section 1: Storefront Hero */}
        <section className="border-b border-[#E2E6EC] bg-white">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 lg:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Text Column */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs font-medium text-[#525C6A] mb-3">
                  أدوات منزلية · مفروشات · أجهزة كهربائية · معطرات ومنظفات
                </p>

                <h1
                  className="font-display font-bold text-[#111827] leading-[1.2] mb-4"
                  style={{
                    fontSize: 'clamp(1.9rem, 3.6vw, 3rem)',
                    textWrap: 'balance',
                  }}
                >
                  كل مستلزمات بيتك العصري في مكان واحد وبأسعار واضحة
                </h1>

                <p className="text-base text-[#525C6A] leading-relaxed max-w-xl mb-7">
                  تشكيلة مختارة من الأدوات المنزلية والمفروشات القطنية والأجهزة الكهربائية، مع
                  أفضل أسعار معطرات روزيرا وفريدة ومنظفات المنزل الأساسية مع التوصيل حتى باب
                  البيت.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="#products"
                    className="inline-flex items-center justify-center gap-2 bg-[#0F5E59] hover:bg-[#0B4A46] text-white text-sm font-semibold px-6 py-3.5 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <span>تصفح المنتجات والأسعار</span>
                    <ArrowUpLeft className="w-4 h-4" />
                  </a>
                  <a
                    href="#departments"
                    className="inline-flex items-center justify-center text-sm font-medium text-[#111827] hover:text-[#0F5E59] px-4 py-3 transition-colors whitespace-nowrap"
                  >
                    استعرض الأقسام الرئيسية
                  </a>
                </div>
              </div>

              {/* Hero Media Column */}
              <div className="lg:col-span-6">
                <div className="w-full h-full min-h-[260px] aspect-[16/10] lg:aspect-auto rounded-xl overflow-hidden border border-[#E2E6EC] bg-[#EEF1F4]">
                  {!heroImgError ? (
                    <img
                      src={HERO_IMAGE}
                      alt="معرض البيت الحديث للأدوات المنزلية والمفروشات والأجهزة الكهربائية"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EEF1F4] to-[#E2E8F0]">
                      <Sparkles className="w-10 h-10 text-[#0F5E59] mb-2" strokeWidth={1.5} />
                      <span className="font-display text-base font-semibold text-[#111827]">
                        البيت الحديث
                      </span>
                      <span className="text-xs text-[#525C6A] mt-1">
                        أدوات منزلية · مفروشات · أجهزة كهربائية
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Full-width 4-column Store Promise Strip below Hero Split */}
            <div className="mt-10 pt-8 border-t border-[#E2E6EC] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="flex items-start gap-3">
                <Banknote className="w-5 h-5 text-[#0F5E59] shrink-0 mt-0.5" strokeWidth={1.7} />
                <div>
                  <h2 className="text-sm font-semibold text-[#111827]">الدفع عند الاستلام</h2>
                  <p className="text-xs text-[#525C6A] mt-0.5">
                    عاين طلبك عند المندوب قبل الدفع
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Truck className="w-5 h-5 text-[#0F5E59] shrink-0 mt-0.5" strokeWidth={1.7} />
                <div>
                  <h2 className="text-sm font-semibold text-[#111827]">شحن مجاني فوق 500 جنيه</h2>
                  <p className="text-xs text-[#525C6A] mt-0.5">
                    توصيل سريع للقاهرة والجيزة والمحافظات
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#0F5E59] shrink-0 mt-0.5" strokeWidth={1.7} />
                <div>
                  <h2 className="text-sm font-semibold text-[#111827]">منتجات أصلية مضمونة</h2>
                  <p className="text-xs text-[#525C6A] mt-0.5">
                    روزيرا وفريدة ودوفتيل وأجهزة بضمان
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-[#0F5E59] shrink-0 mt-0.5" strokeWidth={1.7} />
                <div>
                  <h2 className="text-sm font-semibold text-[#111827]">أسعار اقتصادية مباشرة</h2>
                  <p className="text-xs text-[#525C6A] mt-0.5">
                    توفير حقيقي في العبوات العائلية والمنزلية
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Featured Products & Interactive Catalog */}
        <section id="products" className="py-12 lg:py-16">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
              <div>
                <p className="text-xs font-medium text-[#0F5E59] mb-1.5">قائمة المنتجات والأسعار</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111827]">
                  تشكيلة المتجر الكاملة
                </h2>
              </div>

              <p className="text-sm text-[#525C6A] tabular-nums">
                عرض {filteredProducts.length} من أصل {PRODUCTS.length} منتج
              </p>
            </div>

            {/* Catalog Toolbar: Search, Category Filters, Sort & View Mode */}
            <div className="bg-white border border-[#E2E6EC] rounded-xl p-4 mb-8 space-y-4">
              <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
                {/* Search input */}
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-[#6B7280] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="ابحث عن منتج (مثال: روزيرا، فريدة، جيك، صابون، فواحة)..."
                    aria-label="ابحث في المنتجات"
                    className="w-full h-11 pr-10 pl-4 text-sm bg-[#FAFBFD] border border-[#D1D5DB] rounded-lg focus:outline-none focus:border-[#0F5E59]"
                  />
                </div>

                {/* Sort + View Toggle */}
                <div className="flex items-center gap-3">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    aria-label="ترتيب المنتجات"
                    className="h-11 px-3.5 text-sm bg-[#FAFBFD] border border-[#D1D5DB] rounded-lg text-[#111827] focus:outline-none focus:border-[#0F5E59] cursor-pointer"
                  >
                    <option value="featured">الترتيب: المنتجات المميزة</option>
                    <option value="price-asc">السعر: من الأقل للأعلى</option>
                    <option value="price-desc">السعر: من الأعلى للأقل</option>
                  </select>

                  <div
                    className="inline-flex items-center p-1 bg-[#F2F4F7] rounded-lg border border-[#E2E6EC]"
                    role="group"
                    aria-label="طريقة العرض"
                  >
                    <button
                      type="button"
                      onClick={() => setViewMode('grid')}
                      className={`h-9 px-3 rounded-md inline-flex items-center gap-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        viewMode === 'grid'
                          ? 'bg-white text-[#111827] shadow-xs'
                          : 'text-[#525C6A] hover:text-[#111827]'
                      }`}
                      aria-pressed={viewMode === 'grid'}
                    >
                      <LayoutGrid className="w-3.5 h-3.5" />
                      <span>بطاقات</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('list')}
                      className={`h-9 px-3 rounded-md inline-flex items-center gap-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        viewMode === 'list'
                          ? 'bg-white text-[#111827] shadow-xs'
                          : 'text-[#525C6A] hover:text-[#111827]'
                      }`}
                      aria-pressed={viewMode === 'list'}
                    >
                      <List className="w-3.5 h-3.5" />
                      <span>قائمة أسعار</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Category Filter Tabs */}
              <div
                className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1"
                role="tablist"
                aria-label="تصنيف المنتجات"
              >
                {CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#0F5E59] text-white'
                          : 'bg-[#F2F4F7] text-[#374151] hover:bg-[#E5E7EB] hover:text-[#111827]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Empty Search State */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white border border-[#E2E6EC] rounded-xl p-12 text-center">
                <p className="font-display text-lg font-semibold text-[#111827] mb-2">
                  لم يتم العثور على منتجات مطابقة
                </p>
                <p className="text-sm text-[#525C6A] mb-5">
                  جرب البحث بكلمة أخرى أو عرض جميع الأقسام.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('الكل');
                    setSearchQuery('');
                  }}
                  className="px-5 py-2.5 bg-[#0F5E59] text-white text-sm font-medium rounded-lg hover:bg-[#0B4A46] transition-colors cursor-pointer"
                >
                  عرض جميع المنتجات
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              /* 3-Column Uniform Product Grid */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => {
                  const qtyInCart = getProductCartQuantity(product.id);
                  return (
                    <article
                      key={product.id}
                      className="group bg-white border border-[#E2E6EC] rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveProduct(product)}
                        className="text-right focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0F5E59] cursor-pointer"
                        aria-label={`عرض تفاصيل ${product.name}`}
                      >
                        <ProductVisual product={product} />
                      </button>

                      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                        <div>
                          {/* Clean unboxed metadata with separator */}
                          <div className="flex items-center gap-1.5 text-xs text-[#525C6A] mb-1.5">
                            <span>{product.category}</span>
                            <span aria-hidden="true">·</span>
                            <span>{product.size}</span>
                          </div>

                          <button
                            type="button"
                            onClick={() => setActiveProduct(product)}
                            className="text-right w-full cursor-pointer"
                          >
                            <h3 className="text-base font-semibold text-[#111827] group-hover:text-[#0F5E59] transition-colors leading-snug">
                              {product.name}
                            </h3>
                          </button>
                        </div>

                        <div className="pt-3 border-t border-[#F2F4F7] flex items-center justify-between gap-3">
                          <span className="text-base font-bold text-[#111827] tabular-nums whitespace-nowrap">
                            {formatEGP(product.price)}
                          </span>

                          {qtyInCart > 0 ? (
                            <div className="inline-flex items-center border border-[#0F5E59] rounded-lg bg-[#F2F7F6]">
                              <button
                                type="button"
                                onClick={() => handleUpdateQuantity(product.id, qtyInCart - 1)}
                                className="w-8 h-9 flex items-center justify-center text-[#0F5E59] hover:bg-[#0F5E59]/10 rounded-r-lg cursor-pointer"
                                aria-label="إنقاص الكمية"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-7 text-center text-xs font-bold tabular-nums text-[#0F5E59]">
                                {qtyInCart}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleUpdateQuantity(product.id, qtyInCart + 1)}
                                className="w-8 h-9 flex items-center justify-center text-[#0F5E59] hover:bg-[#0F5E59]/10 rounded-l-lg cursor-pointer"
                                aria-label="زيادة الكمية"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleAddToCart(product, 1)}
                              className="inline-flex items-center gap-1.5 px-3.5 h-9 bg-[#0F5E59] hover:bg-[#0B4A46] text-white text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              <ShoppingBag className="w-3.5 h-3.5" />
                              <span>أضف للسلة</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              /* Tabular Price List View */
              <div className="bg-white border border-[#E2E6EC] rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-right border-collapse">
                    <thead>
                      <tr className="bg-[#F2F4F7] border-b border-[#E2E6EC] text-xs font-semibold text-[#525C6A]">
                        <th className="py-3.5 px-4">المنتج</th>
                        <th className="py-3.5 px-4">القسم</th>
                        <th className="py-3.5 px-4">الحجم / المواصفة</th>
                        <th className="py-3.5 px-4">السعر</th>
                        <th className="py-3.5 px-4 text-left">الطلب</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E6EC] text-sm">
                      {filteredProducts.map((product) => {
                        const qtyInCart = getProductCartQuantity(product.id);
                        return (
                          <tr
                            key={product.id}
                            className="hover:bg-[#FAFBFD] transition-colors"
                          >
                            <td className="py-3.5 px-4">
                              <button
                                type="button"
                                onClick={() => setActiveProduct(product)}
                                className="font-semibold text-[#111827] hover:text-[#0F5E59] text-right cursor-pointer"
                              >
                                {product.name}
                              </button>
                            </td>
                            <td className="py-3.5 px-4 text-xs text-[#525C6A]">
                              {product.category}
                            </td>
                            <td className="py-3.5 px-4 text-xs text-[#525C6A]">
                              {product.size}
                            </td>
                            <td className="py-3.5 px-4 font-bold text-[#0F5E59] tabular-nums whitespace-nowrap">
                              {formatEGP(product.price)}
                            </td>
                            <td className="py-3.5 px-4 text-left">
                              {qtyInCart > 0 ? (
                                <div className="inline-flex items-center border border-[#0F5E59] rounded-lg bg-[#F2F7F6]">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleUpdateQuantity(product.id, qtyInCart - 1)
                                    }
                                    className="w-8 h-8 flex items-center justify-center text-[#0F5E59] cursor-pointer"
                                    aria-label="إنقاص"
                                  >
                                    <Minus className="w-3.5 h-3.5" />
                                  </button>
                                  <span className="w-7 text-center text-xs font-bold tabular-nums text-[#0F5E59]">
                                    {qtyInCart}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleUpdateQuantity(product.id, qtyInCart + 1)
                                    }
                                    className="w-8 h-8 flex items-center justify-center text-[#0F5E59] cursor-pointer"
                                    aria-label="زيادة"
                                  >
                                    <Plus className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => handleAddToCart(product, 1)}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0F5E59] hover:bg-[#0B4A46] text-white text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                  <span>أضف</span>
                                </button>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Section 3: Main Store Departments (Homewares, Furnishings, Electrical Appliances) */}
        <section id="departments" className="py-12 lg:py-16 bg-white border-y border-[#E2E6EC]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-8">
              <p className="text-xs font-medium text-[#0F5E59] mb-1.5">أقسام المعرض</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111827] mb-2">
                أدوات منزلية ومفروشات وأجهزة كهربائية تحت سقف واحد
              </h2>
              <p className="text-sm text-[#525C6A]">
                اختر القسم لتصفح المنتجات المتاحة مباشرة في الكتالوج.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {DEPARTMENT_SHOWCASE.map((dept) => (
                <button
                  key={dept.id}
                  type="button"
                  onClick={() => handleSelectDepartment(dept.id)}
                  className="group text-right bg-[#FAFBFD] border border-[#E2E6EC] rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-pointer"
                >
                  <div className="w-full aspect-[4/3] bg-[#EEF1F4] overflow-hidden">
                    <img
                      src={dept.imageSrc}
                      alt={dept.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <span className="text-xs text-[#525C6A] block mb-1">
                        {dept.itemCountLabel}
                      </span>
                      <h3 className="font-display text-lg font-bold text-[#111827] group-hover:text-[#0F5E59] transition-colors mb-1.5">
                        {dept.title}
                      </h3>
                      <p className="text-sm text-[#525C6A] leading-relaxed">{dept.subtitle}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F5E59] pt-2">
                      <span>تصفح القسم</span>
                      <ArrowUpLeft className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Contact & Delivery Policy */}
        <section id="contact" className="py-12 lg:py-16">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="bg-white border border-[#E2E6EC] rounded-xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-3">
                <p className="text-xs font-medium text-[#0F5E59]">خدمة العملاء والطلبات</p>
                <h2 className="font-display text-2xl font-bold text-[#111827]">
                  اطلب أونلاين أو استفسر عن طلبات الجملة والتجهيز
                </h2>
                <p className="text-sm text-[#525C6A] leading-relaxed max-w-2xl">
                  نوفر التوصيل السريع للطلبات الفردية وتجهيز العرائس وطلبات الجملة للمنظفات
                  والمعطرات والأدوات المنزلية. أضف المنتجات للسلة وأكد بياناتك خلال ثوانٍ.
                </p>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 text-sm">
                <div className="flex items-center justify-between gap-3 p-3.5 rounded-lg bg-[#FAFBFD] border border-[#E2E6EC]">
                  <div className="flex items-center gap-2.5 text-[#111827]">
                    <Phone className="w-4 h-4 text-[#0F5E59] shrink-0" />
                    <span className="tabular-nums font-semibold" dir="ltr">
                      0100 123 4567
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    className="text-xs font-medium text-[#0F5E59] hover:underline whitespace-nowrap cursor-pointer"
                  >
                    {copiedPhone ? 'تم النسخ' : 'نسخ الرقم'}
                  </button>
                </div>

                <div className="flex items-center gap-2.5 p-3.5 rounded-lg bg-[#FAFBFD] border border-[#E2E6EC] text-[#374151]">
                  <MapPin className="w-4 h-4 text-[#0F5E59] shrink-0" />
                  <span>التوصيل متاح للقاهرة الكبرى وجميع المحافظات</span>
                </div>

                <div className="flex items-center gap-2.5 p-3.5 rounded-lg bg-[#FAFBFD] border border-[#E2E6EC] text-[#374151]">
                  <Clock className="w-4 h-4 text-[#0F5E59] shrink-0" />
                  <span>مواعيد العمل: يومياً من 10 صباحاً حتى 10 مساءً</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Footer */}
      <footer className="bg-white border-t border-[#E2E6EC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#525C6A]">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-sm text-[#111827]">البيت الحديث</span>
            <span aria-hidden="true">·</span>
            <span>أدوات منزلية ومفروشات وأجهزة كهربائية</span>
          </div>
          <div className="flex items-center gap-5">
            <a href="#products" className="hover:text-[#111827] transition-colors">
              المنتجات
            </a>
            <a href="#departments" className="hover:text-[#111827] transition-colors">
              الأقسام
            </a>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="hover:text-[#111827] transition-colors cursor-pointer"
            >
              سلة المشتريات ({totalCartItems})
            </button>
          </div>
        </div>
      </footer>

      {/* Live Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 bg-[#111827] text-white text-xs sm:text-sm font-medium px-4 py-3 rounded-lg shadow-lg"
        >
          <Check className="w-4 h-4 text-[#5EEAD4] shrink-0" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setCartOpen(true);
            }}
            className="text-[#5EEAD4] hover:underline mr-2 whitespace-nowrap cursor-pointer"
          >
            عرض السلة
          </button>
        </div>
      )}

      {/* Product Detail Modal */}
      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Slide-Over Cart & COD Checkout Drawer */}
      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
