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
  { label: "Redes Sociales",  kind: 'page',    href: '/redes'             },
  { label: "Buzón de Sugerencias", kind: 'page',    href: '/buzon'             },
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

  // Cuando la ruta cambia a '/', ejecuta el scroll pendiente usando doble
  // requestAnimationFrame para garantizar que el DOM ya renderizó la página.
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
    const base =
      "relative text-[13px] font-bold tracking-widest uppercase px-4 py-2 rounded-full transition-all duration-200 " +
      (active
        ? "text-black bg-primary shadow-[0_0_14px_rgba(220,38,38,0.5)]"
        : "text-gray-300 hover:text-white hover:bg-white/8");

    const inner = (
      <>
        {item.label}
        {!active && (
          <motion.span
            className="absolute bottom-1 left-1/2 -translate-x-1/2 h-[2px] bg-primary rounded-full"
            initial={{ width: 0 }}
            whileHover={{ width: '60%' }}
            transition={{ duration: 0.2 }}
          />
        )}
      </>
    );

    if (item.kind === 'section') {
      return (
        <button key={i} onClick={() => goToSection(item.sectionId)} className={base}>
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

  const renderMobileLink = (item: NavItem, i: number) => {
    const active = isActive(item);

    const pillBase =
      "relative w-full flex items-center justify-center overflow-hidden " +
      "py-3.5 px-5 rounded-xl font-heading font-black tracking-widest uppercase text-sm " +
      "cursor-pointer transition-all duration-200 active:scale-[0.98] " +
      (active ? "text-white" : "text-white");

    const bg = active ? (
      <>
        <span className="absolute inset-0 bg-gradient-to-br from-red-400 via-primary to-red-800" />
        <span className="absolute top-0 left-2 right-2 h-[45%] rounded-t-xl bg-gradient-to-b from-white/30 to-transparent pointer-events-none" />
        <span className="absolute inset-0 rounded-xl border border-red-400/50 pointer-events-none
          shadow-[0_0_18px_rgba(220,38,38,0.6),0_0_36px_rgba(220,38,38,0.2)]" />
      </>
    ) : (
      <>
        <span className="absolute inset-0 bg-gradient-to-br from-red-500 via-primary to-red-800" />
        <span className="absolute top-0 left-2 right-2 h-[45%] rounded-t-xl bg-gradient-to-b from-white/25 to-transparent pointer-events-none" />
        <span className="absolute inset-0 rounded-xl border border-red-400/40 pointer-events-none
          shadow-[0_0_14px_rgba(220,38,38,0.45),0_0_28px_rgba(220,38,38,0.15)]" />
      </>
    );

    const inner = (
      <>
        {bg}
        <span className="relative z-10">{item.label}</span>
      </>
    );

    if (item.kind === 'section') {
      return (
        <motion.button
          key={i}
          onClick={() => goToSection(item.sectionId)}
          className={pillBase + " border-none bg-transparent"}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.06, ease: 'easeOut' }}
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
        transition={{ delay: i * 0.06, ease: 'easeOut' }}
      >
        <Link href={item.href} onClick={() => setMobileMenuOpen(false)} className={pillBase + " block text-center"}>
          {inner}
        </Link>
      </motion.div>
    );
  };

  return (
    <>
      <nav
        className={`fixed top-8 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'backdrop-blur-md bg-black/85 border-b border-white/8 shadow-[0_4px_30px_rgba(0,0,0,0.5)]' : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-1 font-heading font-black tracking-[0.2em] uppercase text-2xl shrink-0">
            <span className="text-white">AESGYM</span>
            <span className="gold-gradient-text">BOLIVIA</span>
          </Link>

          {/* Desktop nav — pill container */}
          <div className="hidden md:flex items-center gap-1 bg-white/5 border border-white/10 rounded-full px-2 py-1.5 backdrop-blur-sm">
            {navLinks.map((item, i) => renderDesktopLink(item, i))}
          </div>

          {/* Mobile burger */}
          <button
            className="md:hidden flex items-center justify-center w-12 h-12 rounded-full bg-transparent text-white hover:text-primary transition-all"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Abrir menú"
          >
            <Menu size={32} />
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
            {/* Background */}
            <div className="absolute inset-0 bg-black" />
            {/* Red accent bar */}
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

              {/* CTA button */}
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

            {/* Bottom label */}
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
