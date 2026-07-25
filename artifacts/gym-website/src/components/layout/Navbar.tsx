import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

type NavItem =
  | { label: string; fullLabel?: string; kind: 'page'; href: string }
  | { label: string; fullLabel?: string; kind: 'section'; sectionId: string };

const navLinks: NavItem[] = [
  { label: "Inicio",         fullLabel: "Inicio",                  kind: 'page',    href: '/'              },
  { label: "Sucursales",     fullLabel: "Sucursales",               kind: 'page',    href: '/sucursales'    },
  { label: "Precios",        fullLabel: "Precios",                  kind: 'page',    href: '/precios'       },
  { label: "Atletas",        fullLabel: "Atletas",                  kind: 'section', sectionId: 'atletas'        },
  { label: "Promos",         fullLabel: "Promociones",              kind: 'section', sectionId: 'promociones'    },
  { label: "¿Quiénes?",     fullLabel: "¿Quiénes somos?",         kind: 'section', sectionId: 'quienes-somos'  },
  { label: "Nutricionista",  fullLabel: "Nutricionista",            kind: 'page',    href: '/nutricionista'     },
  { label: "Suplementos",    fullLabel: "Suplementos",              kind: 'page',    href: '/suplementos'       },
  { label: "Redes",          fullLabel: "Redes Sociales",           kind: 'page',    href: '/redes'             },
  { label: "Buzón",          fullLabel: "Buzón de Sugerencias",     kind: 'page',    href: '/buzon'             },
];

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

  /* ── Desktop tab ── */
  const renderDesktopLink = (item: NavItem, i: number) => {
    const active = isActive(item);

    const tabClass = `
      relative group flex items-center justify-center
      text-[10.5px] font-black tracking-wider uppercase
      px-2.5 py-1.5 rounded-full cursor-pointer
      transition-all duration-200 select-none
      ${active ? 'text-black' : 'text-gray-300 hover:text-white'}
    `;

    const inner = (
      <>
        {/* Active: red gradient + glow */}
        {active && (
          <span className="absolute inset-0 rounded-full z-0
            bg-gradient-to-br from-red-400 via-primary to-red-800
            shadow-[0_0_16px_rgba(220,38,38,0.9),0_0_36px_rgba(220,38,38,0.4),inset_0_1px_0_rgba(255,255,255,0.3)]
          ">
            {/* glass shine top */}
            <span className="absolute top-0 left-1 right-1 h-[45%] rounded-t-full bg-gradient-to-b from-white/35 to-transparent" />
          </span>
        )}

        {/* Hover glow */}
        {!active && (
          <span className="absolute inset-0 rounded-full z-0
            opacity-0 group-hover:opacity-100 transition-opacity duration-200
            bg-gradient-to-br from-white/10 via-white/5 to-transparent
            border border-white/20
            shadow-[0_0_10px_rgba(255,255,255,0.07)]
          " />
        )}

        <span className="relative z-10 whitespace-nowrap">{item.label}</span>
      </>
    );

    if (item.kind === 'section') {
      return <button key={i} onClick={() => goToSection(item.sectionId)} className={tabClass}>{inner}</button>;
    }
    return <Link key={i} href={item.href} className={tabClass}>{inner}</Link>;
  };

  /* ── Mobile menu link — same decorative pill style ── */
  const renderMobileLink = (item: NavItem, i: number) => {
    const active = isActive(item);
    const label = item.fullLabel ?? item.label;

    const pillClass = `
      relative flex items-center justify-center
      w-full py-3.5 px-5 rounded-xl
      font-heading font-black tracking-widest uppercase text-sm
      cursor-pointer transition-all duration-200 active:scale-[0.98]
      overflow-hidden
      ${active
        ? 'text-black shadow-[0_0_20px_rgba(220,38,38,0.7),0_0_40px_rgba(220,38,38,0.3)]'
        : 'text-white hover:text-black'
      }
    `;

    const bgActive = (
      <>
        <span className="absolute inset-0 bg-gradient-to-br from-red-400 via-primary to-red-800 z-0" />
        {/* glass shine */}
        <span className="absolute top-0 left-2 right-2 h-[45%] rounded-t-xl bg-gradient-to-b from-white/30 to-transparent z-10 pointer-events-none" />
        {/* border glow */}
        <span className="absolute inset-0 rounded-xl border border-red-400/60 z-10 pointer-events-none" />
      </>
    );

    const bgHover = (
      <>
        <span className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/0
          group-hover:from-red-500 group-hover:via-primary group-hover:to-red-800
          transition-all duration-250 rounded-xl z-0" />
        <span className="absolute inset-0 rounded-xl border border-white/15 group-hover:border-red-400/50 transition-colors duration-200 z-10 pointer-events-none" />
        <span className="absolute top-0 left-2 right-2 h-[45%] rounded-t-xl bg-gradient-to-b from-white/10 to-transparent z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
        {/* subtle bg */}
        <span className="absolute inset-0 bg-white/[0.04] rounded-xl z-0" />
      </>
    );

    const content = (
      <>
        {active ? bgActive : bgHover}
        <span className="relative z-20">{label}</span>
      </>
    );

    if (item.kind === 'section') {
      return (
        <motion.button
          key={i}
          onClick={() => goToSection(item.sectionId)}
          className={pillClass + ' group border-none bg-transparent'}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05, ease: 'easeOut' }}
        >
          {content}
        </motion.button>
      );
    }
    return (
      <motion.div
        key={i}
        className="w-full"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: i * 0.05, ease: 'easeOut' }}
      >
        <Link href={item.href} onClick={() => setMobileMenuOpen(false)} className={pillClass + ' group block text-center'}>
          {content}
        </Link>
      </motion.div>
    );
  };

  return (
    <>
      {/* Navbar sits below the 32px MarqueeBanner */}
      <nav
        className={`fixed top-8 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'backdrop-blur-md bg-black/90 border-b border-white/8 shadow-[0_4px_30px_rgba(0,0,0,0.6)]'
            : 'bg-gradient-to-b from-black/60 to-transparent'
        }`}
      >
        {/* Decorative top line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-2">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-1 font-heading font-black tracking-[0.18em] uppercase text-lg shrink-0">
            <span className="text-white">AESGYM</span>
            <span className="gold-gradient-text">BOLIVIA</span>
          </Link>

          {/* Desktop nav pill — all tabs */}
          <div className="hidden lg:flex items-center gap-0.5 flex-1 justify-center
            bg-gradient-to-b from-white/[0.07] to-white/[0.03]
            border border-white/12 rounded-full px-2 py-1.5
            backdrop-blur-sm
            shadow-[0_2px_20px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.08)]
          ">
            {navLinks.map((item, i) => renderDesktopLink(item, i))}
          </div>

          {/* Mobile burger — shiny red button */}
          <button
            className="lg:hidden relative flex items-center justify-center w-11 h-11 rounded-xl overflow-hidden
              transition-all duration-200 active:scale-95 shrink-0
              shadow-[0_0_18px_rgba(220,38,38,0.6),0_0_36px_rgba(220,38,38,0.25)]
            "
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Abrir menú"
          >
            <span className="absolute inset-0 bg-gradient-to-br from-red-400 via-primary to-red-800" />
            <span className="absolute inset-0 border border-red-400/60 rounded-xl" />
            {/* glass shine */}
            <span className="absolute top-0 left-1 right-1 h-[45%] rounded-t-xl bg-gradient-to-b from-white/35 to-transparent" />
            <Menu size={20} strokeWidth={2.5} className="relative z-10 text-white" />
          </button>
        </div>
      </nav>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-[55] flex flex-col overflow-y-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* Dark bg */}
            <div className="absolute inset-0 bg-black/97 backdrop-blur-sm" />

            {/* Decorative red glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-primary/10 blur-[80px] pointer-events-none" />
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent" />

            {/* Close row */}
            <div className="relative flex justify-between items-center px-5 pt-12 pb-4 shrink-0">
              <Link href="/" onClick={() => setMobileMenuOpen(false)}
                className="font-heading font-black tracking-[0.18em] uppercase text-lg"
              >
                <span className="text-white">AESGYM</span>
                <span className="gold-gradient-text"> BOLIVIA</span>
              </Link>
              <button
                className="relative flex items-center justify-center w-10 h-10 rounded-xl overflow-hidden
                  shadow-[0_0_14px_rgba(220,38,38,0.5)]
                  active:scale-95 transition-all duration-150
                "
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Cerrar menú"
              >
                <span className="absolute inset-0 bg-gradient-to-br from-red-400 via-primary to-red-800" />
                <span className="absolute top-0 left-0.5 right-0.5 h-[45%] rounded-t-xl bg-gradient-to-b from-white/30 to-transparent" />
                <span className="absolute inset-0 border border-red-400/50 rounded-xl" />
                <X size={18} strokeWidth={2.5} className="relative z-10 text-white" />
              </button>
            </div>

            {/* Nav links grid */}
            <div className="relative flex flex-col flex-1 px-5 pb-4 gap-2">
              {navLinks.map((item, i) => renderMobileLink(item, i))}

              {/* CTA */}
              <motion.a
                href="https://wa.me/59161533893"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.05 + 0.08 }}
                className="relative mt-2 w-full text-center font-heading font-black tracking-widest uppercase py-4 px-6 rounded-xl text-black text-base overflow-hidden active:scale-[0.98] transition-all"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="absolute inset-0 bg-white" />
                <span className="absolute top-0 left-2 right-2 h-[40%] rounded-t-xl bg-gradient-to-b from-white/60 to-transparent" />
                <span className="absolute inset-0 border border-white/40 rounded-xl" />
                <span className="relative z-10">INSCRÍBETE AHORA</span>
              </motion.a>

              <motion.p
                className="relative text-center text-white/25 text-[10px] tracking-[0.3em] uppercase py-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                AESGYM BOLIVIA · SINCE 2010
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
