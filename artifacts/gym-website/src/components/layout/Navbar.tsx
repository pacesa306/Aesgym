import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

type NavItem =
  | { label: string; kind: 'page'; href: string }
  | { label: string; kind: 'section'; sectionId: string };

const navLinks: NavItem[] = [
  { label: "Inicio",                    kind: 'page',    href: '/'            },
  { label: "¿Quiénes somos?",           kind: 'section', sectionId: 'quienes-somos' },
  { label: "Sucursales",                kind: 'page',    href: '/sucursales'  },
  { label: "Promociones mes de julio",  kind: 'section', sectionId: 'promociones'   },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location, navigate] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const goToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    const scroll = () => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    if (location !== '/') {
      navigate('/');
      // Give the route time to render before scrolling
      setTimeout(scroll, 150);
    } else {
      scroll();
    }
  };

  const linkClass =
    "text-sm font-medium tracking-wider text-gray-300 hover:text-primary transition-colors uppercase";
  const mobileLinkClass =
    "text-2xl font-heading font-bold tracking-widest uppercase text-white hover:text-primary transition-colors";

  const renderLink = (item: NavItem, mobile = false) => {
    const cls = mobile ? mobileLinkClass : linkClass;
    if (item.kind === 'section') {
      return (
        <button
          key={item.label}
          onClick={() => goToSection(item.sectionId)}
          className={cls + " cursor-pointer bg-transparent border-none p-0"}
        >
          {item.label}
        </button>
      );
    }
    return (
      <Link
        key={item.label}
        href={item.href}
        onClick={() => setMobileMenuOpen(false)}
        className={cls}
      >
        {item.label}
      </Link>
    );
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'backdrop-blur-md bg-black/80 border-b border-white/10' : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-1 font-heading font-black tracking-[0.2em] uppercase text-2xl">
            <span className="text-white">AESGYM</span>
            <span className="gold-gradient-text">BOLIVIA</span>
          </Link>

          <div className="hidden md:flex gap-8">
            {navLinks.map(item => renderLink(item))}
          </div>

          <button
            className="md:hidden text-white hover:text-primary transition-colors"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={28} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 bg-black/95 z-50 flex flex-col items-center justify-center gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <button
              className="absolute top-6 right-6 text-white hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X size={32} />
            </button>

            {navLinks.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                {renderLink(item, true)}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
