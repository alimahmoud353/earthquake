import {useState, useEffect, FormEvent} from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  CheckCircle2,
  Copy,
  Check,
} from 'lucide-react';
import type {CartItem, OrderDetails} from '../data/products';
import {
  formatEGP,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
} from '../data/products';
import {ProductVisual} from './ProductVisual';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

const EGYPT_GOVERNORATES = [
  'القاهرة',
  'الجيزة',
  'الإسكندرية',
  'القليوبية',
  'الدقهلية',
  'الشرقية',
  'الغربية',
  'المنوفية',
  'البحيرة',
  'كفر الشيخ',
  'دمياط',
  'بورسعيد',
  'الإسماعيلية',
  'السويس',
  'الفيوم',
  'بني سويف',
  'المنيا',
  'أسيوط',
  'سوهاج',
  'قنا',
  'الأقصر',
  'أسوان',
];

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [governorate, setGovernorate] = useState('القاهرة');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderDetails | null>(null);
  const [copiedReceipt, setCopiedReceipt] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping =
    subtotal === 0 ? 0 : subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shipping;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPercent = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = customerName.trim();
    const cleanPhone = phone.trim();
    const cleanAddress = address.trim();

    if (cleanName.length < 3) {
      setFormError('يرجى كتابة الاسم بالكامل بشكل صحيح.');
      return;
    }
    if (!/^01[0125][0-9]{8}$/.test(cleanPhone)) {
      setFormError('يرجى إدخال رقم موبايل مصري صحيح مكون من 11 رقم (يبدأ بـ 01).');
      return;
    }
    if (cleanAddress.length < 8) {
      setFormError('يرجى كتابة العنوان بالتفصيل (الشارع، رقم العمارة، الدور).');
      return;
    }

    setFormError('');
    const orderNumber = `BH-${Math.floor(1000 + Math.random() * 9000)}`;
    const order: OrderDetails = {
      orderNumber,
      customerName: cleanName,
      phone: cleanPhone,
      governorate,
      address: cleanAddress,
      notes: notes.trim(),
      items: [...items],
      subtotal,
      shipping,
      total,
      createdAt: new Date().toLocaleDateString('ar-EG', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
    };

    setConfirmedOrder(order);
    onClearCart();
    setStep('confirmed');
  };

  const handleCopySummary = async () => {
    if (!confirmedOrder) return;
    const lines = [
      `طلب جديد من متجر البيت الحديث (${confirmedOrder.orderNumber})`,
      `الاسم: ${confirmedOrder.customerName}`,
      `الموبايل: ${confirmedOrder.phone}`,
      `العنوان: ${confirmedOrder.governorate} - ${confirmedOrder.address}`,
      `--- المنتجات ---`,
      ...confirmedOrder.items.map(
        (i) =>
          `• ${i.product.name} × ${i.quantity} = ${formatEGP(i.product.price * i.quantity)}`
      ),
      `المجموع الفرعي: ${formatEGP(confirmedOrder.subtotal)}`,
      `الشحن: ${confirmedOrder.shipping === 0 ? 'مجاني' : formatEGP(confirmedOrder.shipping)}`,
      `الإجمالي عند الاستلام: ${formatEGP(confirmedOrder.total)}`,
    ];
    if (confirmedOrder.notes) {
      lines.push(`ملاحظات: ${confirmedOrder.notes}`);
    }
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedReceipt(true);
      setTimeout(() => setCopiedReceipt(false), 2500);
    } catch {
      setCopiedReceipt(false);
    }
  };

  const handleResetAndClose = () => {
    setStep('cart');
    setConfirmedOrder(null);
    setCustomerName('');
    setPhone('');
    setAddress('');
    setNotes('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#111827]/45 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="سلة المشتريات"
    >
      <aside
        className="w-full max-w-md bg-white h-full border-r border-[#E2E6EC] shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-[#E2E6EC] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                className="w-8 h-8 rounded-lg hover:bg-[#F2F4F7] flex items-center justify-center text-[#111827] cursor-pointer"
                aria-label="الرجوع إلى السلة"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-lg font-bold text-[#111827]">
              {step === 'cart' && 'سلة المشتريات'}
              {step === 'checkout' && 'بيانات التوصيل والدفع'}
              {step === 'confirmed' && 'تأكيد الطلب'}
            </h2>
          </div>

          <button
            type="button"
            onClick={step === 'confirmed' ? handleResetAndClose : onClose}
            className="w-9 h-9 rounded-lg hover:bg-[#F2F4F7] flex items-center justify-center text-[#525C6A] hover:text-[#111827] transition-colors cursor-pointer"
            aria-label="إغلاق السلة"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="space-y-5">
              <div className="p-5 rounded-xl bg-[#F2F7F6] border border-[#0F5E59]/20">
                <div className="flex items-center gap-2.5 text-[#0F5E59] mb-2">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span className="font-display font-bold text-base">
                    تم تأكيد طلبك بنجاح
                  </span>
                </div>
                <p className="text-sm text-[#374151]">
                  رقم الطلب:{' '}
                  <span className="font-semibold text-[#111827] tabular-nums">
                    {confirmedOrder.orderNumber}
                  </span>{' '}
                  · الدفع نقداً عند الاستلام
                </p>
              </div>

              <div className="border border-[#E2E6EC] rounded-xl p-4 space-y-2 text-sm">
                <div className="font-semibold text-[#111827]">بيانات العميل</div>
                <div className="text-[#525C6A]">{confirmedOrder.customerName}</div>
                <div className="text-[#525C6A] tabular-nums">{confirmedOrder.phone}</div>
                <div className="text-[#525C6A]">
                  {confirmedOrder.governorate} — {confirmedOrder.address}
                </div>
              </div>

              <div className="border border-[#E2E6EC] rounded-xl p-4 space-y-3">
                <div className="text-sm font-semibold text-[#111827]">ملخص الفاتورة</div>
                <ul className="space-y-2 text-xs text-[#374151]">
                  {confirmedOrder.items.map((item) => (
                    <li
                      key={item.product.id}
                      className="flex items-center justify-between gap-2"
                    >
                      <span className="truncate">
                        {item.product.name} × {item.quantity}
                      </span>
                      <span className="tabular-nums font-medium shrink-0">
                        {formatEGP(item.product.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="pt-3 border-t border-[#E2E6EC] flex items-center justify-between text-sm font-bold text-[#111827]">
                  <span>الإجمالي المطلوب عند الاستلام</span>
                  <span className="tabular-nums text-[#0F5E59]">
                    {formatEGP(confirmedOrder.total)}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="w-full h-11 inline-flex items-center justify-center gap-2 border border-[#D1D5DB] hover:bg-[#F2F4F7] text-[#111827] text-sm font-medium rounded-lg transition-colors cursor-pointer"
                >
                  {copiedReceipt ? (
                    <>
                      <Check className="w-4 h-4 text-[#0F5E59]" />
                      <span>تم نسخ تفاصيل الطلب</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>نسخ تفاصيل الطلب لإرسالها واتساب</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="w-full h-11 bg-[#0F5E59] hover:bg-[#0B4A46] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  متابعة التسوق
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-full bg-[#F2F4F7] flex items-center justify-center text-[#525C6A] mb-4">
                <ShoppingBag className="w-6 h-6" strokeWidth={1.6} />
              </div>
              <h3 className="font-display text-base font-semibold text-[#111827] mb-1">
                سلة المشتريات فارغة
              </h3>
              <p className="text-sm text-[#525C6A] max-w-xs mb-6">
                أضف احتياجات منزلك من المعطرات والمنظفات والأدوات المنزلية لتبدأ طلبك.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 bg-[#0F5E59] hover:bg-[#0B4A46] text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
              >
                تصفح المنتجات
              </button>
            </div>
          ) : step === 'cart' ? (
            <div className="space-y-5">
              {/* Free shipping bar */}
              <div className="p-3.5 rounded-lg bg-[#F2F4F7] border border-[#E2E6EC]">
                <p className="text-xs text-[#374151] mb-2">
                  {remainingForFreeShipping === 0 ? (
                    <span className="font-semibold text-[#0F5E59]">
                      مؤهل للشحن المجاني حتى باب المنزل
                    </span>
                  ) : (
                    <span>
                      أضف منتجات بقيمة{' '}
                      <strong className="tabular-nums text-[#111827]">
                        {formatEGP(remainingForFreeShipping)}
                      </strong>{' '}
                      للحصول على شحن مجاني
                    </span>
                  )}
                </p>
                <div className="w-full h-1.5 bg-[#E2E6EC] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#0F5E59] transition-all duration-300"
                    style={{width: `${progressPercent}%`}}
                  />
                </div>
              </div>

              {/* Cart Items */}
              <ul className="divide-y divide-[#E2E6EC]">
                {items.map(({product, quantity}) => (
                  <li key={product.id} className="py-4 flex gap-3.5">
                    <div className="w-20 h-16 rounded-lg overflow-hidden border border-[#E2E6EC] shrink-0">
                      <ProductVisual product={product} className="h-full" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold text-[#111827] leading-snug truncate">
                          {product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          className="text-[#6B7280] hover:text-red-600 p-1 transition-colors cursor-pointer"
                          aria-label={`حذف ${product.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-[#525C6A] mt-0.5">{product.size}</p>
                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#D1D5DB] rounded-md bg-[#FAFBFD]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, quantity - 1)}
                            className="w-8 h-8 flex items-center justify-center text-[#111827] hover:bg-[#F2F4F7] cursor-pointer"
                            aria-label="تقليل"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, quantity + 1)}
                            className="w-8 h-8 flex items-center justify-center text-[#111827] hover:bg-[#F2F4F7] cursor-pointer"
                            aria-label="زيادة"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="text-sm font-bold text-[#111827] tabular-nums">
                          {formatEGP(product.price * quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <form id="cod-checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
              <div className="p-3.5 rounded-lg bg-[#F2F4F7] text-xs text-[#374151] leading-relaxed">
                طريقة الدفع المتاحة: <strong className="text-[#111827]">الدفع نقداً عند الاستلام</strong>{' '}
                مع إمكانية معاينة المنتجات قبل الاستلام.
              </div>

              {formError && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700"
                >
                  {formError}
                </div>
              )}

              <div>
                <label htmlFor="cod-name" className="block text-xs font-semibold text-[#111827] mb-1.5">
                  الاسم بالكامل
                </label>
                <input
                  id="cod-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="مثال: أحمد محمد محمود"
                  className="w-full h-11 px-3.5 text-sm rounded-lg border border-[#D1D5DB] bg-white focus:outline-none focus:border-[#0F5E59]"
                />
              </div>

              <div>
                <label htmlFor="cod-phone" className="block text-xs font-semibold text-[#111827] mb-1.5">
                  رقم الموبايل (للتأكيد والتوصيل)
                </label>
                <input
                  id="cod-phone"
                  type="tel"
                  required
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="01012345678"
                  className="w-full h-11 px-3.5 text-sm text-right rounded-lg border border-[#D1D5DB] bg-white tabular-nums focus:outline-none focus:border-[#0F5E59]"
                />
              </div>

              <div>
                <label htmlFor="cod-gov" className="block text-xs font-semibold text-[#111827] mb-1.5">
                  المحافظة
                </label>
                <select
                  id="cod-gov"
                  value={governorate}
                  onChange={(e) => setGovernorate(e.target.value)}
                  className="w-full h-11 px-3.5 text-sm rounded-lg border border-[#D1D5DB] bg-white focus:outline-none focus:border-[#0F5E59]"
                >
                  {EGYPT_GOVERNORATES.map((gov) => (
                    <option key={gov} value={gov}>
                      {gov}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="cod-address" className="block text-xs font-semibold text-[#111827] mb-1.5">
                  العنوان بالتفصيل
                </label>
                <textarea
                  id="cod-address"
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="الحي / الشارع / رقم العمارة / علامة مميزة"
                  className="w-full p-3 text-sm rounded-lg border border-[#D1D5DB] bg-white focus:outline-none focus:border-[#0F5E59]"
                />
              </div>

              <div>
                <label htmlFor="cod-notes" className="block text-xs font-semibold text-[#111827] mb-1.5">
                  ملاحظات إضافية (اختياري)
                </label>
                <input
                  id="cod-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="مثال: التواصل قبل الوصول بساعة"
                  className="w-full h-11 px-3.5 text-sm rounded-lg border border-[#D1D5DB] bg-white focus:outline-none focus:border-[#0F5E59]"
                />
              </div>
            </form>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="p-6 border-t border-[#E2E6EC] bg-[#FAFBFD] space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between text-[#525C6A]">
                <span>المجموع الفرعي</span>
                <span className="tabular-nums font-medium text-[#111827]">
                  {formatEGP(subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-[#525C6A]">
                <span>مصاريف الشحن</span>
                <span className="tabular-nums font-medium text-[#111827]">
                  {shipping === 0 ? 'مجاني' : formatEGP(shipping)}
                </span>
              </div>
              <div className="pt-2 border-t border-[#E2E6EC] flex items-center justify-between text-base font-bold text-[#111827]">
                <span>الإجمالي</span>
                <span className="tabular-nums text-[#0F5E59]">{formatEGP(total)}</span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full h-12 bg-[#0F5E59] hover:bg-[#0B4A46] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                إتمام الطلب (الدفع عند الاستلام)
              </button>
            ) : (
              <button
                type="submit"
                form="cod-checkout-form"
                className="w-full h-12 bg-[#0F5E59] hover:bg-[#0B4A46] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                تأكيد الطلب الآن · {formatEGP(total)}
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
