import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

type NavItem =
  | { label: string; kind: 'page'; href: string }
  | { label: string; kind: 'section'; sectionId: string };

const navLinks: NavItem[] = [
  { label: "Inicio",           kind: 'page',    href: '/'              },
  { label: "Sucursales",       kind: 'page',    href: '/sucursales'    },
  { label: "Precios",          kind: 'page',    href: '/precios'       },
  { label: "Atletas",          kind: 'section', sectionId: 'atletas'        },
  { label: "Promociones",      kind: 'section', sectionId: 'promociones'    },
  { label: "¿Quiénes somos?", kind: 'section', sectionId: 'quienes-somos'  },
  { label: "Nutricionista",   kind: 'page',    href: '/nutricionista'     },
  { label: "Suplementos",     kind: 'page',    href: '/suplementos'       },
  { label: "Redes",           kind: 'page',    href: '/redes'             },
  { label: "Buzón",           kind: 'page',    href: '/buzon'             },
];

// Sección pendiente de scroll después de navegar a /
let pendingSectionId: string | null = null;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location, navigate] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (location === '/' && pendingSectionId) {
      const id = pendingSectionId;
      pendingSectionId = null;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const el = document.getElementById(id);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
    }
  }, [location]);

  const goToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (location === '/') {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      pendingSectionId = sectionId;
      navigate('/');
    }
  };

  const isActive = (item: NavItem) => {
    if (item.kind === 'page') return location === item.href;
    return false;
  };

  const renderDesktopLink = (item: NavItem, i: number) => {
    const active = isActive(item);

    const inner = (
      <span className="relative z-10 whitespace-nowrap">{item.label}</span>
    );

    const baseClass = `
      relative group flex items-center justify-center
      text-[11px] font-black tracking-wider uppercase
      px-3 py-1.5 rounded-full
      transition-all duration-200 cursor-pointer
      ${active
        ? 'text-black'
        : 'text-gray-300 hover:text-white'
      }
    `;

    const content = (
      <>
        {/* Active glow background */}
        {active && (
          <span className="absolute inset-0 rounded-full bg-gradient-to-br from-red-400 via-primary to-red-700 shadow-[0_0_18px_rgba(220,38,38,0.8),0_0_40px_rgba(220,38,38,0.35)] z-0" />
        )}

        {/* Hover shimmer background */}
        {!active && (
          <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200
            bg-gradient-to-br from-white/10 via-white/5 to-transparent
            border border-white/15 shadow-[0_0_12px_rgba(255,255,255,0.08)]
            z-0" />
        )}

        {/* Shine sweep */}
        {active && (
          <span className="absolute inset-0 rounded-full overflow-hidden z-10 pointer-events-none">
            <span className="absolute -inset-y-1 -left-4 w-8 bg-white/30 rotate-12 blur-sm translate-x-0 animate-[shine_2.5s_ease-in-out_infinite]" />
          </span>
        )}

        {inner}
      </>
    );

    if (item.kind === 'section') {
      return (
        <button key={i} onClick={() => goToSection(item.sectionId)} className={baseClass}>
          {content}
        </button>
      );
    }
    return (
      <Link key={i} href={item.href} className={baseClass}>
        {content}
      </Link>
    );
  };

  const renderMobileLink = (item: NavItem, i: number) => {
    const fullLabel = item.kind === 'page' && item.href === '/redes' ? 'Redes Sociales'
      : item.kind === 'page' && item.href === '/buzon' ? 'Buzón de Sugerencias'
      : item.label;
    const cls = "relative text-2xl font-heading font-semibold text-white hover:text-primary transition-colors duration-200";
    if (item.kind === 'section') {
      return (
        <motion.button
          key={i}
          onClick={() => goToSection(item.sectionId)}
          className={cls + " bg-transparent border-none p-0 text-left"}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.06, ease: 'easeOut' }}
        >
          {fullLabel}
        </motion.button>
      );
    }
    return (
      <motion.div
        key={i}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: i * 0.06, ease: 'easeOut' }}
      >
        <Link href={item.href} onClick={() => setMobileMenuOpen(false)} className={cls}>
          {fullLabel}
        </Link>
      </motion.div>
    );
  };

  return (
    <>
      <style>{`
        @keyframes shine {
          0%   { transform: translateX(-200%) rotate(12deg); }
          60%  { transform: translateX(400%) rotate(12deg); }
          100% { transform: translateX(400%) rotate(12deg); }
        }
      `}</style>

      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'backdrop-blur-md bg-black/90 border-b border-white/8 shadow-[0_4px_30px_rgba(0,0,0,0.6)]'
            : 'bg-gradient-to-b from-black/70 to-transparent'
        }`}
      >
        {/* Top shimmer line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent" />

        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-3">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-1 font-heading font-black tracking-[0.18em] uppercase text-xl shrink-0">
            <span className="text-white">AESGYM</span>
            <span className="gold-gradient-text">BOLIVIA</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-0.5
            bg-gradient-to-b from-white/[0.07] to-white/[0.03]
            border border-white/12
            rounded-full px-2 py-1.5
            backdrop-blur-sm
            shadow-[0_2px_20px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.1)]
            flex-wrap justify-center
          ">
            {navLinks.map((item, i) => renderDesktopLink(item, i))}
          </div>

          {/* Mobile burger */}
          <button
            className="lg:hidden relative flex items-center justify-center w-11 h-11 rounded-xl
              bg-gradient-to-br from-primary/80 via-red-600 to-red-800
              border border-red-400/60
              text-white
              transition-all duration-200 active:scale-95
              shadow-[0_0_18px_rgba(220,38,38,0.6),0_0_40px_rgba(220,38,38,0.25),inset_0_1px_0_rgba(255,255,255,0.25)]
              overflow-hidden
            "
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Abrir menú"
          >
            {/* shine streak */}
            <span className="absolute inset-0 pointer-events-none">
              <span className="absolute top-0 left-1 right-1 h-[40%] rounded-t-xl bg-gradient-to-b from-white/30 to-transparent" />
            </span>
            <Menu size={20} strokeWidth={2.5} className="relative z-10" />
          </button>
        </div>
      </nav>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="absolute inset-0 bg-black" />
            <motion.div
              className="absolute left-0 top-0 bottom-0 w-1 bg-primary"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              exit={{ scaleY: 0 }}
              style={{ originY: 0 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
            />

            <div className="relative flex justify-end p-6">
              <button
                className="flex items-center justify-center w-10 h-10 rounded-full border border-white/20 text-white hover:text-primary hover:border-primary/50 transition-all"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Cerrar menú"
              >
                <X size={22} />
              </button>
            </div>

            <div className="relative flex flex-col justify-center flex-1 px-8 gap-8">
              {navLinks.map((item, i) => renderMobileLink(item, i))}

              <motion.a
                href="https://wa.me/59161533893"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.06 + 0.1 }}
                className="mt-2 w-full text-center bg-primary text-black font-heading font-black tracking-widest uppercase py-4 px-6 rounded-sm text-lg hover:bg-white transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                INSCRÍBETE AHORA
              </motion.a>
            </div>

            <motion.p
              className="relative text-center text-gray-600 text-xs tracking-[0.3em] uppercase pb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              AESGYM BOLIVIA · SINCE 2010
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
