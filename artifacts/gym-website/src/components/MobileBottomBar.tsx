import React from 'react';
import { Link, useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { Home, MapPin, DollarSign, UserPlus } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

const items = [
  { href: '/',            icon: Home,       label: 'Inicio'      },
  { href: '/sucursales',  icon: MapPin,     label: 'Sucursales'  },
  { href: '/precios',     icon: DollarSign, label: 'Precios'     },
  { href: '/inscripcion', icon: UserPlus,   label: 'Inscríbete'  },
];

export default function MobileBottomBar() {
  const [location] = useLocation();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-black/95 backdrop-blur-md border-t border-white/10"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="flex items-stretch">
        {items.map(({ href, icon: Icon, label }) => {
          const active = location === href;
          return (
            <Link
              key={href}
              href={href}
              className="flex-1 flex flex-col items-center justify-center py-2.5 gap-1 relative"
            >
              <motion.div
                layoutId={active ? "bottombar-active" : undefined}
                className="absolute top-0 left-2 right-2 h-[2px] bg-white rounded-full shadow-[0_0_8px_rgba(255,255,255,0.9)]"
              />
              <Icon
                size={20}
                className="text-white"
                style={{ filter: active ? 'drop-shadow(0 0 8px rgba(255,255,255,1)) drop-shadow(0 0 16px rgba(255,255,255,0.7))' : 'drop-shadow(0 0 4px rgba(255,255,255,0.55))' }}
              />
              <span className="text-[10px] font-bold uppercase tracking-wider text-primary"
                style={{ textShadow: active ? '0 0 8px rgba(220,38,38,0.9)' : '0 0 4px rgba(220,38,38,0.4)' }}
              >
                {label}
              </span>
            </Link>
          );
        })}

        {/* WhatsApp CTA */}
        <a
          href="https://wa.me/59161533893"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex flex-col items-center justify-center py-2.5 gap-1"
        >
          <FaWhatsapp size={20} className="text-white" style={{ filter: 'drop-shadow(0 0 4px rgba(255,255,255,0.55))' }} />
          <span className="text-[10px] font-bold uppercase tracking-wider text-primary" style={{ textShadow: '0 0 4px rgba(220,38,38,0.4)' }}>
            WhatsApp
          </span>
        </a>
      </div>
    </nav>
  );
}
