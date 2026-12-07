import {useState, useEffect} from 'react';
import {X, Plus, Minus, Check, ShoppingBag} from 'lucide-react';
import type {Product} from '../data/products';
import {formatEGP} from '../data/products';
import {ProductVisual} from './ProductVisual';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export function ProductModal({product, onClose, onAddToCart}: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const handleConfirmAdd = () => {
    onAddToCart(product, quantity);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111827]/50 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
    >
      <div
        className="relative w-full max-w-3xl bg-white rounded-xl border border-[#E2E6EC] shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 left-3 z-10 w-10 h-10 rounded-lg bg-white/90 hover:bg-[#F2F4F7] border border-[#E2E6EC] flex items-center justify-center text-[#111827] transition-colors cursor-pointer"
          aria-label="إغلاق التفاصيل"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Visual Frame */}
        <div className="bg-[#EEF1F4] flex items-center justify-center">
          <ProductVisual product={product} className="h-full" />
        </div>

        {/* Contiguous Purchase Module */}
        <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#525C6A] mb-2">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.size}</span>
            </div>

            <h2
              id="modal-product-title"
              className="font-display text-2xl font-bold text-[#111827] leading-snug mb-3"
            >
              {product.name}
            </h2>

            <div className="flex items-baseline gap-3 pb-4 border-b border-[#E2E6EC]">
              <span className="text-2xl font-bold text-[#0F5E59] tabular-nums">
                {formatEGP(product.price)}
              </span>
              <span className="text-xs font-medium text-[#525C6A]">متوفر للشحن الفوري</span>
            </div>

            <p className="text-sm text-[#374151] leading-relaxed mt-4">{product.description}</p>

            <ul className="mt-4 space-y-2">
              {product.highlights.map((item) => (
                <li key={item} className="flex items-center gap-2 text-xs text-[#374151]">
                  <Check className="w-4 h-4 text-[#0F5E59] shrink-0" strokeWidth={2} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-[#E2E6EC] flex items-center gap-3">
            <div className="inline-flex items-center border border-[#D1D5DB] rounded-lg bg-[#FAFBFD]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-10 h-11 flex items-center justify-center text-[#111827] hover:bg-[#F2F4F7] rounded-r-lg transition-colors cursor-pointer"
                aria-label="تقليل الكمية"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center text-sm font-semibold tabular-nums text-[#111827]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="w-10 h-11 flex items-center justify-center text-[#111827] hover:bg-[#F2F4F7] rounded-l-lg transition-colors cursor-pointer"
                aria-label="زيادة الكمية"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleConfirmAdd}
              className="flex-1 h-11 inline-flex items-center justify-center gap-2 bg-[#0F5E59] hover:bg-[#0B4A46] text-white text-sm font-semibold px-5 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span>أضف إلى السلة · {formatEGP(product.price * quantity)}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
