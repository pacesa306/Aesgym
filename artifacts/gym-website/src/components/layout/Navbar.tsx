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
    const pillClass =
      'relative w-full flex items-center justify-center overflow-hidden ' +
      'py-3.5 px-5 rounded-2xl font-heading font-black tracking-widest uppercase text-[15px] ' +
      'cursor-pointer transition-all duration-200 active:scale-[0.97] text-white';

    const pillBg = (
      <>
        <span className="absolute inset-0 bg-gradient-to-br from-red-500 via-primary to-red-900" />
        <span className="absolute top-0 left-2 right-2 h-[45%] rounded-t-2xl bg-gradient-to-b from-white/30 to-transparent pointer-events-none" />
        <span className="absolute inset-0 rounded-2xl border border-red-300/40 pointer-events-none" />
        <span className="absolute inset-0 rounded-2xl shadow-[0_0_18px_rgba(220,38,38,0.5),0_0_36px_rgba(220,38,38,0.18)] pointer-events-none" />
      </>
    );

    const inner = (
      <>
        {pillBg}
        <span className="relative z-10">{item.label}</span>
      </>
    );

    if (item.kind === 'section') {
      return (
        <motion.button
          key={i}
          onClick={() => goToSection(item.sectionId)}
          className={pillClass + ' border-none bg-transparent'}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.055, ease: 'easeOut' }}
        >
          {inner}
        </motion.button>
      );
    }
    return (
      <motion.div
        key={i}
        className="w-full"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: i * 0.055, ease: 'easeOut' }}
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
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Abrir menú"
        >
          <Menu size={28} />
        </button>
      </div>

      {/* ── MOBILE FULL-SCREEN MENU ─────────────────────── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col md:hidden"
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

            {/* Close */}
            <div className="relative flex justify-end p-6">
              <button
                className="flex items-center justify-center w-10 h-10 rounded-full border border-white/20 text-white hover:text-primary hover:border-primary/50 transition-all"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Cerrar menú"
              >
                <X size={22} />
              </button>
            </div>

            {/* Links */}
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
