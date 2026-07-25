import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

type NavItem =
  | { label: string; kind: 'page'; href: string }
  | { label: string; kind: 'section'; sectionId: string };

const navLinks: NavItem[] = [
  { label: "Inicio",                kind: 'page',    href: '/'              },
  { label: "Sucursales",            kind: 'page',    href: '/sucursales'    },
  { label: "Precios",               kind: 'page',    href: '/precios'       },
  { label: "Atletas",               kind: 'section', sectionId: 'atletas'        },
  { label: "Promociones",           kind: 'section', sectionId: 'promociones'    },
  { label: "¿Quiénes somos?",      kind: 'section', sectionId: 'quienes-somos'  },
  { label: "Nutricionista",         kind: 'page',    href: '/nutricionista'     },
  { label: "Suplementos",           kind: 'page',    href: '/suplementos'       },
  { label: "Redes Sociales",        kind: 'page',    href: '/redes'             },
  { label: "Buzón de Sugerencias",  kind: 'page',    href: '/buzon'             },
];

// Sección pendiente de scroll después de navegar a /
let pendingSectionId: string | null = null;

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location, navigate] = useLocation();

  // Cuando la ruta cambia a '/', ejecuta el scroll pendiente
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

  /* ── DESKTOP TOPBAR LINK ── */
  const renderTopbarLink = (item: NavItem, i: number) => {
    const active = isActive(item);
    const base =
      'relative flex items-center justify-center px-1 py-1 text-[11px] font-bold tracking-[0.08em] uppercase transition-all duration-200 whitespace-nowrap flex-1 min-w-0 ' +
      (active
        ? 'text-primary'
        : 'text-gray-400 hover:text-white');

    const inner = (
      <>
        <span className="relative truncate">{item.label}</span>
        {/* active underline */}
        {active && (
          <span className="absolute bottom-0 left-1 right-1 h-[2px] bg-primary rounded-full shadow-[0_0_8px_rgba(220,38,38,0.7)]" />
        )}
        {/* hover underline */}
        {!active && (
          <motion.span
            className="absolute bottom-0 left-1 right-1 h-[2px] bg-primary/50 rounded-full"
            initial={{ scaleX: 0 }}
            whileHover={{ scaleX: 1 }}
            transition={{ duration: 0.18 }}
          />
        )}
      </>
    );

    if (item.kind === 'section') {
      return (
        <button
          key={i}
          onClick={() => goToSection(item.sectionId)}
          className={base + ' border-none bg-transparent cursor-pointer'}
        >
          {inner}
        </button>
      );
    }
    return (
      <Link key={i} href={item.href} className={base}>
        {inner}
      </Link>
    );
  };

  /* ── MOBILE LINK ── */
  const renderMobileLink = (item: NavItem, i: number) => {
    const active = isActive(item);
    const pillClass =
      'relative w-full flex items-center justify-center overflow-hidden ' +
      'py-2.5 px-3 rounded-xl font-heading font-black tracking-wide uppercase text-[11px] ' +
      'cursor-pointer transition-all duration-200 active:scale-[0.97] text-white';

    const pillBg = (
      <>
        {/* fondo negro con sutil brillo interno */}
        <span className="absolute inset-0 rounded-xl bg-black" />
        <span className="absolute top-0 left-1 right-1 h-[45%] rounded-t-xl bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />
        {active && (
          <span className="absolute inset-0 rounded-xl ring-1 ring-white/40 shadow-[0_0_10px_rgba(255,255,255,0.2)] pointer-events-none" />
        )}
      </>
    );

    const inner = (
      <>
        {pillBg}
        <span
          className="relative z-10 drop-shadow-[0_0_6px_rgba(255,255,255,0.9)]"
          style={{ color: '#fff', textShadow: '0 0 8px rgba(255,255,255,0.8), 0 0 16px rgba(255,255,255,0.4)' }}
        >
          {item.label}
        </span>
      </>
    );

    if (item.kind === 'section') {
      return (
        <motion.button
          key={i}
          onClick={() => goToSection(item.sectionId)}
          className={pillClass + ' border-none bg-transparent'}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.03, ease: 'easeOut' }}
        >
          {inner}
        </motion.button>
      );
    }
    return (
      <motion.div
        key={i}
        className="w-full"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: i * 0.03, ease: 'easeOut' }}
      >
        <Link href={item.href} onClick={() => setMobileMenuOpen(false)} className={pillClass + ' block text-center'}>
          {inner}
        </Link>
      </motion.div>
    );
  };

  return (
    <>
      {/* ── DESKTOP TOPBAR ─────────────────────────────── */}
      {/* top-8 = debajo del MarqueeBanner (h-8) */}
      <header className="hidden md:flex fixed top-8 left-0 right-0 z-50 h-14 items-stretch bg-black/95 border-b border-white/8 backdrop-blur-md">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-1.5 px-4 font-heading font-black tracking-[0.18em] uppercase shrink-0 border-r border-white/8"
        >
          <span className="text-white text-base leading-tight">AESGYM</span>
          <span className="gold-gradient-text text-base leading-tight">BOLIVIA</span>
        </Link>

        {/* Nav links — horizontal row, fill remaining width */}
        <nav className="flex flex-1 items-stretch overflow-hidden">
          {navLinks.map((item, i) => renderTopbarLink(item, i))}
        </nav>
      </header>

      {/* ── MOBILE TOPBAR ───────────────────────────────── */}
      {/* top-8 = debajo del MarqueeBanner (h-8) */}
      <div className="md:hidden fixed top-8 left-0 right-0 z-50 flex items-center justify-between px-5 h-14 bg-black/90 backdrop-blur-md border-b border-white/8">
        <Link href="/" className="flex items-center gap-1 font-heading font-black tracking-[0.2em] uppercase text-xl">
          <span className="text-white">AESGYM</span>
          <span className="gold-gradient-text">BOLIVIA</span>
        </Link>
        <button
          className="flex items-center justify-center w-11 h-11 rounded-full text-white hover:text-primary transition-all"
          onClick={() => setMobileMenuOpen(prev => !prev)}
          aria-label="Abrir/cerrar menú"
        >
          <Menu size={28} />
        </button>
      </div>

      {/* ── MOBILE DROPDOWN MENU ─────────────────────── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop — click fuera cierra */}
            <motion.div
              className="fixed inset-0 z-40 md:hidden"
              style={{ top: '5.5rem' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
            />

            {/* Panel compacto */}
            <motion.div
              className="fixed left-0 right-0 z-50 md:hidden border-b-2 border-red-600 shadow-[0_8px_40px_rgba(220,38,38,0.5)]"
              style={{
                top: '5.5rem',
                background: 'linear-gradient(135deg, #b91c1c 0%, #dc2626 40%, #ef4444 70%, #b91c1c 100%)',
              }}
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            >
              {/* Brillo superior */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-white/60 to-transparent pointer-events-none" />

              {/* Grid de links */}
              <div className="px-4 py-3 grid grid-cols-2 gap-2">
                {navLinks.map((item, i) => renderMobileLink(item, i))}
              </div>

              {/* CTA */}
              <div className="px-4 pb-3">
                <motion.a
                  href="https://wa.me/59161533893"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.15 }}
                  className="block w-full text-center bg-black text-white font-heading font-black tracking-widest uppercase py-3 px-6 rounded-sm text-sm border border-white/20 shadow-[0_0_12px_rgba(255,255,255,0.15)] hover:bg-white hover:text-black transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  INSCRÍBETE AHORA
                </motion.a>
              </div>

              {/* Brillo inferior */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
