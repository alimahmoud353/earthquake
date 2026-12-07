import {useState} from 'react';
import {Package} from 'lucide-react';
import type {Product} from '../data/products';

interface ProductVisualProps {
  product: Product;
  className?: string;
}

function BottleIllustration({product}: {product: Product}) {
  switch (product.visual) {
    case 'svg-spray-70':
      return (
        <svg viewBox="0 0 280 210" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="bg-spray" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F4F6F9" />
              <stop offset="100%" stopColor="#E6EBF0" />
            </linearGradient>
            <linearGradient id="cap-teal" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#14746E" />
              <stop offset="100%" stopColor="#0D4F4B" />
            </linearGradient>
          </defs>
          <rect width="280" height="210" fill="url(#bg-spray)" />
          <ellipse cx="140" cy="182" rx="46" ry="8" fill="#CBD5E1" opacity="0.65" />
          {/* Pocket spray body */}
          <rect x="114" y="68" width="52" height="112" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          {/* Spray head */}
          <rect x="128" y="42" width="24" height="26" rx="4" fill="url(#cap-teal)" />
          <rect x="132" y="28" width="16" height="14" rx="3" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.2" />
          <circle cx="136" cy="35" r="2.2" fill="#0F5E59" />
          {/* Label */}
          <rect x="120" y="88" width="40" height="66" rx="5" fill="#F8FAFC" stroke="#E2E8F0" />
          <rect x="120" y="88" width="40" height="14" rx="3" fill="#0F5E59" />
          <text x="140" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="700">DOVETAIL</text>
          <text x="140" y="122" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="700">70%</text>
          <text x="140" y="138" textAnchor="middle" fill="#475569" fontSize="8" fontWeight="600">70 ml</text>
          <path d="M104 35 L92 31 M104 38 L90 40 M104 32 L95 25" stroke="#0F5E59" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
        </svg>
      );

    case 'svg-jug-4l':
    case 'svg-jug-8l': {
      const isEightLiter = product.visual === 'svg-jug-8l';
      const jugColor = isEightLiter ? '#115E59' : '#0EA5E9';
      const jugLight = isEightLiter ? '#1E7E77' : '#38BDF8';
      const labelTitle = isEightLiter ? 'AMORA' : 'JEEK';
      const volumeText = isEightLiter ? '8 L' : '4 L';
      return (
        <svg viewBox="0 0 280 210" className="w-full h-full" aria-hidden="true">
          <rect width="280" height="210" fill="#EFF3F7" />
          <ellipse cx="140" cy="184" rx="58" ry="8" fill="#CBD5E1" opacity="0.7" />
          {/* Jerrycan handle & body */}
          <path
            d="M95 56 C95 46 103 42 114 42 L152 42 L158 54 L182 64 C188 67 190 73 190 80 L190 168 C190 176 184 181 176 181 L104 181 C96 181 90 176 90 168 L90 76 C90 68 95 62 95 56 Z"
            fill={jugColor}
          />
          <path
            d="M104 56 C104 51 108 49 114 49 L146 49 L146 58 L112 58 C107 58 104 56 104 56 Z"
            fill="#EFF3F7"
          />
          <rect x="112" y="28" width="24" height="15" rx="3" fill="#0F172A" />
          <rect x="96" y="72" width="18" height="96" rx="8" fill={jugLight} opacity="0.28" />
          {/* Front Label */}
          <rect x="104" y="84" width="72" height="74" rx="8" fill="#FFFFFF" />
          <rect x="104" y="84" width="72" height="18" rx="6" fill="#0F172A" />
          <text x="140" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700">{labelTitle}</text>
          <text x="140" y="126" textAnchor="middle" fill={jugColor} fontSize="22" fontWeight="700">{volumeText}</text>
          <text x="140" y="144" textAnchor="middle" fill="#475569" fontSize="8.5" fontWeight="600">
            {isEightLiter ? 'مركز · سائل جلي' : 'صابون سائل'}
          </text>
        </svg>
      );
    }

    case 'svg-smart-air':
      return (
        <svg viewBox="0 0 280 210" className="w-full h-full" aria-hidden="true">
          <rect width="280" height="210" fill="#EFF3F7" />
          <ellipse cx="140" cy="184" rx="40" ry="8" fill="#CBD5E1" opacity="0.7" />
          {/* Aerosol / tall sleek bottle */}
          <rect x="114" y="54" width="52" height="126" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <path d="M114 60 C114 44 124 38 140 38 C156 38 166 44 166 60 Z" fill="#0F5E59" />
          <rect x="132" y="26" width="16" height="13" rx="3" fill="#1E293B" />
          <rect x="114" y="84" width="52" height="72" fill="#F8FAFC" />
          <line x1="122" y1="96" x2="158" y2="96" stroke="#0F5E59" strokeWidth="2" />
          <text x="140" y="114" textAnchor="middle" fill="#0F172A" fontSize="9" fontWeight="700">SMART AIR</text>
          <text x="140" y="129" textAnchor="middle" fill="#0F5E59" fontSize="8.5" fontWeight="700">ROSERA</text>
          <text x="140" y="146" textAnchor="middle" fill="#64748B" fontSize="8">460 ml</text>
        </svg>
      );

    case 'svg-floor-white':
    case 'svg-floor-silver': {
      const isSilver = product.visual === 'svg-floor-silver';
      const bodyFill = isSilver ? '#CBD5E1' : '#FFFFFF';
      const accent = isSilver ? '#334155' : '#0F5E59';
      return (
        <svg viewBox="0 0 280 210" className="w-full h-full" aria-hidden="true">
          <rect width="280" height="210" fill="#EFF3F7" />
          <ellipse cx="140" cy="184" rx="44" ry="8" fill="#CBD5E1" opacity="0.75" />
          <path
            d="M112 68 C112 56 122 50 130 48 L130 34 L150 34 L150 48 C158 50 168 56 168 68 L172 170 C172 177 166 182 158 182 L122 182 C114 182 108 177 108 170 Z"
            fill={bodyFill}
            stroke="#94A3B8"
            strokeWidth="1.4"
          />
          <rect x="128" y="25" width="24" height="12" rx="3" fill={accent} />
          <rect x="115" y="88" width="50" height="68" rx="6" fill={isSilver ? '#F8FAFC' : '#F1F5F9'} stroke="#CBD5E1" />
          <rect x="115" y="88" width="50" height="15" rx="4" fill={accent} />
          <text x="140" y="99" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700">ROSERA</text>
          <text x="140" y="122" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="700">1 L</text>
          <text x="140" y="139" textAnchor="middle" fill="#475569" fontSize="8" fontWeight="600">
            {isSilver ? 'فضي مركز' : 'أبيض منعش'}
          </text>
        </svg>
      );
    }

    case 'svg-glass-diffuser':
      return (
        <svg viewBox="0 0 280 210" className="w-full h-full" aria-hidden="true">
          <rect width="280" height="210" fill="#EFF3F7" />
          <ellipse cx="140" cy="184" rx="48" ry="8" fill="#CBD5E1" opacity="0.75" />
          {/* Reed sticks */}
          <line x1="134" y1="90" x2="104" y2="26" stroke="#A16207" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="138" y1="90" x2="122" y2="20" stroke="#854D0E" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="142" y1="90" x2="145" y2="18" stroke="#A16207" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="145" y1="90" x2="168" y2="24" stroke="#854D0E" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="148" y1="90" x2="182" y2="36" stroke="#A16207" strokeWidth="2.5" strokeLinecap="round" />
          {/* Wooden collar */}
          <rect x="125" y="84" width="30" height="14" rx="3" fill="#B45309" opacity="0.85" />
          {/* Glass bottle */}
          <rect x="104" y="98" width="72" height="82" rx="12" fill="#FFFFFF" fillOpacity="0.85" stroke="#94A3B8" strokeWidth="1.6" />
          <rect x="108" y="122" width="64" height="54" rx="9" fill="#FDE68A" fillOpacity="0.65" />
          <rect x="114" y="114" width="52" height="44" rx="4" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="140" y="133" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="700">ROSERA</text>
          <text x="140" y="147" textAnchor="middle" fill="#64748B" fontSize="7.5">GLASS DIFFUSER</text>
        </svg>
      );

    case 'svg-mini-diffuser':
      return (
        <svg viewBox="0 0 280 210" className="w-full h-full" aria-hidden="true">
          <rect width="280" height="210" fill="#EFF3F7" />
          <ellipse cx="140" cy="176" rx="34" ry="7" fill="#CBD5E1" opacity="0.7" />
          {/* Hanging cord */}
          <path d="M140 28 L140 62" stroke="#94A3B8" strokeWidth="2" strokeDasharray="3 3" />
          {/* Wooden cap */}
          <rect x="126" y="62" width="28" height="18" rx="4" fill="#92400E" />
          {/* Mini faceted glass jar */}
          <polygon points="116,80 164,80 172,115 162,166 118,166 108,115" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
          <polygon points="116,118 164,118 158,160 122,160" fill="#5EEAD4" fillOpacity="0.45" />
          <rect x="120" y="106" width="40" height="32" rx="4" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="140" y="121" textAnchor="middle" fill="#0F5E59" fontSize="8" fontWeight="700">ROSERA</text>
          <text x="140" y="132" textAnchor="middle" fill="#475569" fontSize="7">MINI</text>
        </svg>
      );

    case 'svg-shower-2l':
    case 'svg-handwash-2l': {
      const isShower = product.visual === 'svg-shower-2l';
      const fill = isShower ? '#0F5E59' : '#FFFFFF';
      const textMain = isShower ? '#FFFFFF' : '#0F172A';
      const brandLabel = isShower ? 'DOLIVE · ROSERA' : 'FARIDA';
      const subLabel = isShower ? 'SHOWER GEL · 2L' : 'HAND WASH · 2L';
      return (
        <svg viewBox="0 0 280 210" className="w-full h-full" aria-hidden="true">
          <rect width="280" height="210" fill="#EFF3F7" />
          <ellipse cx="140" cy="184" rx="48" ry="8" fill="#CBD5E1" opacity="0.7" />
          {/* Pump nozzle */}
          <path d="M134 32 L162 32 L166 40 L152 40 L152 54 L128 54 L128 40 L134 40 Z" fill="#1E293B" />
          {/* 2L Bottle */}
          <rect x="100" y="54" width="80" height="126" rx="18" fill={fill} stroke="#94A3B8" strokeWidth="1.4" />
          <rect x="110" y="82" width="60" height="72" rx="7" fill={isShower ? '#115E59' : '#F8FAFC'} stroke={isShower ? '#5EEAD4' : '#CBD5E1'} strokeOpacity="0.5" />
          <text x="140" y="106" textAnchor="middle" fill={textMain} fontSize="8" fontWeight="700">{brandLabel}</text>
          <text x="140" y="128" textAnchor="middle" fill={isShower ? '#CCFBF1' : '#0F5E59'} fontSize="18" fontWeight="700">2 L</text>
          <text x="140" y="144" textAnchor="middle" fill={isShower ? '#99F6E4' : '#475569'} fontSize="7" fontWeight="600">{subLabel}</text>
        </svg>
      );
    }

    default:
      return null;
  }
}

export function ProductVisual({product, className = ''}: ProductVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (product.imageSrc && !imgError) {
    return (
      <div className={`relative w-full aspect-[4/3] bg-[#EEF1F4] overflow-hidden ${className}`}>
        <img
          src={product.imageSrc}
          alt={product.name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  const illustration = <BottleIllustration product={product} />;
  if (product.visual.startsWith('svg-')) {
    return (
      <div className={`relative w-full aspect-[4/3] bg-[#EEF1F4] overflow-hidden ${className}`}>
        <div className="w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.03]">
          {illustration}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full aspect-[4/3] bg-gradient-to-br from-[#EEF1F4] to-[#E2E8F0] flex flex-col items-center justify-center p-6 text-center ${className}`}
    >
      <Package className="w-10 h-10 text-[#0F5E59] mb-2" strokeWidth={1.5} />
      <span className="text-sm font-medium text-[#334155]">{product.name}</span>
    </div>
  );
}
