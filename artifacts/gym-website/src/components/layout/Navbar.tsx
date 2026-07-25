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
  { label: "Atletas",          kind: 'section', sectionId: 'atletas'       },
  { label: "Promociones",      kind: 'section', sectionId: 'promociones'   },
  { label: "¿Quiénes somos?", kind: 'section', sectionId: 'quienes-somos' },
  { label: "Nutricionista",    kind: 'page',    href: '/nutricionista'     },
  { label: "Suplementos",      kind: 'page',    href: '/suplementos'       },
  { label: "Redes Sociales",   kind: 'page',    href: '/redes'             },
  { label: "Buzón",            kind: 'page',    href: '/buzon'             },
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

  const isActive = (item: NavItem) =>
    item.kind === 'page' ? location === item.href : false;

  /* ────────────────────────────────────────────────
     DESKTOP TAB  — suelta, sin contenedor
  ──────────────────────────────────────────────── */
  const DesktopTab = ({ item, i }: { item: NavItem; i: number }) => {
    const active = isActive(item);

    const shared =
      'relative flex items-center whitespace-nowrap select-none cursor-pointer ' +
      'text-[11px] font-extrabold tracking-[0.12em] uppercase ' +
      'transition-colors duration-150 ' +
      (active
        ? 'text-white px-3.5 py-1.5 rounded-full '
        : 'text-white/65 hover:text-white px-2 py-1.5 ');

    const content = (
      <>
        {active && (
          /* Red pill — solid, with shine & glow */
          <>
            <span className="absolute inset-0 rounded-full bg-primary
              shadow-[0_0_12px_rgba(220,38,38,0.8),0_0_28px_rgba(220,38,38,0.35)]" />
            {/* glass shine top-half */}
            <span className="absolute top-0 left-1 right-1 h-1/2 rounded-t-full
              bg-gradient-to-b from-white/25 to-transparent pointer-events-none" />
            {/* subtle border */}
            <span className="absolute inset-0 rounded-full border border-white/20 pointer-events-none" />
          </>
        )}
        <span className="relative z-10">{item.label}</span>
      </>
    );

    if (item.kind === 'section')
      return (
        <button key={i} className={shared} onClick={() => goToSection(item.sectionId)}>
          {content}
        </button>
      );

    return (
      <Link key={i} href={item.href} className={shared}>
        {content}
      </Link>
    );
  };

  /* ────────────────────────────────────────────────
     MOBILE MENU LINK — decorative pill
  ──────────────────────────────────────────────── */
  const MobileLink = ({ item, i }: { item: NavItem; i: number }) => {
    const active = isActive(item);

    const pill =
      'relative flex items-center justify-center w-full ' +
      'py-3.5 px-5 rounded-xl overflow-hidden ' +
      'font-heading font-black tracking-widest uppercase text-sm ' +
      'cursor-pointer transition-all duration-200 active:scale-[0.98] ' +
      (active ? 'text-white' : 'text-white');

    const bg = active ? (
      <>
        <span className="absolute inset-0 bg-gradient-to-br from-red-400 via-primary to-red-800" />
        <span className="absolute top-0 left-2 right-2 h-[45%] rounded-t-xl bg-gradient-to-b from-white/30 to-transparent pointer-events-none" />
        <span className="absolute inset-0 rounded-xl border border-red-400/50 pointer-events-none" />
      </>
    ) : (
      <>
        <span className="absolute inset-0 bg-white/[0.05] rounded-xl" />
        <span className="absolute inset-0 rounded-xl border border-white/12 pointer-events-none" />
      </>
    );

    const inner = (
      <>
        {bg}
        <span className="relative z-10">{item.label}</span>
      </>
    );

    if (item.kind === 'section')
      return (
        <motion.button
          key={i}
          className={pill + ' border-none bg-transparent'}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.045, ease: 'easeOut' }}
          onClick={() => goToSection(item.sectionId)}
        >
          {inner}
        </motion.button>
      );

    return (
      <motion.div
        key={i}
        className="w-full"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: i * 0.045, ease: 'easeOut' }}
      >
        <Link href={item.href} onClick={() => setMobileMenuOpen(false)} className={pill + ' block text-center'}>
          {inner}
        </Link>
      </motion.div>
    );
  };

  /* ────────────────────────────────────────────────
     RENDER
  ──────────────────────────────────────────────── */
  return (
    <>
      {/* ── NAVBAR ── */}
      <nav
        className={`fixed top-8 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-black/90 backdrop-blur-md border-b border-white/8 shadow-[0_4px_24px_rgba(0,0,0,0.7)]'
            : 'bg-transparent'
        }`}
      >
        {/* top red line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

        <div className="w-full px-6 h-[60px] flex items-center gap-6">

          {/* Logo */}
          <Link
            href="/"
            className="shrink-0 font-heading font-black tracking-[0.18em] uppercase text-lg leading-none"
          >
            <span className="text-white">AESGYM</span>
            <span className="gold-gradient-text"> BOLIVIA</span>
          </Link>

          {/* ── DESKTOP TABS — floating, no container ── */}
          <div className="hidden xl:flex items-center gap-0.5 flex-1 min-w-0">
            {navLinks.map((item, i) => (
              <DesktopTab key={i} item={item} i={i} />
            ))}
          </div>

          {/* ── MOBILE / SMALL LAPTOP BURGER ── */}
          <div className="xl:hidden ml-auto shrink-0">
            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Abrir menú"
              className="relative flex items-center justify-center w-11 h-11 rounded-xl overflow-hidden
                active:scale-95 transition-transform duration-150
                shadow-[0_0_16px_rgba(220,38,38,0.55),0_0_32px_rgba(220,38,38,0.2)]"
            >
              <span className="absolute inset-0 bg-gradient-to-br from-red-400 via-primary to-red-800" />
              <span className="absolute inset-0 border border-red-300/40 rounded-xl" />
              <span className="absolute top-0 left-1 right-1 h-[42%] rounded-t-xl bg-gradient-to-b from-white/30 to-transparent" />
              <Menu size={20} strokeWidth={2.5} className="relative z-10 text-white" />
            </button>
          </div>

        </div>
      </nav>

      {/* ── MOBILE FULL-SCREEN MENU ── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-[55] flex flex-col overflow-y-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <div className="absolute inset-0 bg-black/97 backdrop-blur-sm" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-primary/8 blur-[70px] pointer-events-none" />
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

            {/* Header row */}
            <div className="relative flex justify-between items-center px-5 pt-12 pb-4 shrink-0">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="font-heading font-black tracking-[0.18em] uppercase text-lg"
              >
                <span className="text-white">AESGYM</span>
                <span className="gold-gradient-text"> BOLIVIA</span>
              </Link>
              <button
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Cerrar menú"
                className="relative flex items-center justify-center w-10 h-10 rounded-xl overflow-hidden
                  active:scale-95 transition-transform duration-150
                  shadow-[0_0_12px_rgba(220,38,38,0.5)]"
              >
                <span className="absolute inset-0 bg-gradient-to-br from-red-400 via-primary to-red-800" />
                <span className="absolute top-0 left-0.5 right-0.5 h-[42%] rounded-t-xl bg-gradient-to-b from-white/28 to-transparent" />
                <span className="absolute inset-0 border border-red-300/40 rounded-xl pointer-events-none" />
                <X size={18} strokeWidth={2.5} className="relative z-10 text-white" />
              </button>
            </div>

            {/* Links */}
            <div className="relative flex flex-col flex-1 px-5 pb-4 gap-2">
              {navLinks.map((item, i) => (
                <MobileLink key={i} item={item} i={i} />
              ))}

              {/* CTA */}
              <motion.a
                href="https://wa.me/59161533893"
                target="_blank"
                rel="noopener noreferrer"
                className="relative mt-2 w-full text-center font-heading font-black tracking-widest uppercase
                  py-4 px-6 rounded-xl text-black text-base overflow-hidden
                  active:scale-[0.98] transition-transform shadow-[0_0_20px_rgba(255,255,255,0.15)]"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.045 + 0.06 }}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="absolute inset-0 bg-white" />
                <span className="absolute top-0 left-2 right-2 h-[40%] rounded-t-xl bg-gradient-to-b from-white/50 to-transparent" />
                <span className="relative z-10">INSCRÍBETE AHORA</span>
              </motion.a>

              <motion.p
                className="text-center text-white/20 text-[10px] tracking-[0.3em] uppercase py-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55 }}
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
