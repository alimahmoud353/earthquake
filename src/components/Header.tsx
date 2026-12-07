import {ShoppingBag, Menu, X} from 'lucide-react';
import {useState} from 'react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function Header({cartCount, onOpenCart}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    {href: '#top', label: 'الرئيسية'},
    {href: '#products', label: 'المنتجات'},
    {href: '#departments', label: 'الأقسام'},
    {href: '#contact', label: 'تواصل معنا'},
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FAFBFD]/95 backdrop-blur-sm border-b border-[#E2E6EC]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-tight text-[#111827] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F5E59] rounded"
        >
          البيت الحديث
        </a>

        {/* Zone 2: 4 clean single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#525C6A]" aria-label="التنقل الرئيسي">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#111827] hover:underline underline-offset-8 decoration-[#0F5E59]/60 transition-colors whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F5E59] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2.5 bg-[#0F5E59] hover:bg-[#0B4A46] text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5E59]"
            aria-label="فتح سلة المشتريات"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" strokeWidth={1.8} />
            <span>سلة المشتريات</span>
            <span className="tabular-nums font-semibold bg-white/15 px-1.5 py-0.5 rounded text-xs">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E2E6EC] text-[#111827] hover:bg-[#F2F4F7] transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          className="md:hidden border-t border-[#E2E6EC] bg-[#FAFBFD] px-4 py-3 flex flex-col gap-1"
          aria-label="قائمة الجوال"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 text-sm font-medium text-[#111827] hover:bg-[#F2F4F7] rounded-lg transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
