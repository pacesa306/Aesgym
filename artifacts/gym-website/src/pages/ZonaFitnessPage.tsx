import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { MapPin, Clock, ShoppingBag, Star, ChevronRight, X, ChevronLeft, ShoppingCart, Search, Plus, Minus, Trash2 } from 'lucide-react';

// ─── TIPOS ────────────────────────────────────────────────────────────────────
type CartItem = { img: string; nombre: string; precio: string; qty: number; };

// ─── DATOS ────────────────────────────────────────────────────────────────────
const productosQuemaGrasa = [
  { img: '/quema-grasa/thermo-cuts-nutrex.png',   nombre: 'Thermo Cuts Nutrex',    precio: '360BS', detalle: '120 Caps'  },
  { img: '/quema-grasa/athomx-lipo-smash.png',    nombre: 'Athomx Lipo Smash',     precio: '280BS', detalle: '60 Serv.' },
  { img: '/quema-grasa/carnitina-dragon.png',      nombre: 'Carnitina Dragon',      precio: '350BS', detalle: '500ML'    },
  { img: '/quema-grasa/l-carnitina-nutrex.png',   nombre: 'L-Carnitina Nutrex',    precio: '330BS', detalle: '500ML'    },
  { img: '/quema-grasa/lipo6-black-ultra.png',    nombre: 'Lipo6 Black Ultra',     precio: '290BS', detalle: '60 Cps'   },
  { img: '/quema-grasa/lipo6-stim-free.png',      nombre: 'Lipo6 Stim Free',       precio: '300BS', detalle: '60 Cps'   },
  { img: '/quema-grasa/lipo6-diuretic-nutrex.png',nombre: 'Lipo6 Diuretic Nutrex',precio: '280BS', detalle: '80 Cps'   },
  { img: '/quema-grasa/bpi-cla-carnitina.png',    nombre: 'BPI CLA+Carnitina',     precio: '350BS', detalle: '50 Serv.' },
  { img: '/quema-grasa/lipo6-hers-nutrex.png',    nombre: 'Lipo6 Hers Nutrex',    precio: '250BS', detalle: '60 Cps'   },
];

const productosAminoacidos = [
  { img: '/aminoacidos/beta-alanine-metabolic.png',  nombre: 'Beta Alanine Metabolic',    precio: '250BS',        detalle: '300gr'                     },
  { img: '/aminoacidos/glutamina-pure-nutrex.png',   nombre: 'Glutamina Pure Nutrex',     precio: '300BS / 610BS',detalle: '300gr 60Serv. · 1000gr 200Serv.' },
  { img: '/aminoacidos/eaa-hydratation-nutrex.png',  nombre: 'EAA+Hydratation Nutrex',    precio: '380BS',        detalle: '30 Serv.'                  },
  { img: '/aminoacidos/glutamina-scitec.png',        nombre: 'Glutamina Scitec',          precio: '380BS',        detalle: '600gr'                     },
  { img: '/aminoacidos/bcaa-glutamina-scitec.png',   nombre: 'BCAA+Glutamina Scitec',     precio: '460BS',        detalle: '600Gr'                     },
  { img: '/aminoacidos/amino-charge-scitec.png',     nombre: 'Amino Charge Scitec',       precio: '410BS',        detalle: '570Gr · 30 Serv.'          },
  { img: '/aminoacidos/creatina-insane-labz.png',    nombre: 'Creatina Insane Labz',      precio: '350BS',        detalle: '60 Serv.'                  },
  { img: '/aminoacidos/creatina-nutrex.png',         nombre: 'Creatina Nutrex',           precio: '350BS / 750BS',detalle: '300Gr · 1000Gr 200Serv.'   },
  { img: '/aminoacidos/creatina-dragon-pharma.png',  nombre: 'Creatina Dragon Pharma',    precio: '400BS / 850BS',detalle: '300Gr · 1000Gr 200Serv.'   },
];

const productosGanadorPeso = [
  { img: '/ganador-de-peso/nitrohard.png',          nombre: 'NitroHard',          precio: '550BS', detalle: '900Gr'  },
  { img: '/ganador-de-peso/monsterone-darkness.png',nombre: 'Monsterone Darkness',precio: '450BS', detalle: ''       },
  { img: '/ganador-de-peso/carnibol.png',           nombre: 'Carnibol',           precio: '520BS', detalle: '900Gr'  },
  { img: '/ganador-de-peso/mister-fit.png',         nombre: 'Mister Fit',         precio: '100BS', detalle: '1000Gr' },
  { img: '/ganador-de-peso/vitargo-scitec.png',     nombre: 'Vitargo Scitec',     precio: '250BS', detalle: '900Gr · 30Serv.' },
];

const productos = [
  { img: '/suplementos/whey-isolate-scitec.png',   nombre: 'Whey Isolate Scitec',    categoria: 'Proteína Isolada', tag: 'MEJOR PRECIO' },
  { img: '/suplementos/whey-protein-scitec.png',   nombre: '100% Whey Protein Scitec',categoria: 'Proteína Whey',   tag: 'POPULAR'      },
  { img: '/suplementos/iso-pwdr-metabolic.png',    nombre: 'ISO PWDR Metabolic',     categoria: 'Proteína Isolada', tag: '0G AZÚCAR'    },
  { img: '/suplementos/whey-protein-nutrex.png',   nombre: 'Whey Protein Nutrex',    categoria: 'Proteína Whey',   tag: 'NATURAL'      },
  { img: '/suplementos/iso-fit-nutrex.png',        nombre: 'ISO FIT Nutrex',         categoria: '100% Whey Isolate',tag: 'PREMIUM'      },
  { img: '/suplementos/whey-100-pure-nutrex.png',  nombre: 'Whey 100% Pure Nutrex',  categoria: 'Proteína Whey',   tag: 'OFERTA'       },
  { img: '/suplementos/creatina-cell-tech.png',    nombre: 'Suplemento Zona Fitness',categoria: 'Alta Performance', tag: 'NUEVO'        },
];

// Catálogo unificado para buscador
const catalogoCompleto = [
  ...productos.map(p => ({ img: p.img, nombre: p.nombre, precio: 'Consultar', detalle: p.categoria })),
  ...productosGanadorPeso.map(p => ({ img: p.img, nombre: p.nombre, precio: p.precio, detalle: p.detalle || 'Ganador de Peso' })),
  ...productosAminoacidos.map(p => ({ img: p.img, nombre: p.nombre, precio: p.precio, detalle: p.detalle })),
  ...productosQuemaGrasa.map(p => ({ img: p.img, nombre: p.nombre, precio: p.precio, detalle: p.detalle })),
];

const categorias = [
  { nombre: 'Proteínas',       emoji: '🥛', desc: 'Whey, caseína, isolada, hidrolizada y vegana.',                  productos: ['Whey Protein','Caseína','Proteína Isolada','Proteína Vegana','Egg Protein'],  color: 'from-blue-900/40 to-blue-950/20',   border: 'border-blue-500/30',   glow: 'shadow-[0_0_24px_rgba(59,130,246,0.15)]'   },
  { nombre: 'Pre-Entrenos',    emoji: '⚡', desc: 'Energía explosiva, foco mental y pump extremo.',                  productos: ['C4 Original','Ghost Legend','Nitraflex','Bulk Black','Mr. Hyde'],              color: 'from-yellow-900/40 to-yellow-950/20',border: 'border-yellow-500/30', glow: 'shadow-[0_0_24px_rgba(234,179,8,0.15)]'    },
  { nombre: 'Creatina',        emoji: '💪', desc: 'Monohidratada, HCl y fórmulas avanzadas.',                       productos: ['Creapure','Creatine HCl','Creatine Monohydrate','Kre-Alkalyn','Cell-Tech'],    color: 'from-red-900/40 to-red-950/20',     border: 'border-primary/30',    glow: 'shadow-[0_0_24px_rgba(220,38,38,0.15)]'    },
  { nombre: 'Aminoácidos',     emoji: '🔋', desc: 'BCAA, EAA, glutamina y más. Recuperación óptima.',               productos: ['BCAA 2:1:1','EAA Complex','Glutamina','Arginina','Beta-Alanina'],               color: 'from-green-900/40 to-green-950/20', border: 'border-green-500/30',  glow: 'shadow-[0_0_24px_rgba(34,197,94,0.15)]'    },
  { nombre: 'Quemadores',      emoji: '🔥', desc: 'Termogénicos y fat burners para tu definición.',                 productos: ['Hydroxycut','Lipo-6 Black','OxyShred','Burn-XT','Cellucor Super HD'],           color: 'from-orange-900/40 to-orange-950/20',border: 'border-orange-500/30', glow: 'shadow-[0_0_24px_rgba(249,115,22,0.15)]'  },
  { nombre: 'Vitaminas & Salud',emoji:'🌿', desc: 'Multivitamínicos, omega-3, vitamina D3 y bienestar.',            productos: ['Multivitamínico','Omega-3','Vitamina D3','Zinc + Magnesio','Colágeno'],          color: 'from-purple-900/40 to-purple-950/20',border: 'border-purple-500/30', glow: 'shadow-[0_0_24px_rgba(168,85,247,0.15)]'  },
  { nombre: 'Ganadores de Masa',emoji:'📈', desc: 'Mass gainers e hipercalóricos para maximizar tu volumen.',       productos: ['Serious Mass','True-Mass','Mega Mass','Up Your Mass','Real Gains'],              color: 'from-indigo-900/40 to-indigo-950/20',border: 'border-indigo-500/30', glow: 'shadow-[0_0_24px_rgba(99,102,241,0.15)]'  },
  { nombre: 'Accesorios',      emoji: '🎽', desc: 'Shakers, guantes, cinturones y todo lo que necesitas.',          productos: ['Shakers','Guantes','Cinturones','Rodilleras','Straps'],                         color: 'from-zinc-800/40 to-zinc-900/20',   border: 'border-white/15',      glow: 'shadow-[0_0_24px_rgba(255,255,255,0.05)]'  },
];

const marcas = ['Optimum Nutrition','MuscleTech','BSN','Dymatize','Cellucor','Ghost','Redcon1','Allmax','Rule1','EVL Nutrition','NutriFit Bolivia','NutreExplosion','Señor Maca'];
const sucursalesConTienda = ['Banzer (Av. Banzer)','Radial 17 (2do anillo)','Centro (Plaza 24 de Septiembre)','Satélite Norte','Piraí','Melchor Pinto','UTEPSA'];

// ─── COMPONENTE TARJETA GENÉRICA ──────────────────────────────────────────────
function ProductCard({ img, nombre, precio, detalle, badge, onView, onAddToCart }: {
  img: string; nombre: string; precio: string; detalle: string;
  badge?: string; onView: () => void; onAddToCart: () => void;
}) {
  const [added, setAdded] = useState(false);
  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart();
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };
  return (
    <div className="flex flex-col gap-2">
      <div
        className="group relative overflow-hidden rounded-2xl bg-black cursor-pointer"
        style={{ border: '1.5px solid rgba(255,255,255,0.18)', boxShadow: '0 0 0 1px rgba(255,255,255,0.06), 0 0 16px rgba(255,255,255,0.18), 0 0 28px rgba(220,38,38,0.12)' }}
        onClick={onView}
      >
        <div className="relative overflow-hidden bg-black">
          <div className="absolute inset-0 z-10 pointer-events-none rounded-t-2xl" style={{ boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.12), inset 0 1px 0 rgba(255,255,255,0.28)' }} />
          <img src={img} alt={nombre} loading="lazy" className="w-full h-auto block transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-400" />
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 bg-gradient-to-t from-primary/20 via-transparent to-transparent pointer-events-none" />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
            <div className="bg-primary text-black font-black text-xs tracking-[0.2em] uppercase px-5 py-2.5 rounded-full shadow-[0_0_30px_rgba(220,38,38,0.7)] translate-y-3 group-hover:translate-y-0 transition-transform duration-300">VER DETALLE</div>
          </div>
          <div className="absolute top-3 left-3">
            <span className="bg-primary text-black font-black text-[9px] tracking-[0.25em] uppercase px-2.5 py-1 rounded-full shadow-[0_0_12px_rgba(220,38,38,0.5)]">{badge || precio}</span>
          </div>
        </div>
        <div className="px-5 py-4 flex items-center justify-between bg-gradient-to-r from-zinc-950 to-zinc-900/80">
          <div>
            <p className="text-white/40 text-[9px] font-black tracking-[0.3em] uppercase mb-0.5">{detalle}</p>
            <p className="text-white font-heading font-black text-sm leading-tight group-hover:text-primary transition-colors duration-300">{nombre}</p>
          </div>
          <div className="w-8 h-8 rounded-full border border-white/10 group-hover:border-primary/50 flex items-center justify-center shrink-0 transition-colors duration-300">
            <ChevronRight size={14} className="text-white/30 group-hover:text-primary transition-colors duration-300" />
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
      </div>
      <button
        onClick={handleAdd}
        className={`flex items-center justify-center gap-2 w-full font-black text-xs tracking-[0.15em] uppercase py-3 rounded-xl transition-all duration-250 active:scale-[0.97] ${added ? 'bg-[#25D366] border-[#25D366] text-black shadow-[0_0_24px_rgba(37,211,102,0.5)]' : 'bg-[#25D366]/10 hover:bg-[#25D366] border border-[#25D366]/40 hover:border-[#25D366] text-[#25D366] hover:text-black shadow-[0_0_16px_rgba(37,211,102,0.1)] hover:shadow-[0_0_24px_rgba(37,211,102,0.4)]'}`}
      >
        {added ? <><ShoppingCart size={16} /> ¡Agregado!</> : <><ShoppingCart size={16} /> COMPRAR</>}
      </button>
    </div>
  );
}

// ─── LIGHTBOX GENÉRICO ────────────────────────────────────────────────────────
function Lightbox({ items, index, categoria, onClose, onPrev, onNext }: {
  items: { img: string; nombre: string; precio: string }[];
  index: number; categoria: string;
  onClose: () => void; onPrev: () => void; onNext: () => void;
}) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[80] bg-black/97 flex items-center justify-center" onClick={onClose}>
      <button className="absolute top-5 right-5 w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white hover:text-primary hover:border-primary/50 transition-all z-10" onClick={onClose} aria-label="Cerrar"><X size={20} /></button>
      <button className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:text-primary hover:border-primary/50 transition-all z-10" onClick={e => { e.stopPropagation(); onPrev(); }} aria-label="Anterior"><ChevronLeft size={22} /></button>
      <motion.img key={index} initial={{ opacity: 0, scale: 0.93 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
        src={items[index].img} alt={items[index].nombre}
        className="max-h-[90vh] max-w-[90vw] object-contain rounded-xl shadow-[0_0_80px_rgba(220,38,38,0.2)]" onClick={e => e.stopPropagation()} />
      <button className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:text-primary hover:border-primary/50 transition-all z-10" onClick={e => { e.stopPropagation(); onNext(); }} aria-label="Siguiente"><ChevronRight size={22} /></button>
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center pointer-events-none">
        <p className="text-white/40 text-[10px] font-black tracking-[0.35em] uppercase mb-1">{categoria}</p>
        <p className="text-white font-heading font-black text-base tracking-wider">{items[index].nombre}</p>
        <p className="text-primary font-black text-lg mt-1">{items[index].precio}</p>
        <p className="text-white/30 text-xs mt-1">{index + 1} / {items.length}</p>
      </div>
    </motion.div>
  );
}

// ─── SECCIÓN DE PRODUCTOS ─────────────────────────────────────────────────────
function SeccionProductos({ titulo, subtitulo, desc, items, categoria, addToCart }: {
  titulo: string; subtitulo: string; desc: string;
  items: { img: string; nombre: string; precio: string; detalle: string }[];
  categoria: string;
  addToCart: (item: Omit<CartItem, 'qty'>) => void;
}) {
  const [lightbox, setLightbox] = useState<number | null>(null);
  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowLeft') setLightbox(i => i !== null ? (i - 1 + items.length) % items.length : null);
      if (e.key === 'ArrowRight') setLightbox(i => i !== null ? (i + 1) % items.length : null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, items.length]);

  return (
    <section className="pt-0 pb-16 md:pb-28 bg-[#050505]">
      <AnimatePresence>
        {lightbox !== null && (
          <Lightbox items={items} index={lightbox} categoria={categoria}
            onClose={() => setLightbox(null)}
            onPrev={() => setLightbox(i => i !== null ? (i - 1 + items.length) % items.length : null)}
            onNext={() => setLightbox(i => i !== null ? (i + 1) % items.length : null)} />
        )}
      </AnimatePresence>
      <div className="container mx-auto px-6 md:px-16">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-5 md:mb-10">
          <p className="text-primary font-heading font-bold text-sm tracking-widest uppercase mb-3 drop-shadow-[0_0_8px_var(--color-primary)]">Zona Fitness · Catálogo</p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="text-3xl md:text-6xl font-heading font-black text-white leading-none">
              {titulo}<br /><span className="text-primary drop-shadow-[0_0_24px_rgba(220,38,38,0.7)]">{subtitulo}</span>
            </h2>
            <p className="text-white/45 text-sm max-w-xs leading-relaxed">{desc}</p>
          </div>
          <div className="mt-6 h-px bg-gradient-to-r from-primary/60 via-primary/20 to-transparent" />
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {items.map((prod, i) => (
            <motion.div key={prod.img} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ delay: i * 0.07, duration: 0.5 }}>
              <ProductCard img={prod.img} nombre={prod.nombre} precio={prod.precio} detalle={prod.detalle || categoria}
                onView={() => setLightbox(i)} onAddToCart={() => addToCart({ img: prod.img, nombre: prod.nombre, precio: prod.precio })} />
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
          className="mt-14 md:mt-20 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="https://wa.me/59176321802" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-primary text-black font-black py-4 px-8 rounded-xl hover:bg-white transition-colors tracking-wider text-sm shadow-[0_4px_30px_rgba(220,38,38,0.4)]">
            <FaWhatsapp size={20} /> Consultar precios y disponibilidad
          </a>
          <a href="https://www.instagram.com/zonafitness_bolivia" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-white/5 border border-white/20 text-white font-bold py-4 px-8 rounded-xl hover:border-white/40 hover:bg-white/10 transition-all tracking-wider text-sm">
            <FaInstagram size={20} /> Ver más en Instagram
          </a>
        </motion.div>
      </div>
    </section>
  );
}

// ─── COMPONENTE PRINCIPAL ─────────────────────────────────────────────────────
export default function ZonaFitnessPage() {
  const [categoriaActiva, setCategoriaActiva] = useState<number | null>(null);
  const [lightboxProt, setLightboxProt] = useState<number | null>(null);

  // Carrito
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  // Buscador
  const [searchQuery, setSearchQuery] = useState('');

  // Keyboard: Escape cierra todo
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setCartOpen(false); setLightboxProt(null); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Lightbox proteínas
  useEffect(() => {
    if (lightboxProt === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxProt(null);
      if (e.key === 'ArrowLeft') setLightboxProt(i => i !== null ? (i - 1 + productos.length) % productos.length : null);
      if (e.key === 'ArrowRight') setLightboxProt(i => i !== null ? (i + 1) % productos.length : null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxProt]);

  // Cart functions
  const addToCart = useCallback((item: Omit<CartItem, 'qty'>) => {
    setCart(prev => {
      const existing = prev.find(c => c.nombre === item.nombre);
      if (existing) return prev.map(c => c.nombre === item.nombre ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { ...item, qty: 1 }];
    });
  }, []);

  const removeFromCart = (nombre: string) => setCart(prev => prev.filter(c => c.nombre !== nombre));
  const updateQty = (nombre: string, delta: number) =>
    setCart(prev => prev.map(c => c.nombre === nombre ? { ...c, qty: Math.max(1, c.qty + delta) } : c));
  const totalItems = cart.reduce((sum, c) => sum + c.qty, 0);

  const sendCartToWhatsApp = () => {
    if (cart.length === 0) return;
    const lines = cart.map(c => `• ${c.nombre} (${c.precio}) x${c.qty}`).join('\n');
    const msg = `Hola! Quiero hacer el siguiente pedido:\n\n${lines}\n\nPor favor confirmar disponibilidad y precios. ¡Gracias!`;
    window.open(`https://wa.me/59176321802?text=${encodeURIComponent(msg)}`, '_blank');
  };

  // Buscador
  const filteredProducts = searchQuery.trim().length > 1
    ? catalogoCompleto.filter(p => p.nombre.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];
  const isSearching = searchQuery.trim().length > 1;

  return (
    <div className="min-h-screen bg-[#050505]">

      {/* ── CARRITO DRAWER ────────────────────────────── */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm" onClick={() => setCartOpen(false)} />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed right-0 top-0 bottom-0 z-[91] w-full max-w-sm bg-[#0a0a0a] border-l border-white/10 flex flex-col shadow-[-8px_0_40px_rgba(0,0,0,0.6)]">

              {/* Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/8">
                <div className="flex items-center gap-2">
                  <ShoppingCart size={18} className="text-primary" />
                  <span className="text-white font-heading font-black text-base tracking-wider">MI PEDIDO</span>
                  {totalItems > 0 && <span className="bg-primary text-black text-[10px] font-black px-2 py-0.5 rounded-full">{totalItems}</span>}
                </div>
                <button onClick={() => setCartOpen(false)} className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-all">
                  <X size={16} />
                </button>
              </div>

              {/* Items */}
              <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center py-16">
                    <ShoppingCart size={40} className="text-white/15 mb-4" />
                    <p className="text-white/40 font-bold text-sm">Tu pedido está vacío</p>
                    <p className="text-white/25 text-xs mt-1">Agrega productos con el botón COMPRAR</p>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.nombre} className="flex gap-3 bg-white/[0.04] border border-white/8 rounded-xl p-3">
                      <img src={item.img} alt={item.nombre} className="w-14 h-14 object-cover rounded-lg shrink-0 bg-black" />
                      <div className="flex-1 min-w-0">
                        <p className="text-white font-bold text-xs leading-tight mb-0.5 truncate">{item.nombre}</p>
                        <p className="text-primary font-black text-xs">{item.precio}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <button onClick={() => updateQty(item.nombre, -1)} className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:border-primary/50 hover:text-primary transition-all">
                            <Minus size={10} />
                          </button>
                          <span className="text-white font-black text-xs w-4 text-center">{item.qty}</span>
                          <button onClick={() => updateQty(item.nombre, 1)} className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:border-primary/50 hover:text-primary transition-all">
                            <Plus size={10} />
                          </button>
                        </div>
                      </div>
                      <button onClick={() => removeFromCart(item.nombre)} className="text-white/25 hover:text-primary transition-colors mt-0.5 shrink-0">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Footer */}
              {cart.length > 0 && (
                <div className="px-5 py-4 border-t border-white/8 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-white/50 text-xs font-bold uppercase tracking-widest">{totalItems} producto{totalItems !== 1 ? 's' : ''}</span>
                    <button onClick={() => setCart([])} className="text-white/30 hover:text-primary text-xs font-bold transition-colors">Vaciar</button>
                  </div>
                  <button onClick={sendCartToWhatsApp}
                    className="w-full flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1ebe5d] text-black font-black py-4 rounded-xl transition-colors tracking-wider text-sm shadow-[0_4px_24px_rgba(37,211,102,0.4)] active:scale-[0.98]">
                    <FaWhatsapp size={20} />
                    Enviar pedido por WhatsApp
                  </button>
                  <p className="text-white/25 text-[10px] text-center">Te contactaremos para confirmar disponibilidad y precios</p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── BOTÓN FLOTANTE CARRITO ────────────────────── */}
      <motion.button
        onClick={() => setCartOpen(true)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-[85] w-14 h-14 rounded-full bg-primary flex items-center justify-center shadow-[0_4px_30px_rgba(220,38,38,0.5)] hover:bg-red-500 transition-colors"
        aria-label="Abrir carrito"
      >
        <ShoppingCart size={22} className="text-black" />
        <AnimatePresence>
          {totalItems > 0 && (
            <motion.span key={totalItems} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
              className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-white text-black text-[10px] font-black flex items-center justify-center shadow">
              {totalItems > 9 ? '9+' : totalItems}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* ── LIGHTBOX PROTEÍNAS ────────────────────────── */}
      <AnimatePresence>
        {lightboxProt !== null && (
          <Lightbox
            items={productos.map(p => ({ img: p.img, nombre: p.nombre, precio: 'Consultar' }))}
            index={lightboxProt} categoria="Suplementación Profesional"
            onClose={() => setLightboxProt(null)}
            onPrev={() => setLightboxProt(i => i !== null ? (i - 1 + productos.length) % productos.length : null)}
            onNext={() => setLightboxProt(i => i !== null ? (i + 1) % productos.length : null)} />
        )}
      </AnimatePresence>

      {/* ── HERO ──────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-10 pb-3 md:pt-24 md:pb-4">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-zinc-950 to-black" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-primary/8 blur-[100px] pointer-events-none" />
        <div className="relative container mx-auto px-6 md:px-16">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap gap-2 mb-6">
            <span className="inline-flex items-center gap-1.5 bg-primary/15 border border-primary/40 rounded-full px-4 py-1.5 text-xs font-black tracking-widest uppercase text-primary shadow-[0_0_12px_rgba(220,38,38,0.2)]"><ShoppingBag size={12} /> Tienda Oficial</span>
            <span className="inline-flex items-center gap-1.5 bg-white/5 border border-white/20 rounded-full px-4 py-1.5 text-xs font-black tracking-widest uppercase text-white/70"><MapPin size={12} /> Dentro del gym</span>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="mb-6">
            <p className="text-primary font-heading font-bold text-sm tracking-widest uppercase mb-3 drop-shadow-[0_0_8px_var(--color-primary)]">AESGYM · Partner Oficial de Suplementación</p>
            <h1 className="text-5xl md:text-7xl font-heading font-black text-white leading-[0.9] drop-shadow-[0_2px_16px_rgba(255,255,255,0.15)] mb-2">ZONA</h1>
            <h1 className="text-5xl md:text-7xl font-heading font-black leading-[0.9] mb-5">
              <span className="text-primary drop-shadow-[0_0_24px_rgba(220,38,38,0.8)]">FITNESS</span><span className="text-white"> BOLIVIA</span>
            </h1>
            <p className="text-white/65 text-base leading-relaxed max-w-xl">La tienda de suplementación deportiva dentro de AESGYM. Las mejores marcas internacionales y nacionales con asesoría experta.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }} className="grid grid-cols-3 gap-3 mb-8 max-w-lg">
            {[{ valor: '7', label: 'Sucursales' },{ valor: '+50', label: 'Marcas' },{ valor: '100%', label: 'Originales' }].map(s => (
              <div key={s.label} className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center">
                <p className="text-primary font-heading font-black text-2xl drop-shadow-[0_0_10px_var(--color-primary)]">{s.valor}</p>
                <p className="text-white/50 text-[10px] uppercase tracking-widest font-bold mt-0.5">{s.label}</p>
              </div>
            ))}
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }} className="flex flex-col sm:flex-row gap-3 max-w-md">
            <a href="https://www.instagram.com/zonafitness_bolivia" target="_blank" rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-3 bg-gradient-to-r from-[#E1306C] to-[#833AB4] text-white font-black py-4 px-6 rounded-xl hover:brightness-110 active:scale-95 transition-all duration-200 tracking-wider text-sm shadow-[0_4px_24px_rgba(225,48,108,0.4)]">
              <FaInstagram size={20} /> @zonafitness_bolivia
            </a>
            <a href="https://wa.me/59176321802" target="_blank" rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-3 bg-primary text-black font-black py-4 px-6 rounded-xl hover:bg-white transition-colors tracking-wider text-sm shadow-[0_4px_24px_rgba(220,38,38,0.4)]">
              <FaWhatsapp size={20} /> Consultar
            </a>
          </motion.div>
        </div>
      </section>

      {/* ── BUSCADOR ──────────────────────────────────── */}
      <div className="sticky top-0 z-50 bg-[#050505]/95 backdrop-blur-md border-b border-white/6 py-3 px-4 md:px-16">
        <div className="container mx-auto">
          <div className="relative max-w-xl mx-auto">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/35 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Buscar producto... (Ej: Whey, Lipo6, Creatina)"
              className="w-full bg-white/[0.06] border border-white/12 rounded-xl pl-10 pr-10 py-2.5 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-primary/50 focus:bg-white/[0.08] transition-all"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors">
                <X size={14} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── RESULTADOS DEL BUSCADOR ───────────────────── */}
      <AnimatePresence>
        {isSearching && (
          <motion.section initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="py-10 bg-[#050505] border-b border-white/6">
            <div className="container mx-auto px-6 md:px-16">
              <p className="text-white/50 text-xs font-black tracking-widest uppercase mb-6">
                {filteredProducts.length} resultado{filteredProducts.length !== 1 ? 's' : ''} para "<span className="text-primary">{searchQuery}</span>"
              </p>
              {filteredProducts.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-white/30 font-bold text-sm">No encontramos ese producto.</p>
                  <p className="text-white/20 text-xs mt-1">Prueba con otro nombre o contáctanos por WhatsApp.</p>
                  <a href={`https://wa.me/59176321802?text=${encodeURIComponent(`Hola! Busco: ${searchQuery}`)}`} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-4 bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] font-black text-xs px-5 py-2.5 rounded-xl hover:bg-[#25D366] hover:text-black transition-all">
                    <FaWhatsapp size={14} /> Consultar disponibilidad
                  </a>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                  {filteredProducts.map((prod, i) => (
                    <motion.div key={prod.img + i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                      <ProductCard img={prod.img} nombre={prod.nombre} precio={prod.precio} detalle={prod.detalle}
                        onView={() => {}} onAddToCart={() => addToCart({ img: prod.img, nombre: prod.nombre, precio: prod.precio })} />
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* ── SUPLEMENTACIÓN PROFESIONAL ────────────────── */}
      <section className="pt-16 pb-16 md:pb-28 bg-[#050505]">
        <div className="container mx-auto px-6 md:px-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-5 md:mb-10">
            <p className="text-primary font-heading font-bold text-sm tracking-widest uppercase mb-3 drop-shadow-[0_0_8px_var(--color-primary)]">Zona Fitness · Catálogo</p>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <h2 className="text-3xl md:text-6xl font-heading font-black text-white leading-none">SUPLEMENTACIÓN<br /><span className="text-primary drop-shadow-[0_0_24px_rgba(220,38,38,0.7)]">PROFESIONAL</span></h2>
              <p className="text-white/45 text-sm max-w-xs leading-relaxed">Toca cualquier producto para ver el detalle. Agrega al carrito y envía tu pedido por WhatsApp.</p>
            </div>
            <div className="mt-6 h-px bg-gradient-to-r from-primary/60 via-primary/20 to-transparent" />
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {productos.map((prod, i) => (
              <motion.div key={prod.img} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ delay: i * 0.07, duration: 0.5 }}>
                <ProductCard img={prod.img} nombre={prod.nombre} precio="Consultar" detalle={prod.categoria} badge={prod.tag}
                  onView={() => setLightboxProt(i)} onAddToCart={() => addToCart({ img: prod.img, nombre: prod.nombre, precio: 'Consultar' })} />
              </motion.div>
            ))}
          </div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
            className="mt-14 md:mt-20 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="https://wa.me/59176321802" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-primary text-black font-black py-4 px-8 rounded-xl hover:bg-white transition-colors tracking-wider text-sm shadow-[0_4px_30px_rgba(220,38,38,0.4)]">
              <FaWhatsapp size={20} /> Consultar precios y disponibilidad
            </a>
            <a href="https://www.instagram.com/zonafitness_bolivia" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-white/5 border border-white/20 text-white font-bold py-4 px-8 rounded-xl hover:border-white/40 hover:bg-white/10 transition-all tracking-wider text-sm">
              <FaInstagram size={20} /> Ver más en Instagram
            </a>
          </motion.div>
        </div>
      </section>

      {/* ── GANADOR DE PESO ───────────────────────────── */}
      <SeccionProductos titulo="GANADOR" subtitulo="DE PESO" desc="Hipercalóricos y mass gainers para maximizar tu volumen muscular."
        items={productosGanadorPeso} categoria="Ganador de Peso" addToCart={addToCart} />

      {/* ── AMINOÁCIDOS ───────────────────────────────── */}
      <SeccionProductos titulo="AMINO" subtitulo="ÁCIDOS" desc="BCAA, EAA, glutamina y creatina. Recuperación y crecimiento muscular óptimos."
        items={productosAminoacidos} categoria="Aminoácidos" addToCart={addToCart} />

      {/* ── QUEMA GRASA ───────────────────────────────── */}
      <SeccionProductos titulo="QUEMA" subtitulo="GRASA" desc="Termogénicos, fat burners y L-Carnitina para acelerar tu metabolismo y definición."
        items={productosQuemaGrasa} categoria="Quema Grasa" addToCart={addToCart} />

      {/* ── INFO RÁPIDA ───────────────────────────────── */}
      <section className="py-8 md:py-16 border-y border-white/8 bg-white/[0.02]">
        <div className="container mx-auto px-6 md:px-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-10">
            {[
              { icon: <MapPin size={22} className="text-primary" />, titulo: 'Dentro del Gym', desc: 'Disponible en las 7 sucursales AESGYM. Compra antes o después de entrenar sin salir.' },
              { icon: <Clock size={22} className="text-primary" />, titulo: 'Mismo Horario que el Gym', desc: 'Atención durante todo el horario de apertura de cada sucursal. Sin citas previas.' },
              { icon: <Star size={22} className="text-primary" />, titulo: 'Asesoría Experta Gratis', desc: 'Nuestros asesores te ayudan a elegir el suplemento ideal según tu objetivo.' },
            ].map((item, i) => (
              <motion.div key={item.titulo} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }} className="flex gap-4 items-start">
                <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0 shadow-[0_0_14px_rgba(220,38,38,0.15)]">{item.icon}</div>
                <div>
                  <p className="text-white font-heading font-black text-sm mb-1">{item.titulo}</p>
                  <p className="text-white/50 text-xs leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORÍAS ────────────────────────────────── */}
      <section className="py-16 md:py-28">
        <div className="container mx-auto px-6 md:px-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10 md:mb-16">
            <p className="text-primary font-heading font-bold text-sm tracking-widest uppercase mb-3 drop-shadow-[0_0_8px_var(--color-primary)]">Zona Fitness · Catálogo Completo</p>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white">NUESTRAS <span className="text-primary drop-shadow-[0_0_18px_var(--color-primary)]">CATEGORÍAS</span></h2>
            <p className="text-white/50 text-sm mt-3 max-w-lg">Toca cualquier categoría para ver los productos disponibles.</p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
            {categorias.map((cat, i) => (
              <motion.div key={cat.nombre} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className={`relative overflow-hidden rounded-2xl border bg-gradient-to-br cursor-pointer transition-all duration-300 ${cat.color} ${cat.border} ${cat.glow} ${categoriaActiva === i ? 'ring-2 ring-white/30' : ''}`}
                onClick={() => setCategoriaActiva(categoriaActiva === i ? null : i)}>
                <div className="p-4">
                  <div className="text-3xl mb-2">{cat.emoji}</div>
                  <p className="text-white font-heading font-black text-sm leading-tight mb-1">{cat.nombre}</p>
                  <p className="text-white/45 text-[11px] leading-snug mb-3">{cat.desc}</p>
                  <div className={`flex items-center gap-1 text-white/50 text-[10px] font-bold tracking-widest uppercase transition-all duration-300 ${categoriaActiva === i ? 'opacity-0 h-0 mb-0' : 'opacity-100'}`}>
                    <span>Ver productos</span><ChevronRight size={10} />
                  </div>
                  <AnimatePresence>
                    {categoriaActiva === i && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                        <div className="flex flex-col gap-1.5 pt-1">
                          {cat.productos.map(p => (
                            <div key={p} className="flex items-center gap-2">
                              <div className="w-1 h-1 rounded-full bg-primary shrink-0" />
                              <span className="text-white/70 text-[11px]">{p}</span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MARCAS ────────────────────────────────────── */}
      <section className="py-12 md:py-20 border-y border-white/8 bg-white/[0.015]">
        <div className="container mx-auto px-6 md:px-16">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8 text-center">
            <p className="text-white/40 text-[10px] font-black tracking-[0.4em] uppercase mb-2">Marcas disponibles</p>
            <h3 className="text-2xl font-heading font-black text-white">LAS MEJORES <span className="text-primary drop-shadow-[0_0_12px_var(--color-primary)]">MARCAS</span></h3>
          </motion.div>
          <div className="flex flex-wrap gap-2 justify-center">
            {marcas.map((marca, i) => (
              <motion.span key={marca} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
                className="bg-white/[0.05] border border-white/12 rounded-full px-4 py-2 text-white/70 text-xs font-bold tracking-widest uppercase hover:border-primary/40 hover:text-primary hover:bg-primary/5 transition-all duration-200 cursor-default">
                {marca}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* ── SUCURSALES CON TIENDA ──────────────────────── */}
      <section className="py-16 md:py-28">
        <div className="container mx-auto px-6 md:px-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8 md:mb-14">
            <p className="text-primary font-heading font-bold text-sm tracking-widest uppercase mb-3 drop-shadow-[0_0_8px_var(--color-primary)]">Zona Fitness · Ubicaciones</p>
            <h2 className="text-4xl font-heading font-bold text-white">ENCUÉNTRANOS EN <span className="text-primary drop-shadow-[0_0_18px_var(--color-primary)]">TU SUCURSAL</span></h2>
            <p className="text-white/50 text-sm mt-3 max-w-lg">La tienda está disponible dentro de todas las sucursales AESGYM. Sin excusas — compra tu suplemento al llegar al gym.</p>
          </motion.div>
          <div className="flex flex-col gap-2 md:gap-4 mb-10 md:mb-16">
            {sucursalesConTienda.map((suc, i) => (
              <motion.div key={suc} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className="flex items-center gap-4 bg-white/[0.03] border border-white/8 rounded-xl px-5 py-4 hover:border-primary/30 hover:bg-primary/5 transition-all duration-200 group">
                <div className="w-8 h-8 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(220,38,38,0.2)]"><MapPin size={14} className="text-primary" /></div>
                <span className="text-white font-semibold text-sm group-hover:text-primary transition-colors duration-200">{suc}</span>
                <div className="ml-auto"><span className="text-[10px] text-primary/70 font-black tracking-widest uppercase bg-primary/10 border border-primary/20 rounded-full px-2.5 py-1">Disponible</span></div>
              </motion.div>
            ))}
          </div>
          {/* Banner CTA */}
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="relative overflow-hidden rounded-2xl border border-primary/50 bg-gradient-to-br from-primary/12 via-black to-zinc-900 shadow-[0_0_50px_rgba(220,38,38,0.2)] p-8">
            <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-primary/12 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-44 h-44 rounded-full bg-primary/8 blur-2xl pointer-events-none" />
            <div className="relative">
              <p className="text-primary text-[10px] font-black tracking-[0.4em] uppercase mb-3 drop-shadow-[0_0_6px_var(--color-primary)]">Zona Fitness Bolivia · Partner Oficial AESGYM</p>
              <h3 className="text-white font-heading font-black text-2xl md:text-3xl leading-tight mb-3">Tu suplemento ideal,<br /><span className="text-primary drop-shadow-[0_0_14px_var(--color-primary)]">a un paso del gym.</span></h3>
              <p className="text-white/55 text-sm leading-relaxed mb-6 max-w-md">Síguenos en Instagram para ver productos disponibles, precios, promociones exclusivas y novedades.</p>
              <div className="flex flex-col gap-3 max-w-sm">
                <a href="https://www.instagram.com/zonafitness_bolivia" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 w-full bg-gradient-to-r from-[#E1306C] to-[#833AB4] text-white font-black py-4 px-6 rounded-xl hover:brightness-110 active:scale-95 transition-all duration-200 tracking-wider text-sm shadow-[0_4px_24px_rgba(225,48,108,0.35)]">
                  <FaInstagram size={20} /> Seguir @zonafitness_bolivia
                </a>
                <a href="https://wa.me/59176321802" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 w-full border border-white/20 text-white font-bold py-4 px-6 rounded-xl hover:border-white/50 hover:bg-white/5 transition-all tracking-wider text-sm">
                  <FaWhatsapp size={20} className="text-green-400" /> Consultar disponibilidad
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
