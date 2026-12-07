import heroModernHomeware from '../assets/images/hero_modern_homeware_1796666170422.jpg';
import roseraDiffuserSpray from '../assets/images/rosera_glass_diffuser_spray_1796666170448.jpg';
import liquidDetergentCare from '../assets/images/liquid_detergent_care_bottles_1796666171256.jpg';
import kitchenCookware from '../assets/images/kitchen_homeware_cookware_1796666170937.jpg';
import luxuryFurnishings from '../assets/images/luxury_cotton_furnishings_1796666170573.jpg';
import modernAppliances from '../assets/images/modern_kitchen_appliances_1796666170438.jpg';

export type ProductCategory =
  | 'معطرات وفواحات'
  | 'منظفات وعناية'
  | 'أدوات منزلية'
  | 'مفروشات'
  | 'أجهزة كهربائية';

export type VisualVariant =
  | 'photo-diffuser'
  | 'photo-detergent'
  | 'photo-cookware'
  | 'photo-furnishings'
  | 'photo-appliances'
  | 'svg-spray-70'
  | 'svg-jug-4l'
  | 'svg-jug-8l'
  | 'svg-linen-500'
  | 'svg-softener-1l'
  | 'svg-smart-air'
  | 'svg-floor-white'
  | 'svg-floor-silver'
  | 'svg-glass-diffuser'
  | 'svg-mini-diffuser'
  | 'svg-shower-2l'
  | 'svg-handwash-2l';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  size: string;
  price: number;
  visual: VisualVariant;
  imageSrc?: string;
  description: string;
  highlights: string[];
  featuredRank: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderDetails {
  orderNumber: string;
  customerName: string;
  phone: string;
  governorate: string;
  address: string;
  notes: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  createdAt: string;
}

export const FREE_SHIPPING_THRESHOLD = 500;
export const STANDARD_SHIPPING_FEE = 35;

export const CATEGORIES: Array<'الكل' | ProductCategory> = [
  'الكل',
  'معطرات وفواحات',
  'منظفات وعناية',
  'أدوات منزلية',
  'مفروشات',
  'أجهزة كهربائية',
];

export const HERO_IMAGE = heroModernHomeware;

export const DEPARTMENT_SHOWCASE: Array<{
  id: ProductCategory;
  title: string;
  subtitle: string;
  imageSrc: string;
  itemCountLabel: string;
}> = [
  {
    id: 'أدوات منزلية',
    title: 'الأدوات المنزلية والمطبخ',
    subtitle: 'أطقم طهي جرانيت، أدوات تقديم خزفية، وتنظيم المطبخ العصري بجودة عالية.',
    imageSrc: kitchenCookware,
    itemCountLabel: 'تشكيلة المطبخ والمنزل',
  },
  {
    id: 'مفروشات',
    title: 'المفروشات والوبريات',
    subtitle: 'مفارش سرير قطن مصري ناعم، ألحفة فايبر، ومناشف بتصاميم هادئة وعملية.',
    imageSrc: luxuryFurnishings,
    itemCountLabel: 'قطن مصري 100%',
  },
  {
    id: 'أجهزة كهربائية',
    title: 'الأجهزة الكهربائية المنزلية',
    subtitle: 'غلايات ستانلس ستيل، خلاطات، وأجهزة تحضير يومية بضمان واستخدام موثوق.',
    imageSrc: modernAppliances,
    itemCountLabel: 'ضمان حقيقي وصيانة',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'dovetail-alcohol-70',
    name: 'دوفتيل كحول 70 مل سبراي',
    brand: 'دوفتيل',
    category: 'منظفات وعناية',
    size: '70 مل · سبراي',
    price: 17.5,
    visual: 'svg-spray-70',
    description:
      'بخاخ كحول دوفتيل عملي بحجم الجيب 70 مل للتعقيم السريع لليدين والأسطح والمفاتيح أثناء التنقل أو داخل المنزل.',
    highlights: ['عبوة سبراي محكمة 70 مل', 'سريع الجفاف ولا يترك أثراً', 'مناسب للحقيبة والسيارة'],
    featuredRank: 1,
  },
  {
    id: 'jeek-soap-4l',
    name: 'جيك صابون 4 لتر',
    brand: 'جيك',
    category: 'منظفات وعناية',
    size: '4 لتر · جركن اقتصادي',
    price: 170,
    visual: 'svg-jug-4l',
    description:
      'صابون سائل جيك عبوة عائلية 4 لتر بتركيبة رغوية فعالة لإزالة الدهون وبقايا الطعام مع الحفاظ على نعومة اليدين.',
    highlights: ['حجم عائلي موفر 4 لتر', 'رغوة غنية وإزالة سريعة للدهون', 'مناسب للاستخدام اليومي المكثف'],
    featuredRank: 2,
  },
  {
    id: 'amora-liquid-soap-8l',
    name: 'أمورة صابون سائل مركز 8 لتر',
    brand: 'أمورة',
    category: 'منظفات وعناية',
    size: '8 لتر · تركيبة مركزة',
    price: 60,
    visual: 'svg-jug-8l',
    description:
      'جركن أمورة صابون سائل مركز سعة 8 لتر يوفر نظافة ولمعاناً للأواني والأطباق بتكلفة اقتصادية ممتازة للمنزل.',
    highlights: ['سعة كبيرة 8 لتر', 'تركيبة مركزة عالية الكفاءة', 'سعر اقتصادي منافس'],
    featuredRank: 3,
  },
  {
    id: 'rosera-fabric-mist-500',
    name: 'معطر مفروشات روزيرا 500 مل',
    brand: 'روزيرا',
    category: 'معطرات وفواحات',
    size: '500 مل · بخاخ مفروشات',
    price: 120,
    visual: 'photo-diffuser',
    imageSrc: roseraDiffuserSpray,
    description:
      'معطر مفروشات روزيرا الأصلي 500 مل بتركيز عطري ثابت يدوم طويلاً على الستائر، الأنتريه، والمفروشات دون ترك بقع.',
    highlights: ['ثبات عطري يدوم طويلاً', 'آمن على الأقمشة والمفروشات', 'بخاخ رذاذ ناعم لتوزيع متساوٍ'],
    featuredRank: 4,
  },
  {
    id: 'farida-softener-1l',
    name: 'فريدة منعم 1 لتر',
    brand: 'فريدة',
    category: 'منظفات وعناية',
    size: '1 لتر · منعم أقمشة',
    price: 60,
    visual: 'photo-detergent',
    imageSrc: liquidDetergentCare,
    description:
      'منعم ومعطر ملابس فريدة سعة 1 لتر يمنح الملابس والمفروشات ملمساً ناعماً ويسهل عملية الكي مع رائحة منعشة.',
    highlights: ['ينعم الأنسجة ويقلل التجاعيد', 'يحافظ على ثبات الألوان', 'رائحة لطيفة تدوم بعد الغسيل'],
    featuredRank: 5,
  },
  {
    id: 'rosera-smart-air-460',
    name: 'سمارت إير روزيرا 460 مل',
    brand: 'روزيرا',
    category: 'معطرات وفواحات',
    size: '460 مل · معطر جو',
    price: 40,
    visual: 'svg-smart-air',
    description:
      'معطر جو سمارت إير من روزيرا 460 مل ينعش هواء الغرف والمكاتب فوراً ويزيل الروائح غير المرغوب فيها بضغطة واحدة.',
    highlights: ['انتشار فوري في الغرفة', 'عبوة عملية 460 مل', 'مثالي لغرف المعيشة والضيوف'],
    featuredRank: 6,
  },
  {
    id: 'rosera-floor-white-1l',
    name: 'معطر أرضيات روزيرا 1 لتر أبيض',
    brand: 'روزيرا',
    category: 'معطرات وفواحات',
    size: '1 لتر · أبيض',
    price: 35,
    visual: 'svg-floor-white',
    description:
      'معطر ومنظف أرضيات روزيرا 1 لتر أبيض يمنح السيراميك والرخام نظافة يومية وعطراً هادئاً يناسب جميع أرجاء المنزل.',
    highlights: ['تركيبة لطيفة على السيراميك والرخام', 'انتعاش نظيف يدوم بعد المسح', 'عبوة 1 لتر سهلة الاستخدام'],
    featuredRank: 7,
  },
  {
    id: 'rosera-glass-diffuser',
    name: 'فواحة زجاج روزيرا',
    brand: 'روزيرا',
    category: 'معطرات وفواحات',
    size: 'فواحة زجاجية بالأعواد',
    price: 60,
    visual: 'svg-glass-diffuser',
    description:
      'فواحة أعواد زجاجية أنيقة من روزيرا تضيف لمسة ديكورية راقية للغرف وتوزع العطر بشكل مستمر بدون كهرباء.',
    highlights: ['تصميم زجاجي أنيق للصالون والمدخل', 'تعطير متواصل طوال اليوم', 'أعواد انتشار طبيعية'],
    featuredRank: 8,
  },
  {
    id: 'rosera-mini-diffuser',
    name: 'فواحة ميني روزيرا',
    brand: 'روزيرا',
    category: 'معطرات وفواحات',
    size: 'حجم ميني · للغرف والسيارة',
    price: 10,
    visual: 'svg-mini-diffuser',
    description:
      'فواحة ميني روزيرا مدمجة وخفيفة بسعر اقتصادي، مثالية للدواليب، المكاتب الصغيرة، الحمامات أو داخل السيارة.',
    highlights: ['حجم صغير عملي لكل مكان', 'رائحة فواحة ومنعشة', 'سعر اقتصادي جداً'],
    featuredRank: 9,
  },
  {
    id: 'rosera-dolive-shower-2l',
    name: 'شاور دوليف روزيرا 2 لتر',
    brand: 'روزيرا',
    category: 'منظفات وعناية',
    size: '2 لتر · شاور جل',
    price: 105,
    visual: 'svg-shower-2l',
    description:
      'شاور جل دوليف من روزيرا بحجم 2 لتر عائلي، يمنح البشرة ترطيباً لطيفاً ورغوة ناعمة برائحة منعشة بعد الاستحمام.',
    highlights: ['عبوة عائلية موفرة 2 لتر', 'رغوة غنية لطيفة على البشرة', 'مضخة أو غطاء عملي سهل الاستخدام'],
    featuredRank: 10,
  },
  {
    id: 'rosera-floor-silver-1l',
    name: 'معطر أرضيات روزيرا 1 لتر فضي',
    brand: 'روزيرا',
    category: 'معطرات وفواحات',
    size: '1 لتر · فضي',
    price: 45,
    visual: 'svg-floor-silver',
    description:
      'معطر أرضيات روزيرا الإصدار الفضي 1 لتر برائحة عطرية فاخرة وتركيز أعلى لتعطير الأرضيات والمداخل لفترة أطول.',
    highlights: ['تركيبة فضية مركزة', 'ثبات ملحوظ على الأرضيات والأسطح', 'يمنح لمعاناً وانتعاشاً فورياً'],
    featuredRank: 11,
  },
  {
    id: 'farida-handwash-2l',
    name: 'فريدة هاند ووش 2 لتر',
    brand: 'فريدة',
    category: 'منظفات وعناية',
    size: '2 لتر · غسول يدين',
    price: 140,
    visual: 'svg-handwash-2l',
    description:
      'غسول اليدين فريدة سعة 2 لتر مثالي لإعادة تعبئة موزعات الصابون في المطبخ والحمام مع ترطيب يحمي اليدين من الجفاف.',
    highlights: ['عبوة 2 لتر لإعادة التعبئة الاقتصادية', 'تنظيف لطيف مع مرطبات لليدين', 'مناسب لجميع أفراد الأسرة'],
    featuredRank: 12,
  },
  {
    id: 'granite-cookware-set',
    name: 'طقم حلل جرانيت تركي 10 قطع',
    brand: 'البيت الحديث',
    category: 'أدوات منزلية',
    size: '10 قطع · غير قابل للالتصاق',
    price: 2450,
    visual: 'photo-cookware',
    imageSrc: kitchenCookware,
    description:
      'طقم حلل جرانيت متكامل بمقاسات متنوعة ومقابض عازلة للحرارة وأغطية زجاجية بايركس، مناسب للطهي الصحي وسهل التنظيف.',
    highlights: ['توزيع حراري متساوٍ', 'طبقة جرانيت مقاومة للخدش', 'أغطية زجاجية محكمة'],
    featuredRank: 13,
  },
  {
    id: 'egyptian-cotton-bedding',
    name: 'طقم مفرش سرير قطن مصري 6 قطع',
    brand: 'البيت الحديث',
    category: 'مفروشات',
    size: 'مقاس كبير · 6 قطع',
    price: 890,
    visual: 'photo-furnishings',
    imageSrc: luxuryFurnishings,
    description:
      'طقم مفروشات سرير من القطن المصري الصافي بملمس ناعم وتهوية ممتازة، يشمل ملاءة وأكياس مخدات وخداديات بتفصيل متين.',
    highlights: ['قطن مصري 100% ناعم على البشرة', 'ألوان ثابتة مع الغسيل المتكرر', 'خياطة دقيقة وتغليف هدايا'],
    featuredRank: 14,
  },
  {
    id: 'stainless-kettle-17',
    name: 'غلاية مياه ستانلس ستيل 1.7 لتر',
    brand: 'البيت الحديث',
    category: 'أجهزة كهربائية',
    size: '1.7 لتر · 2000 وات',
    price: 650,
    visual: 'photo-appliances',
    imageSrc: modernAppliances,
    description:
      'غلاية كهربائية بهيكل ستانلس ستيل مقاوم للصدأ وقاعدة دوارة 360 درجة مع خاصية الفصل التلقائي عند الغليان.',
    highlights: ['فصل تلقائي للأمان عند الغليان', 'هيكل ستانلس ستيل صحي', 'تسخين سريع بقدرة 2000 وات'],
    featuredRank: 15,
  },
  {
    id: 'glass-blender-600w',
    name: 'خلاط كهربائي دورق زجاجي 1.5 لتر',
    brand: 'البيت الحديث',
    category: 'أجهزة كهربائية',
    size: '1.5 لتر · 600 وات',
    price: 1350,
    visual: 'photo-appliances',
    imageSrc: modernAppliances,
    description:
      'خلاط مطبخ عملي بدورق زجاجي سميك سعة 1.5 لتر وشفرات ستانلس حادة لجرش الثلج والعصائر والمكونات اليومية بكفاءة.',
    highlights: ['دورق زجاجي مقاوم للروائح', 'سرعات متعددة + نبض', 'قاعدة ثابتة مضادة للانزلاق'],
    featuredRank: 16,
  },
];

export function formatEGP(amount: number): string {
  const formatted = Number.isInteger(amount) ? amount.toString() : amount.toFixed(1);
  return `${formatted} جنيه`;
}
