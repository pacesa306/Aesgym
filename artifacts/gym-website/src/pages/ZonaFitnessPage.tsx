import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';
import {
  MapPin, Clock, ShoppingBag, Star, ChevronRight, X, ChevronLeft,
  ShoppingCart, Search, Plus, Minus, Trash2, Check, ArrowUp,
  ChevronDown, User, Phone, Package, MessageCircle, Send, Sparkles, Gift,
} from 'lucide-react';

// ─── REGALOS ─────────────────────────────────────────────────────────────────
const REGALOS = [
  { img: '/regalos/polera-daddy-aioli.jpg',      nombre: 'Camiseta Daddy Aioli',  detalle: 'Seamos Rivales — Edición limitada' },
  { img: '/regalos/shaker-evogen.jpg',            nombre: 'Shaker Evogen',          detalle: 'Botella mezcladora 700ml — Azul' },
  { img: '/regalos/shaker-insane-labz.jpg',       nombre: 'Shaker Insane Labz',     detalle: 'Botella mezcladora 700ml — Negro' },
  { img: '/regalos/gorra-daddy-aioli-blanca.jpg', nombre: 'Gorra Daddy Aioli',      detalle: 'Snapback blanca — Edición exclusiva' },
];

// ─── TIPOS ───────────────────────────────────────────────────────────────────
type Variante = { precio: string; detalle: string };
type CartItem = { img: string; nombre: string; precio: string; variante: string; qty: number };
type Producto = {
  img: string; nombre: string; precio: string; detalle: string;
  variantes?: Variante[];
  sucursales?: string[];
  badge?: 'Nuevo' | 'Más vendido';
};

// ─── SUCURSALES ──────────────────────────────────────────────────────────────
const TODAS_SUCURSALES = ['Banzer', 'Centro', 'Radial 17', 'Piraí', 'Satélite', 'Melchor Pinto', 'UTEPSA'];

// ─── DATOS DE PRODUCTOS ──────────────────────────────────────────────────────
const productosQuemaGrasa: Producto[] = [
  { img: '/quema-grasa/thermo-cuts-nutrex.webp',    nombre: 'Thermo Cuts Nutrex',    precio: '360BS', detalle: '120 Caps',   badge: 'Más vendido', sucursales: TODAS_SUCURSALES },
  { img: '/quema-grasa/athomx-lipo-smash.webp',     nombre: 'Athomx Lipo Smash',     precio: '280BS', detalle: '60 Serv.',  sucursales: ['Banzer','Centro','Radial 17','Satélite'] },
  { img: '/quema-grasa/carnitina-dragon-new.jpg',      nombre: 'Carnitina Dragon',       precio: '350BS', detalle: '500ML',    sucursales: ['Banzer','Centro','Radial 17','Piraí','Melchor Pinto'] },
  { img: '/quema-grasa/l-carnitina-nutrex-new.jpg',   nombre: 'L-Carnitina Nutrex',    precio: '330BS', detalle: '500ML',    badge: 'Nuevo', sucursales: TODAS_SUCURSALES },
  { img: '/quema-grasa/lipo6-black-ultra-new.jpg',    nombre: 'Lipo6 Black Ultra',     precio: '290BS', detalle: '60 Cps',   badge: 'Más vendido', sucursales: TODAS_SUCURSALES },
  { img: '/quema-grasa/lipo6-stim-free.webp',      nombre: 'Lipo6 Stim Free',       precio: '300BS', detalle: '60 Cps',   sucursales: ['Banzer','Centro','Radial 17'] },
  { img: '/quema-grasa/lipo6-diuretic-nutrex.webp',nombre: 'Lipo6 Diuretic Nutrex', precio: '280BS', detalle: '80 Cps',   sucursales: ['Banzer','Centro','Radial 17','Satélite'] },
  { img: '/quema-grasa/bpi-cla-carnitina.webp',    nombre: 'BPI CLA+Carnitina',     precio: '350BS', detalle: '50 Serv.', sucursales: ['Banzer','Centro','Radial 17','Piraí'] },
  { img: '/quema-grasa/lipo6-hers-nutrex.webp',    nombre: 'Lipo6 Hers Nutrex',     precio: '250BS', detalle: '60 Cps',   sucursales: ['Banzer','Centro','Satélite'] },
];

const productosAminoacidos: Producto[] = [
  { img: '/aminoacidos/beta-alanine-metabolic.webp', nombre: 'Beta Alanine Metabolic', precio: '250BS', detalle: '300gr',
    sucursales: ['Banzer','Centro','Radial 17'] },
  { img: '/aminoacidos/glutamina-pure-nutrex-new.jpg',  nombre: 'Glutamina Pure Nutrex',  precio: '300BS', detalle: '300gr · 60 Serv.',
    badge: 'Más vendido', sucursales: TODAS_SUCURSALES,
    variantes: [{ precio: '300BS', detalle: '300gr · 60 Serv.' }, { precio: '610BS', detalle: '1000gr · 200 Serv.' }] },
  { img: '/aminoacidos/eaa-hydratation-nutrex-new.jpg', nombre: 'EAA+Hydratation Nutrex', precio: '380BS', detalle: '30 Serv.',
    badge: 'Nuevo', sucursales: ['Banzer','Centro','Radial 17','Satélite'] },
  { img: '/aminoacidos/glutamina-scitec.webp',       nombre: 'Glutamina Scitec',       precio: '380BS', detalle: '600gr',
    sucursales: ['Banzer','Centro','Radial 17'] },
  { img: '/aminoacidos/bcaa-glutamina-scitec-new.jpg',  nombre: 'BCAA+Glutamina Scitec',  precio: '460BS', detalle: '600gr',
    sucursales: ['Banzer','Centro','Radial 17','Piraí'] },
  { img: '/aminoacidos/amino-charge-scitec-new.jpg',    nombre: 'Amino Charge Scitec',    precio: '410BS', detalle: '570gr · 30 Serv.',
    sucursales: ['Banzer','Centro','Radial 17','Satélite','Melchor Pinto'] },
  { img: '/aminoacidos/creatina-insane-labz.webp',   nombre: 'Creatina Insane Labz',   precio: '350BS', detalle: '60 Serv.',
    sucursales: ['Banzer','Centro','Radial 17'] },
  { img: '/aminoacidos/creatina-nutrex.webp',        nombre: 'Creatina Nutrex',        precio: '350BS', detalle: '300gr',
    badge: 'Más vendido', sucursales: TODAS_SUCURSALES,
    variantes: [{ precio: '350BS', detalle: '300gr' }, { precio: '750BS', detalle: '1000gr · 200 Serv.' }] },
  { img: '/aminoacidos/creatina-dragon-pharma.webp', nombre: 'Creatina Dragon Pharma', precio: '400BS', detalle: '300gr',
    sucursales: TODAS_SUCURSALES,
    variantes: [{ precio: '400BS', detalle: '300gr' }, { precio: '850BS', detalle: '1000gr · 200 Serv.' }] },
];

const productosGanadorPeso: Producto[] = [
  { img: '/ganador-de-peso/nitrohard.webp',           nombre: 'NitroHard',           precio: '550BS', detalle: '900gr',           badge: 'Más vendido', sucursales: TODAS_SUCURSALES },
  { img: '/ganador-de-peso/monsterone-darkness.webp', nombre: 'Monsterone Darkness', precio: '450BS', detalle: 'Ganador de Peso', sucursales: ['Banzer','Centro','Radial 17','Satélite'] },
  { img: '/ganador-de-peso/carnibol.webp',            nombre: 'Carnibol',            precio: '520BS', detalle: '900gr',           sucursales: ['Banzer','Centro','Radial 17'] },
  { img: '/ganador-de-peso/mister-fit.webp',          nombre: 'Mister Fit',          precio: '100BS', detalle: '1000gr',          badge: 'Nuevo', sucursales: ['Banzer','Centro','Radial 17','Piraí','Melchor Pinto','UTEPSA'] },
  { img: '/ganador-de-peso/vitargo-scitec.webp',      nombre: 'Vitargo Scitec',      precio: '250BS', detalle: '900gr · 30 Serv.',sucursales: ['Banzer','Centro','Radial 17'] },
];

const productosGorrasMedias: Producto[] = [
  { img: '/accesorios/gorra-dragon-pharma.jpg',     nombre: 'Gorra Dragon Pharma',  precio: '50BS', detalle: 'Camel / Negro',  badge: 'Más vendido', sucursales: TODAS_SUCURSALES },
  { img: '/accesorios/gorra-daddy-aioli-aesgym.jpg',nombre: 'Gorra Daddy Aioli',    precio: '50BS', detalle: 'Negro',          badge: 'Nuevo',       sucursales: TODAS_SUCURSALES },
  { img: '/accesorios/gorra-daddy-aioli-aesgym.jpg',nombre: 'Gorra Bolivia Fitness', precio: '60BS', detalle: 'Negro',                                sucursales: TODAS_SUCURSALES },
  { img: '/accesorios/medias-aesgym.jpg',           nombre: 'Medias Bolivia Fitness',precio: '40BS', detalle: 'Blanco / Negro',                       sucursales: TODAS_SUCURSALES },
];

const productosShorts: Producto[] = [
  { img: '/shorts/short-hombre-oliva-gris.jpg',    nombre: 'Short Hombre Bolivia Fitness', precio: '150BS', detalle: 'Oliva / Gris',          badge: 'Más vendido', sucursales: TODAS_SUCURSALES },
  { img: '/shorts/short-hombre-azul-negro.jpg',    nombre: 'Short Hombre Bolivia Fitness', precio: '150BS', detalle: 'Azul / Negro',           badge: 'Nuevo',       sucursales: TODAS_SUCURSALES },
  { img: '/shorts/short-damas-azul-naranja.jpg',   nombre: 'Short Damas Bolivia Fitness',  precio: '140BS', detalle: 'Azul / Naranja',                               sucursales: TODAS_SUCURSALES },
  { img: '/shorts/short-damas-negro-blanco.jpg',   nombre: 'Short Damas Bolivia Fitness',  precio: '140BS', detalle: 'Negro / Blanco',                               sucursales: TODAS_SUCURSALES },
];

const productosPoleras: Producto[] = [
  { img: '/poleras/oversize-aesgym-azul-negro.jpg',    nombre: 'Polera Oversize Bolivia Fitness Bodybuilding', precio: '200BS', detalle: 'Azul / Negro',   badge: 'Más vendido', sucursales: TODAS_SUCURSALES },
  { img: '/poleras/oversize-aesgym-marino.jpg',         nombre: 'Polera Oversize Bolivia Fitness Conquer',      precio: '200BS', detalle: 'Azul Marino',                         sucursales: TODAS_SUCURSALES },
  { img: '/poleras/oversize-aesgym-dragon-negro.jpg',   nombre: 'Polera Oversize Bolivia Fitness Dragon Negro', precio: '230BS', detalle: 'Negro',          badge: 'Nuevo',       sucursales: TODAS_SUCURSALES },
  { img: '/poleras/oversize-daddy-aioli.jpg',           nombre: 'Polera Oversize Daddy Aioli',         precio: '90BS',  detalle: 'Gris Oscuro',                         sucursales: TODAS_SUCURSALES },
  { img: '/poleras/oversize-dragon-pharma-blanco.jpg',  nombre: 'Polera Oversize Dragon Pharma',       precio: '230BS', detalle: 'Blanco',                              sucursales: TODAS_SUCURSALES },
];

const productosSoleras: Producto[] = [
  { img: '/soleras/solera-aesgym-black.jpg',              nombre: 'Solera Bolivia Fitness Modo Beast On', precio: '180BS', detalle: 'Negro',  badge: 'Más vendido', sucursales: TODAS_SUCURSALES },
  { img: '/soleras/solera-aesgym-bodybuilding-blue.jpg',  nombre: 'Solera Bolivia Fitness Bodybuilding',  precio: '150BS', detalle: 'Azul',   badge: 'Nuevo',       sucursales: TODAS_SUCURSALES },
  { img: '/soleras/solera-aesgym-bodybuilding-black.jpg', nombre: 'Solera Bolivia Fitness Bodybuilding',  precio: '150BS', detalle: 'Negro',                        sucursales: TODAS_SUCURSALES },
  { img: '/soleras/solera-dragon-pharma.jpg',             nombre: 'Solera Dragon Pharma',        precio: '230BS', detalle: 'Azul Marino',                  sucursales: TODAS_SUCURSALES },
];

const productos: Producto[] = [
  { img: '/suplementos/prot-whey-isolate-scitec.jpg', nombre: 'Whey Isolate Scitec',      precio: 'Consultar', detalle: 'Proteína Isolada',  badge: 'Más vendido', sucursales: TODAS_SUCURSALES },
  { img: '/suplementos/prot-whey-100-scitec.jpg',     nombre: '100% Whey Protein Scitec', precio: 'Consultar', detalle: 'Proteína Whey',     badge: 'Más vendido', sucursales: TODAS_SUCURSALES },
  { img: '/suplementos/prot-whey90-usn.jpg',          nombre: 'Proteína Whey 90 USN',     precio: 'Consultar', detalle: 'Premium Protein',                         sucursales: TODAS_SUCURSALES },
  { img: '/suplementos/prot-super-whey-integral.jpg', nombre: 'Super Whey IntegralMedica',precio: 'Consultar', detalle: 'Whey 100% Pure',                          sucursales: TODAS_SUCURSALES },
  { img: '/suplementos/prot-whey-pure-integral.jpg',  nombre: 'Whey 100% Pure Integral',  precio: 'Consultar', detalle: 'Proteína Whey',                           sucursales: TODAS_SUCURSALES },
  { img: '/suplementos/prot-protein-phorm.jpg',       nombre: 'Protein Phorm Dragon',     precio: 'Consultar', detalle: 'Proteína Blend',    badge: 'Nuevo',       sucursales: TODAS_SUCURSALES },
  { img: '/suplementos/prot-iso-rhorm.jpg',           nombre: 'ISO Rhorm Isolate Dragon', precio: 'Consultar', detalle: '100% Whey Isolate', badge: 'Nuevo',       sucursales: TODAS_SUCURSALES },
  { img: '/suplementos/prot-whey-phorm.jpg',          nombre: 'Whey Phorm Isolate Dragon',precio: 'Consultar', detalle: 'Whey Isolate',      badge: 'Nuevo',       sucursales: TODAS_SUCURSALES },
  { img: '/suplementos/prot-isojet-evogen.jpg',       nombre: 'Isojet Evogen',            precio: 'Consultar', detalle: 'Ultra-Pure Isolate',                      sucursales: TODAS_SUCURSALES },
];

// Catálogo unificado para buscador
const catalogoCompleto = [
  ...productos.map(p           => ({ ...p, categoria: 'Proteína',       seccion: 'proteinas' })),
  ...productosGanadorPeso.map(p=> ({ ...p, categoria: 'Ganador de Peso',seccion: 'ganador-de-peso' })),
  ...productosAminoacidos.map(p=> ({ ...p, categoria: 'Aminoácidos',    seccion: 'aminoacidos' })),
  ...productosQuemaGrasa.map(p => ({ ...p, categoria: 'Quema Grasa',    seccion: 'quema-grasa' })),
  ...productosSoleras.map(p    => ({ ...p, categoria: 'Soleras',        seccion: 'soleras' })),
  ...productosPoleras.map(p    => ({ ...p, categoria: 'Poleras',        seccion: 'poleras' })),
  ...productosShorts.map(p         => ({ ...p, categoria: 'Shorts',         seccion: 'shorts' })),
  ...productosGorrasMedias.map(p   => ({ ...p, categoria: 'Gorras & Medias', seccion: 'gorras-medias' })),
];

const categorias = [
  { nombre: 'Proteínas',        emoji: '🥛', desc: 'Whey, caseína, isolada, hidrolizada y vegana.',           productos: ['Whey Protein','Caseína','Proteína Isolada','Proteína Vegana','Egg Protein'],  color: 'from-blue-900/40 to-blue-950/20',    border: 'border-blue-500/30',   glow: 'shadow-[0_0_24px_rgba(59,130,246,0.15)]'  },
  { nombre: 'Pre-Entrenos',     emoji: '⚡', desc: 'Energía explosiva, foco mental y pump extremo.',           productos: ['C4 Original','Ghost Legend','Nitraflex','Bulk Black','Mr. Hyde'],             color: 'from-yellow-900/40 to-yellow-950/20', border: 'border-yellow-500/30', glow: 'shadow-[0_0_24px_rgba(234,179,8,0.15)]'   },
  { nombre: 'Creatina',         emoji: '💪', desc: 'Monohidratada, HCl y fórmulas avanzadas.',                productos: ['Creapure','Creatine HCl','Creatine Monohydrate','Kre-Alkalyn','Cell-Tech'],   color: 'from-red-900/40 to-red-950/20',      border: 'border-primary/30',    glow: 'shadow-[0_0_24px_rgba(220,38,38,0.15)]'   },
  { nombre: 'Aminoácidos',      emoji: '🔋', desc: 'BCAA, EAA, glutamina y más. Recuperación óptima.',        productos: ['BCAA 2:1:1','EAA Complex','Glutamina','Arginina','Beta-Alanina'],              color: 'from-green-900/40 to-green-950/20',  border: 'border-green-500/30',  glow: 'shadow-[0_0_24px_rgba(34,197,94,0.15)]'   },
  { nombre: 'Quemadores',       emoji: '🔥', desc: 'Termogénicos y fat burners para tu definición.',          productos: ['Hydroxycut','Lipo-6 Black','OxyShred','Burn-XT','Cellucor Super HD'],          color: 'from-orange-900/40 to-orange-950/20', border: 'border-orange-500/30', glow: 'shadow-[0_0_24px_rgba(249,115,22,0.15)]'  },
  { nombre: 'Vitaminas & Salud',emoji: '🌿', desc: 'Multivitamínicos, omega-3, vitamina D3 y bienestar.',     productos: ['Multivitamínico','Omega-3','Vitamina D3','Zinc + Magnesio','Colágeno'],         color: 'from-purple-900/40 to-purple-950/20', border: 'border-purple-500/30', glow: 'shadow-[0_0_24px_rgba(168,85,247,0.15)]'  },
  { nombre: 'Ganadores de Masa',emoji: '📈', desc: 'Mass gainers e hipercalóricos para maximizar tu volumen.',productos: ['Serious Mass','True-Mass','Mega Mass','Up Your Mass','Real Gains'],             color: 'from-indigo-900/40 to-indigo-950/20', border: 'border-indigo-500/30', glow: 'shadow-[0_0_24px_rgba(99,102,241,0.15)]'  },
  { nombre: 'Accesorios',       emoji: '🎽', desc: 'Shakers, guantes, cinturones y todo lo que necesitas.',   productos: ['Shakers','Guantes','Cinturones','Rodilleras','Straps'],                        color: 'from-zinc-800/40 to-zinc-900/20',     border: 'border-white/15',      glow: 'shadow-[0_0_24px_rgba(255,255,255,0.05)]' },
];

const marcas = ['Optimum Nutrition','MuscleTech','BSN','Dymatize','Cellucor','Ghost','Redcon1','Allmax','Rule1','EVL Nutrition','NutriFit Bolivia','NutreExplosion','Señor Maca'];

const FILTROS_RAPIDOS = [
  { label: 'Proteínas',         id: 'proteinas' },
  { label: 'Aminoácidos',       id: 'aminoacidos' },
  { label: 'Creatina',          id: 'aminoacidos' },
  { label: 'Quemadores',        id: 'quema-grasa' },
  { label: 'Ganadores',         id: 'ganador-de-peso' },
  { label: 'Soleras',           id: 'soleras' },
  { label: 'Poleras',           id: 'poleras' },
  { label: 'Shorts',            id: 'shorts' },
  { label: 'Gorras & Medias',   id: 'gorras-medias' },
];

// ─── FORMULARIO DE PEDIDO POR WHATSAPP ───────────────────────────────────────
// ─── MODAL REGALOS ───────────────────────────────────────────────────────────
function GiftModal({ productoPedido, onClose }: { productoPedido: Omit<CartItem,'qty'>; onClose: () => void }) {
  const [selected, setSelected] = useState<number | null>(null);

  const handleReclamar = () => {
    if (selected === null) return;
    const regalo = REGALOS[selected].nombre;
    const msg = `Hola! Quiero reclamar mi regalo por compra 🎁\n\n📦  Producto:  ${productoPedido.nombre}\n🎁  Regalo elegido:  ${regalo}`;
    window.open(`https://wa.me/59175666702?text=${encodeURIComponent(msg)}`, '_blank');
    onClose();
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/92 flex items-center justify-center p-4" onClick={onClose}>
      <motion.div initial={{ scale: 0.94, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.94, opacity: 0 }}
        transition={{ duration: 0.22 }}
        className="relative w-full max-w-sm bg-[#0d0d0d] border border-white/12 rounded-2xl overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.8)] max-h-[92vh] flex flex-col"
        onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/8 shrink-0">
          <div className="flex items-center gap-2">
            <Gift size={18} className="text-primary" />
            <span className="text-white font-heading font-black text-base tracking-wider">ELIGE TU REGALO</span>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-white/60 hover:text-white transition-all"><X size={15} /></button>
        </div>

        {/* Grid regalos */}
        <div className="flex-1 overflow-y-auto p-4">
          <p className="text-white/40 text-[10px] font-black tracking-widest uppercase mb-3">Lleva un producto y escoge un regalo gratis</p>
          <div className="grid grid-cols-2 gap-3">
            {REGALOS.map((r, i) => (
              <button key={i} onClick={() => setSelected(i)}
                className={`relative flex flex-col items-start text-left rounded-xl border overflow-hidden transition-all duration-200 ${selected === i ? 'border-primary shadow-[0_0_18px_rgba(220,38,38,0.45)] bg-primary/10' : 'border-white/12 bg-white/[0.03] hover:border-white/25'}`}>
                {selected === i && (
                  <div className="absolute top-2 right-2 z-10 w-5 h-5 rounded-full bg-primary flex items-center justify-center shadow">
                    <Check size={11} className="text-black" />
                  </div>
                )}
                <img src={r.img} alt={r.nombre} className="w-full aspect-square object-contain bg-black p-2" />
                <div className="px-2.5 py-2">
                  <p className={`font-black text-xs leading-tight ${selected === i ? 'text-primary' : 'text-white'}`}>{r.nombre}</p>
                  <p className="text-white/40 text-[10px] mt-0.5 leading-snug">{r.detalle}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Tu selección + botón */}
        <div className="px-5 pb-4 pt-3 border-t border-white/8 shrink-0 space-y-3">
          <div className="bg-white/[0.04] border border-white/8 rounded-xl px-4 py-3 space-y-1.5">
            <p className="text-white/35 text-[10px] font-black tracking-widest uppercase mb-2">Tu selección</p>
            <div className="flex items-center gap-2">
              <span className="text-base">📦</span>
              <span className="text-white text-xs font-bold truncate">{productoPedido.nombre}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-base">🎁</span>
              <span className={`text-xs font-bold truncate ${selected !== null ? 'text-primary' : 'text-white/30'}`}>
                {selected !== null ? REGALOS[selected].nombre : 'Aún no elegiste un regalo'}
              </span>
            </div>
          </div>
          <button onClick={handleReclamar} disabled={selected === null}
            className={`w-full flex items-center justify-center gap-2 font-black py-4 rounded-xl tracking-wider text-sm transition-all active:scale-[0.98] ${selected !== null ? 'bg-primary hover:bg-red-600 text-black shadow-[0_4px_24px_rgba(220,38,38,0.5)]' : 'bg-white/10 text-white/30 cursor-not-allowed'}`}>
            <FaWhatsapp size={18} /> Reclamar mi regalo
          </button>
          <button onClick={onClose} className="w-full text-white/30 text-xs font-bold pb-1 hover:text-white/50 transition-colors">
            Omitir y continuar comprando
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── FORMULARIO DE PEDIDO POR WHATSAPP ───────────────────────────────────────
interface OrderFormProps {
  cart: CartItem[];
  onClose: () => void;
  onSent: () => void;
}

function OrderForm({ cart, onClose, onSent }: OrderFormProps) {
  const [nombre, setNombre]     = useState('');
  const [telefono, setTelefono] = useState('');
  const [sucursal, setSucursal] = useState('');
  const [entrega, setEntrega]   = useState<'sucursal' | 'envio'>('sucursal');
  const [comentarios, setComentarios] = useState('');
  const [errors, setErrors]     = useState<Record<string,string>>({});

  const validate = () => {
    const e: Record<string,string> = {};
    if (!nombre.trim())   e.nombre   = 'Ingresa tu nombre';
    if (!telefono.trim()) e.telefono = 'Ingresa tu teléfono';
    if (!sucursal)        e.sucursal = 'Selecciona una sucursal';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSend = () => {
    if (!validate()) return;
    const lines = cart.map(c => `• ${c.nombre}${c.variante ? ` (${c.variante})` : ''} — ${c.precio} ×${c.qty}`).join('\n');
    const metodo = entrega === 'sucursal' ? `Recoger en sucursal: *${sucursal}*` : `Consultar envío (sucursal de referencia: *${sucursal}*)`;
    const msg = [
      `Hola! Quiero hacer un pedido 🛒`,
      ``,
      `*Datos del cliente:*`,
      `👤 Nombre: ${nombre}`,
      `📞 Teléfono: ${telefono}`,
      `📦 Entrega: ${metodo}`,
      ``,
      `*Productos:*`,
      lines,
      comentarios.trim() ? `\n*Comentarios:* ${comentarios.trim()}` : '',
      ``,
      `Por favor confirmar disponibilidad y precios. ¡Gracias! 💪`,
    ].filter(l => l !== undefined).join('\n');
    window.location.href = `https://wa.me/59175666702?text=${encodeURIComponent(msg)}`;
    onSent();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/92 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.94, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.94, opacity: 0 }}
        transition={{ duration: 0.22 }}
        className="relative w-full max-w-md bg-[#0d0d0d] border border-white/12 rounded-2xl overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.8)] max-h-[92vh] flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/8 shrink-0">
          <div className="flex items-center gap-2">
            <FaWhatsapp size={18} className="text-[#25D366]" />
            <span className="text-white font-heading font-black text-base tracking-wider">DATOS DEL PEDIDO</span>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-white/60 hover:text-white transition-all">
            <X size={15} />
          </button>
        </div>

        {/* Resumen del carrito */}
        <div className="px-6 pt-4 shrink-0">
          <p className="text-white/40 text-[10px] font-black tracking-widest uppercase mb-2">Tu pedido ({cart.reduce((s,c)=>s+c.qty,0)} productos)</p>
          <div className="bg-white/[0.04] border border-white/8 rounded-xl p-3 space-y-1 max-h-28 overflow-y-auto">
            {cart.map((item, i) => (
              <div key={i} className="flex items-center justify-between gap-2">
                <span className="text-white/70 text-xs truncate">{item.nombre}{item.variante ? ` (${item.variante})` : ''}</span>
                <span className="text-primary text-xs font-black shrink-0">×{item.qty}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Formulario */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {/* Nombre */}
          <div>
            <label className="flex items-center gap-1.5 text-white/50 text-[10px] font-black tracking-widest uppercase mb-1.5">
              <User size={10} /> Nombre completo *
            </label>
            <input
              type="text" value={nombre} onChange={e => { setNombre(e.target.value); setErrors(prev=>({...prev,nombre:''})); }}
              placeholder="Ej: Juan Pérez"
              className={`w-full bg-white/[0.07] border rounded-xl px-4 py-2.5 text-white text-sm placeholder:text-white/25 focus:outline-none focus:bg-white/[0.10] transition-all ${errors.nombre ? 'border-red-500/60' : 'border-white/15 focus:border-primary/60'}`}
            />
            {errors.nombre && <p className="text-red-400 text-[10px] mt-1">{errors.nombre}</p>}
          </div>

          {/* Teléfono */}
          <div>
            <label className="flex items-center gap-1.5 text-white/50 text-[10px] font-black tracking-widest uppercase mb-1.5">
              <Phone size={10} /> Teléfono *
            </label>
            <input
              type="tel" value={telefono} onChange={e => { setTelefono(e.target.value); setErrors(prev=>({...prev,telefono:''})); }}
              placeholder="Ej: 70000000"
              className={`w-full bg-white/[0.07] border rounded-xl px-4 py-2.5 text-white text-sm placeholder:text-white/25 focus:outline-none focus:bg-white/[0.10] transition-all ${errors.telefono ? 'border-red-500/60' : 'border-white/15 focus:border-primary/60'}`}
            />
            {errors.telefono && <p className="text-red-400 text-[10px] mt-1">{errors.telefono}</p>}
          </div>

          {/* Sucursal */}
          <div>
            <label className="flex items-center gap-1.5 text-white/50 text-[10px] font-black tracking-widest uppercase mb-1.5">
              <MapPin size={10} /> Sucursal de recojo *
            </label>
            <div className="relative">
              <select
                value={sucursal} onChange={e => { setSucursal(e.target.value); setErrors(prev=>({...prev,sucursal:''})); }}
                className={`w-full appearance-none bg-white/[0.07] border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:bg-white/[0.10] transition-all pr-9 ${errors.sucursal ? 'border-red-500/60 text-white' : 'border-white/15 focus:border-primary/60'} ${!sucursal ? 'text-white/25' : 'text-white'}`}
              >
                <option value="" disabled>Seleccionar sucursal…</option>
                {TODAS_SUCURSALES.map(s => <option key={s} value={s} className="bg-zinc-900 text-white">{s}</option>)}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
            </div>
            {errors.sucursal && <p className="text-red-400 text-[10px] mt-1">{errors.sucursal}</p>}
          </div>

          {/* Método de entrega */}
          <div>
            <label className="flex items-center gap-1.5 text-white/50 text-[10px] font-black tracking-widest uppercase mb-2">
              <Package size={10} /> Método de entrega
            </label>
            <div className="grid grid-cols-2 gap-2">
              {([['sucursal','Recoger en sucursal'],['envio','Consultar envío']] as const).map(([val, label]) => (
                <button
                  key={val} onClick={() => setEntrega(val)}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-black tracking-wide transition-all ${entrega === val ? 'bg-primary/20 border-primary/60 text-primary' : 'bg-white/[0.04] border-white/12 text-white/50 hover:border-white/25'}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Comentarios */}
          <div>
            <label className="flex items-center gap-1.5 text-white/50 text-[10px] font-black tracking-widest uppercase mb-1.5">
              <MessageCircle size={10} /> Comentarios adicionales
            </label>
            <textarea
              value={comentarios} onChange={e => setComentarios(e.target.value)}
              placeholder="Sabor, presentación, consulta especial…"
              rows={2}
              className="w-full bg-white/[0.07] border border-white/15 rounded-xl px-4 py-2.5 text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-primary/60 focus:bg-white/[0.10] transition-all resize-none"
            />
          </div>
        </div>

        {/* Acción */}
        <div className="px-6 pb-5 pt-2 border-t border-white/8 shrink-0">
          <button
            onClick={handleSend}
            className="w-full flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1ebe5d] text-black font-black py-4 rounded-xl transition-colors tracking-wider text-sm shadow-[0_4px_24px_rgba(37,211,102,0.4)] active:scale-[0.98]"
          >
            <Send size={18} /> Enviar pedido por WhatsApp
          </button>
          <p className="text-white/25 text-[10px] text-center mt-2">Te contactaremos para confirmar disponibilidad</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── CONFIRMACIÓN DE PEDIDO ───────────────────────────────────────────────────
function OrderConfirmation({ cart, onClose, onNewOrder }: { cart: CartItem[]; onClose: () => void; onNewOrder: () => void }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/92 flex items-center justify-center p-4" onClick={onClose}>
      <motion.div initial={{ scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.94, opacity: 0 }}
        transition={{ duration: 0.22 }}
        className="relative w-full max-w-sm bg-[#0d0d0d] border border-[#25D366]/40 rounded-2xl overflow-hidden shadow-[0_0_60px_rgba(37,211,102,0.2)] p-6"
        onClick={e => e.stopPropagation()}>
        <div className="text-center mb-5">
          <div className="w-16 h-16 rounded-full bg-[#25D366]/15 border border-[#25D366]/40 flex items-center justify-center mx-auto mb-4 shadow-[0_0_30px_rgba(37,211,102,0.3)]">
            <Check size={28} className="text-[#25D366]" />
          </div>
          <h3 className="text-white font-heading font-black text-xl mb-1">¡Pedido enviado!</h3>
          <p className="text-white/50 text-sm">Tu pedido fue enviado por WhatsApp. Te contactaremos para confirmar.</p>
        </div>
        {/* Resumen */}
        <div className="bg-white/[0.04] border border-white/8 rounded-xl p-4 mb-4">
          <p className="text-white/40 text-[10px] font-black tracking-widest uppercase mb-2">Resumen del pedido</p>
          <div className="space-y-1.5 max-h-40 overflow-y-auto">
            {cart.map((item, i) => (
              <div key={i} className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-white text-xs font-bold leading-tight">{item.nombre}</p>
                  {item.variante && <p className="text-white/40 text-[10px]">{item.variante}</p>}
                </div>
                <div className="text-right shrink-0">
                  <p className="text-primary text-xs font-black">{item.precio}</p>
                  <p className="text-white/40 text-[10px]">×{item.qty}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <button onClick={onNewOrder}
            className="w-full py-3 rounded-xl bg-white/5 border border-white/15 text-white font-black text-xs tracking-wider hover:bg-white/10 transition-all">
            Hacer otro pedido
          </button>
          <button onClick={onClose}
            className="w-full py-3 rounded-xl text-white/40 font-bold text-xs hover:text-white/60 transition-colors">
            Volver a la tienda
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── MODAL DE PRODUCTO ────────────────────────────────────────────────────────
function ProductModal({ items, index, categoria, onClose, onPrev, onNext, addToCart, onOpenCart, onOpenGift }: {
  items: Producto[]; index: number; categoria: string;
  onClose: () => void; onPrev: () => void; onNext: () => void;
  addToCart: (item: Omit<CartItem,'qty'>, qty: number) => void;
  onOpenCart: () => void;
  onOpenGift?: (item: Omit<CartItem,'qty'>) => void;
}) {
  const [qty, setQty]             = useState(1);
  const [added, setAdded]         = useState(false);
  const [varIdx, setVarIdx]       = useState(0);
  const prod = items[index];
  const varianteActual = prod.variantes?.[varIdx];
  const precioMostrar  = varianteActual?.precio ?? prod.precio;
  const detalleMostrar = varianteActual?.detalle ?? prod.detalle;

  useEffect(() => { setQty(1); setAdded(false); setVarIdx(0); }, [index]);

  const handleAddToCart = () => {
    addToCart({
      img: prod.img, nombre: prod.nombre,
      precio: precioMostrar,
      variante: varianteActual?.detalle ?? '',
    }, qty);
    setAdded(true);
    setTimeout(() => {
      setAdded(false); onClose();
      if (onOpenGift) onOpenGift({ img: prod.img, nombre: prod.nombre, precio: precioMostrar, variante: varianteActual?.detalle ?? '' });
      else onOpenCart();
    }, 900);
  };

  const handleWhatsApp = () => {
    const msg = `Hola, vengo de la tienda online de Bolivia Fitness. Quiero consultar/comprar: ${prod.nombre}.`;
    window.location.href = `https://wa.me/59175666702?text=${encodeURIComponent(msg)}`;
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}
      className="fixed inset-0 z-[80] bg-black/92 flex items-center justify-center p-4" onClick={onClose}>
      <motion.div initial={{ scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.94, opacity: 0 }} transition={{ duration: 0.2 }}
        className="relative w-full max-w-2xl bg-[#0d0d0d] border border-white/12 rounded-2xl overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.8)] flex flex-col md:flex-row max-h-[90vh]"
        onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-black/60 border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:border-white/40 transition-all" aria-label="Cerrar">
          <X size={16} />
        </button>
        {/* Imagen */}
        <div className="relative md:w-[52%] bg-black shrink-0 flex items-center justify-center min-h-[220px]">
          {/* Badge */}
          {prod.badge && (
            <div className={`absolute top-3 left-3 z-10 flex items-center gap-1 px-2.5 py-1 rounded-full text-[9px] font-black tracking-widest uppercase ${prod.badge === 'Nuevo' ? 'bg-blue-500 text-white' : 'bg-amber-400 text-black'}`}>
              {prod.badge === 'Nuevo' ? <Sparkles size={8} /> : <Star size={8} />} {prod.badge}
            </div>
          )}
          <AnimatePresence mode="wait">
            <motion.img key={prod.img} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 8 }} transition={{ duration: 0.18 }}
              src={prod.img} alt={prod.nombre} className="w-full h-full object-contain max-h-[60vw] md:max-h-[420px]" />
          </AnimatePresence>
          <button onClick={onPrev} className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/70 border border-white/15 flex items-center justify-center text-white/70 hover:text-primary hover:border-primary/50 transition-all" aria-label="Anterior"><ChevronLeft size={18} /></button>
          <button onClick={onNext} className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/70 border border-white/15 flex items-center justify-center text-white/70 hover:text-primary hover:border-primary/50 transition-all" aria-label="Siguiente"><ChevronRight size={18} /></button>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-white/30 text-[10px] font-black tracking-widest">{index + 1} / {items.length}</div>
        </div>
        {/* Info */}
        <div className="flex-1 flex flex-col justify-between p-5 md:p-6 overflow-y-auto">
          <div>
            <p className="text-primary text-[10px] font-black tracking-[0.3em] uppercase mb-2 drop-shadow-[0_0_6px_var(--color-primary)]">{categoria}</p>
            <AnimatePresence mode="wait">
              <motion.h2 key={prod.nombre} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}
                className="text-white font-heading font-black text-xl md:text-2xl leading-tight mb-1">{prod.nombre}</motion.h2>
            </AnimatePresence>
            <p className="text-white/45 text-sm mb-3">{detalleMostrar}</p>

            {/* Selector de variante */}
            {prod.variantes && prod.variantes.length > 1 && (
              <div className="mb-4">
                <p className="text-white/50 text-[10px] font-black tracking-widest uppercase mb-2">Presentación</p>
                <div className="flex flex-wrap gap-2">
                  {prod.variantes.map((v, i) => (
                    <button key={i} onClick={() => setVarIdx(i)}
                      className={`flex flex-col items-start px-3 py-2 rounded-xl border text-left transition-all ${varIdx === i ? 'bg-primary/20 border-primary/60 text-primary' : 'bg-white/[0.04] border-white/15 text-white/60 hover:border-white/30'}`}>
                      <span className="text-[11px] font-black">{v.precio}</span>
                      <span className="text-[10px] opacity-75">{v.detalle}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Precio */}
            <div className="inline-block bg-primary/15 border border-primary/40 rounded-xl px-4 py-2 mb-4">
              <p className="text-primary font-black text-lg drop-shadow-[0_0_8px_var(--color-primary)]">{precioMostrar}</p>
            </div>

            {/* Disponibilidad por sucursal */}
            {prod.sucursales && prod.sucursales.length > 0 && (
              <div className="mb-4">
                <p className="text-white/50 text-[10px] font-black tracking-widest uppercase mb-2">Disponible en</p>
                <div className="flex flex-wrap gap-1.5">
                  {prod.sucursales.map(s => (
                    <span key={s} className="flex items-center gap-1 bg-white/[0.05] border border-white/10 rounded-full px-2.5 py-1 text-[10px] text-white/60 font-bold">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#25D366] shrink-0" />{s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="h-px bg-white/8 mb-4" />

            {/* Cantidad */}
            <div className="mb-4">
              <p className="text-white/50 text-[10px] font-black tracking-widest uppercase mb-2">Cantidad</p>
              <div className="flex items-center gap-3">
                <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-9 h-9 rounded-xl border border-white/20 flex items-center justify-center text-white hover:border-primary/60 hover:text-primary transition-all active:scale-95"><Minus size={14} /></button>
                <span className="text-white font-heading font-black text-2xl w-10 text-center tabular-nums">{qty}</span>
                <button onClick={() => setQty(q => q + 1)} className="w-9 h-9 rounded-xl border border-white/20 flex items-center justify-center text-white hover:border-primary/60 hover:text-primary transition-all active:scale-95"><Plus size={14} /></button>
              </div>
            </div>
          </div>
          {/* Botones */}
          <div className="flex flex-col gap-2 mt-2">
            <button onClick={handleAddToCart}
              className={`flex items-center justify-center gap-2 w-full font-black text-sm tracking-wider uppercase py-3.5 rounded-xl transition-all duration-200 active:scale-[0.98] ${added ? 'bg-[#25D366] text-black shadow-[0_0_24px_rgba(37,211,102,0.5)]' : 'bg-[#25D366]/10 hover:bg-[#25D366] border border-[#25D366]/40 hover:border-[#25D366] text-[#25D366] hover:text-black shadow-[0_0_12px_rgba(37,211,102,0.1)] hover:shadow-[0_0_24px_rgba(37,211,102,0.35)]'}`}>
              {added ? <><Check size={18} /> ¡Añadido al carrito!</> : <><ShoppingCart size={18} /> Añadir al carrito {qty > 1 ? `(×${qty})` : ''}</>}
            </button>
            <button onClick={handleWhatsApp}
              className="flex items-center justify-center gap-2 w-full font-black text-sm tracking-wider uppercase py-3.5 rounded-xl border border-white/15 text-white/70 hover:border-white/40 hover:text-white hover:bg-white/5 transition-all active:scale-[0.98]">
              <FaWhatsapp size={18} className="text-[#25D366]" /> Consultar por WhatsApp
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── TARJETA DE PRODUCTO ──────────────────────────────────────────────────────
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
      <div className="group relative overflow-hidden rounded-2xl bg-black cursor-pointer"
        style={{ border: '1.5px solid rgba(255,255,255,0.18)', boxShadow: '0 0 0 1px rgba(255,255,255,0.06), 0 0 16px rgba(255,255,255,0.18), 0 0 28px rgba(220,38,38,0.12)' }}
        onClick={onView}>
        <div className="relative overflow-hidden bg-black">
          <div className="absolute inset-0 z-10 pointer-events-none rounded-t-2xl" style={{ boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.12), inset 0 1px 0 rgba(255,255,255,0.28)' }} />
          <img src={img} alt={nombre} loading="lazy" decoding="async" className="w-full h-auto block transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-400" />
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 bg-gradient-to-t from-primary/20 via-transparent to-transparent pointer-events-none" />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
            <div className="bg-primary text-black font-black text-xs tracking-[0.2em] uppercase px-5 py-2.5 rounded-full shadow-[0_0_30px_rgba(220,38,38,0.7)] translate-y-3 group-hover:translate-y-0 transition-transform duration-300">VER DETALLE</div>
          </div>
          {/* Badge precio */}
          <div className="absolute top-3 left-3">
            <span className="bg-primary text-black font-black text-[9px] tracking-[0.25em] uppercase px-2.5 py-1 rounded-full shadow-[0_0_12px_rgba(220,38,38,0.5)]">{precio}</span>
          </div>
          {/* Badge especial */}
          {badge && (
            <div className="absolute top-3 right-3">
              <span className={`flex items-center gap-1 font-black text-[9px] tracking-widest uppercase px-2 py-1 rounded-full ${badge === 'Nuevo' ? 'bg-blue-500 text-white' : 'bg-amber-400 text-black'}`}>
                {badge === 'Nuevo' ? <Sparkles size={7} /> : <Star size={7} />} {badge}
              </span>
            </div>
          )}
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
      {/* Botón añadir */}
      <button onClick={handleAdd}
        className={`flex items-center justify-center gap-2 w-full font-black text-xs tracking-[0.15em] uppercase py-3 rounded-xl transition-all duration-250 active:scale-[0.97] ${added ? 'bg-[#25D366] border-[#25D366] text-black shadow-[0_0_24px_rgba(37,211,102,0.5)]' : 'bg-[#25D366]/10 hover:bg-[#25D366] border border-[#25D366]/40 hover:border-[#25D366] text-[#25D366] hover:text-black shadow-[0_0_16px_rgba(37,211,102,0.1)] hover:shadow-[0_0_24px_rgba(37,211,102,0.4)]'}`}>
        {added ? <><Check size={14} /> ¡Agregado!</> : <><ShoppingCart size={14} /> Añadir al carrito</>}
      </button>
    </div>
  );
}

// ─── SECCIÓN DE PRODUCTOS ─────────────────────────────────────────────────────
function SeccionProductos({ id, titulo, subtitulo, desc, items, categoria, addToCart, onOpenCart, onOpenGift }: {
  id: string; titulo: string; subtitulo: string; desc: string;
  items: Producto[]; categoria: string;
  addToCart: (item: Omit<CartItem,'qty'>, qty: number) => void;
  onOpenCart: () => void;
  onOpenGift?: (item: Omit<CartItem,'qty'>) => void;
}) {
  const [modal, setModal] = useState<number | null>(null);

  useEffect(() => {
    if (modal === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape')      setModal(null);
      if (e.key === 'ArrowLeft')  setModal(i => i !== null ? (i - 1 + items.length) % items.length : null);
      if (e.key === 'ArrowRight') setModal(i => i !== null ? (i + 1) % items.length : null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modal, items.length]);

  return (
    <section id={id} className="pt-0 pb-16 md:pb-28 bg-[#050505] scroll-mt-24">
      <AnimatePresence>
        {modal !== null && (
          <ProductModal items={items} index={modal} categoria={categoria}
            onClose={() => setModal(null)}
            onPrev={() => setModal(i => i !== null ? (i - 1 + items.length) % items.length : null)}
            onNext={() => setModal(i => i !== null ? (i + 1) % items.length : null)}
            addToCart={addToCart} onOpenCart={onOpenCart} onOpenGift={onOpenGift} />
        )}
      </AnimatePresence>
      <div className="container mx-auto px-6 md:px-16">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-5 md:mb-10">
          <p className="text-primary font-heading font-bold text-sm tracking-widest uppercase mb-3 drop-shadow-[0_0_8px_var(--color-primary)]">Bolivia Fitness · Catálogo</p>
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
            <motion.div key={prod.img + prod.nombre} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ delay: i * 0.07, duration: 0.5 }}>
              <ProductCard img={prod.img} nombre={prod.nombre} precio={prod.precio} detalle={prod.variantes?.[0]?.detalle ?? prod.detalle} badge={prod.badge}
                onView={() => setModal(i)}
                onAddToCart={() => addToCart({ img: prod.img, nombre: prod.nombre, precio: prod.precio, variante: prod.variantes?.[0]?.detalle ?? '' }, 1)} />
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
          className="mt-14 md:mt-20 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="https://wa.me/59175666702" target="_blank" rel="noopener noreferrer"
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
  const [modalProt, setModalProt]             = useState<number | null>(null);

  // Carrito — persistido en localStorage
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('bf_cart');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });
  const [cartOpen, setCartOpen]           = useState(false);
  const [orderFormOpen, setOrderFormOpen] = useState(false);
  const [orderSent, setOrderSent]         = useState(false);
  const [sentCart, setSentCart]           = useState<CartItem[]>([]);
  const [giftModalOpen, setGiftModalOpen] = useState(false);
  const [giftTriggerItem, setGiftTriggerItem] = useState<Omit<CartItem,'qty'> | null>(null);
  const openGiftModal = useCallback((item: Omit<CartItem,'qty'>) => { setGiftTriggerItem(item); setGiftModalOpen(true); }, []);

  // Buscador
  const [searchQuery, setSearchQuery] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);

  // Back to top
  const [showBackTop, setShowBackTop] = useState(false);

  useEffect(() => {
    try { localStorage.setItem('bf_cart', JSON.stringify(cart)); } catch {}
  }, [cart]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setCartOpen(false); setModalProt(null); setOrderFormOpen(false); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (modalProt === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape')      setModalProt(null);
      if (e.key === 'ArrowLeft')  setModalProt(i => i !== null ? (i - 1 + productos.length) % productos.length : null);
      if (e.key === 'ArrowRight') setModalProt(i => i !== null ? (i + 1) % productos.length : null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalProt]);

  // Carrito
  const addToCart = useCallback((item: Omit<CartItem,'qty'>, qty = 1) => {
    setCart(prev => {
      const key = item.nombre + (item.variante ?? '');
      const existing = prev.find(c => c.nombre + (c.variante ?? '') === key);
      if (existing) return prev.map(c => c.nombre + (c.variante ?? '') === key ? { ...c, qty: c.qty + qty } : c);
      return [...prev, { ...item, qty }];
    });
  }, []);

  const removeFromCart = (nombre: string, variante: string) =>
    setCart(prev => prev.filter(c => !(c.nombre === nombre && c.variante === variante)));
  const updateQty = (nombre: string, variante: string, delta: number) =>
    setCart(prev => prev.map(c => c.nombre === nombre && c.variante === variante ? { ...c, qty: Math.max(1, c.qty + delta) } : c));
  const totalItems = cart.reduce((sum, c) => sum + c.qty, 0);

  const handleSendOrder = () => {
    if (!cart.length) return;
    setOrderFormOpen(true);
  };

  const handleOrderSent = () => {
    setSentCart([...cart]);
    setOrderFormOpen(false);
    setCartOpen(false);
    setOrderSent(true);
    setCart([]);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setSearchQuery('');
  };

  // Buscador
  const q = searchQuery.trim().toLowerCase();
  const isSearching = q.length >= 1;
  const filteredProducts = isSearching
    ? catalogoCompleto.filter(p =>
        p.nombre.toLowerCase().includes(q) ||
        p.detalle.toLowerCase().includes(q) ||
        p.categoria.toLowerCase().includes(q)
      )
    : [];

  // Sugerencias agrupadas para el dropdown
  const sugerencias = isSearching && filteredProducts.length > 0 && q.length < 3
    ? [...new Set(filteredProducts.map(p => p.categoria))].slice(0, 4)
    : [];

  return (
    <div className="min-h-screen bg-[#050505]">

      {/* ── MODALES ──────────────────────────────────────── */}
      <AnimatePresence>
        {orderFormOpen && <OrderForm cart={cart} onClose={() => setOrderFormOpen(false)} onSent={handleOrderSent} />}
      </AnimatePresence>
      <AnimatePresence>
        {orderSent && <OrderConfirmation cart={sentCart} onClose={() => setOrderSent(false)} onNewOrder={() => { setOrderSent(false); setCartOpen(true); }} />}
      </AnimatePresence>
      <AnimatePresence>
        {giftModalOpen && giftTriggerItem && (
          <GiftModal productoPedido={giftTriggerItem} onClose={() => setGiftModalOpen(false)} />
        )}
      </AnimatePresence>

      {/* ── DRAWER CARRITO ───────────────────────────────── */}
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
                    <p className="text-white/25 text-xs mt-1">Toca un producto para añadirlo</p>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.nombre + item.variante} className="flex gap-3 bg-white/[0.04] border border-white/8 rounded-xl p-3">
                      <img src={item.img} alt={item.nombre} className="w-14 h-14 object-cover rounded-lg shrink-0 bg-black" />
                      <div className="flex-1 min-w-0">
                        <p className="text-white font-bold text-xs leading-tight mb-0.5 truncate">{item.nombre}</p>
                        {item.variante && <p className="text-white/40 text-[10px] mb-0.5">{item.variante}</p>}
                        <p className="text-primary font-black text-xs">{item.precio}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <button onClick={() => updateQty(item.nombre, item.variante, -1)} className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:border-primary/50 hover:text-primary transition-all"><Minus size={10} /></button>
                          <span className="text-white font-black text-xs w-4 text-center">{item.qty}</span>
                          <button onClick={() => updateQty(item.nombre, item.variante, 1)} className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:border-primary/50 hover:text-primary transition-all"><Plus size={10} /></button>
                        </div>
                      </div>
                      <button onClick={() => removeFromCart(item.nombre, item.variante)} className="text-white/25 hover:text-primary transition-colors mt-0.5 shrink-0"><Trash2 size={14} /></button>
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
                  <button onClick={handleSendOrder}
                    className="w-full flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1ebe5d] text-black font-black py-4 rounded-xl transition-colors tracking-wider text-sm shadow-[0_4px_24px_rgba(37,211,102,0.4)] active:scale-[0.98]">
                    <FaWhatsapp size={20} /> Enviar pedido por WhatsApp
                  </button>
                  <p className="text-white/25 text-[10px] text-center">Te contactaremos para confirmar disponibilidad</p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── BOTÓN FLOTANTE CARRITO ────────────────────────── */}
      <motion.button onClick={() => setCartOpen(true)} whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-[85] w-14 h-14 rounded-full bg-primary flex items-center justify-center shadow-[0_4px_30px_rgba(220,38,38,0.5)] hover:bg-red-500 transition-colors" aria-label="Abrir carrito">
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

      {/* ── BOTÓN VOLVER ARRIBA ───────────────────────────── */}
      <AnimatePresence>
        {showBackTop && (
          <motion.button initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 left-6 z-[85] w-11 h-11 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white/70 hover:bg-white/20 hover:text-white transition-all backdrop-blur-sm" aria-label="Volver arriba">
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* ── MODAL PROTEÍNAS ──────────────────────────────── */}
      <AnimatePresence>
        {modalProt !== null && (
          <ProductModal items={productos} index={modalProt} categoria="Suplementación Profesional"
            onClose={() => setModalProt(null)}
            onPrev={() => setModalProt(i => i !== null ? (i - 1 + productos.length) % productos.length : null)}
            onNext={() => setModalProt(i => i !== null ? (i + 1) % productos.length : null)}
            addToCart={addToCart} onOpenCart={() => setCartOpen(true)} onOpenGift={openGiftModal} />
        )}
      </AnimatePresence>

      {/* ── HERO ─────────────────────────────────────── */}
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
            <p className="text-primary font-heading font-bold text-sm tracking-widest uppercase mb-3 drop-shadow-[0_0_8px_var(--color-primary)]">Bolivia Fitness · Suplementación Deportiva</p>
            <h1 className="text-5xl md:text-7xl font-heading font-black text-white leading-[0.9] drop-shadow-[0_2px_16px_rgba(255,255,255,0.15)] mb-2">ZONA</h1>
            <h1 className="text-5xl md:text-7xl font-heading font-black leading-[0.9] mb-5">
              <span className="text-primary drop-shadow-[0_0_24px_rgba(220,38,38,0.8)]">FITNESS</span><span className="text-white"> BOLIVIA</span>
            </h1>
            <p className="text-white/65 text-base leading-relaxed max-w-xl">La tienda de suplementación deportiva de Bolivia Fitness. Las mejores marcas internacionales y nacionales con asesoría experta.</p>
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
            <a href="https://wa.me/59175666702" target="_blank" rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-3 bg-primary text-black font-black py-4 px-6 rounded-xl hover:bg-white transition-colors tracking-wider text-sm shadow-[0_4px_24px_rgba(220,38,38,0.4)]">
              <FaWhatsapp size={20} /> Consultar
            </a>
          </motion.div>
        </div>
      </section>

      {/* ── BANNER REGALOS ────────────────────────────────── */}
      <section className="px-4 md:px-16 pb-2 md:pb-0">
        <div className="container mx-auto">
          <Link href="/regalos">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="relative overflow-hidden rounded-2xl border border-primary/40 bg-gradient-to-r from-primary/15 via-black to-zinc-900/60 px-5 py-4 flex items-center gap-4 cursor-pointer hover:border-primary/70 hover:bg-primary/10 transition-all duration-300 group shadow-[0_0_30px_rgba(220,38,38,0.15)]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              {/* Gift icons */}
              <div className="relative shrink-0 flex items-center justify-center w-11 h-11 rounded-xl bg-primary/20 border border-primary/40 shadow-[0_0_16px_rgba(220,38,38,0.3)]">
                <Gift size={22} className="text-primary drop-shadow-[0_0_8px_rgba(220,38,38,0.8)]" />
              </div>
              {/* Text */}
              <div className="flex-1 min-w-0">
                <p className="text-primary font-black text-sm tracking-wider leading-tight drop-shadow-[0_0_6px_rgba(220,38,38,0.5)]">
                  🎁 REGALO GRATIS CON TU COMPRA
                </p>
                <p className="text-white/50 text-xs mt-0.5 truncate">
                  Polera · Shaker Evogen · Shaker Insane Labz · Gorra — Elige el tuyo
                </p>
              </div>
              {/* Avatares de regalos */}
              <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                {REGALOS.map((r, i) => (
                  <img key={i} src={r.img} alt={r.nombre}
                    className="w-9 h-9 rounded-lg object-contain bg-black border border-white/10" />
                ))}
              </div>
              {/* Arrow */}
              <div className="shrink-0 text-primary/60 group-hover:text-primary group-hover:translate-x-1 transition-all">
                <ChevronRight size={18} />
              </div>
            </motion.div>
          </Link>
        </div>
      </section>

      {/* ── BUSCADOR STICKY + FILTROS RÁPIDOS ────────────── */}
      <div className="sticky top-0 z-50 bg-[#050505]/96 backdrop-blur-md border-b border-white/6 py-3 px-4 md:px-16">
        <div className="container mx-auto space-y-2">
          {/* Buscador */}
          <div className="relative max-w-xl mx-auto">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/35 pointer-events-none" />
            <input
              ref={searchRef}
              type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
              placeholder="Buscar: Whey, Lipo6, Creatina, Carnitina…"
              className="w-full bg-white/[0.07] border border-white/15 rounded-xl pl-10 pr-10 py-3 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-primary/60 focus:bg-white/[0.10] transition-all"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/35 hover:text-white transition-colors"><X size={15} /></button>
            )}
            {/* Dropdown sugerencias de categoría */}
            <AnimatePresence>
              {sugerencias.length > 0 && (
                <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}
                  className="absolute top-full left-0 right-0 mt-1 bg-[#111] border border-white/12 rounded-xl overflow-hidden shadow-xl z-50">
                  {sugerencias.map(cat => (
                    <button key={cat} onClick={() => { const s = catalogoCompleto.find(p=>p.categoria===cat)?.seccion ?? ''; scrollToSection(s); }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-left text-sm text-white/70 hover:bg-white/5 hover:text-white transition-colors">
                      <Search size={12} className="text-primary shrink-0" />
                      <span>Ver <span className="text-white font-bold">{cat}</span></span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {/* Filtros rápidos */}
          <div className="flex items-center gap-2 overflow-x-auto pb-0.5 scrollbar-hide max-w-xl mx-auto">
            {FILTROS_RAPIDOS.map(f => (
              <button key={f.label} onClick={() => scrollToSection(f.id)}
                className="shrink-0 px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/12 text-white/60 text-[11px] font-black tracking-wide hover:border-primary/50 hover:text-primary hover:bg-primary/8 transition-all whitespace-nowrap active:scale-95">
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── RESULTADOS DE BÚSQUEDA ────────────────────────── */}
      {isSearching && (
        <div className="bg-[#050505] border-b border-white/6 py-10">
          <div className="container mx-auto px-6 md:px-16">
            <p className="text-white/50 text-xs font-black tracking-widest uppercase mb-6">
              {filteredProducts.length} resultado{filteredProducts.length !== 1 ? 's' : ''} para{' '}
              "<span className="text-primary">{searchQuery}</span>"
            </p>
            {filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-white/30 font-bold text-sm">No encontramos ese producto.</p>
                <p className="text-white/20 text-xs mt-1">Prueba con otro nombre o contáctanos.</p>
                <a href={`https://wa.me/59175666702?text=${encodeURIComponent(`Hola! Busco: ${searchQuery}. ¿Tienen disponible?`)}`}
                  target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-4 bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] font-black text-xs px-5 py-2.5 rounded-xl hover:bg-[#25D366] hover:text-black transition-all">
                  <FaWhatsapp size={14} /> Consultar disponibilidad
                </a>
              </div>
            ) : (
              // Resultados agrupados por categoría
              Object.entries(
                filteredProducts.reduce<Record<string, typeof filteredProducts>>((acc, p) => {
                  (acc[p.categoria] ??= []).push(p);
                  return acc;
                }, {})
              ).map(([cat, prods]) => (
                <div key={cat} className="mb-8">
                  <div className="flex items-center gap-3 mb-4">
                    <p className="text-primary text-[10px] font-black tracking-widest uppercase">{cat}</p>
                    <div className="flex-1 h-px bg-white/8" />
                    <span className="text-white/30 text-[10px]">{prods.length} resultado{prods.length !== 1 ? 's' : ''}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                    {prods.map((prod, i) => (
                      <SearchResultCard key={prod.img + i} prod={prod} addToCart={addToCart} onOpenCart={() => setCartOpen(true)} onOpenGift={openGiftModal} />
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ── SUPLEMENTACIÓN PROFESIONAL ───────────────────── */}
      <section id="proteinas" className="pt-16 pb-16 md:pb-28 bg-[#050505] scroll-mt-24">
        <div className="container mx-auto px-6 md:px-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-5 md:mb-10">
            <p className="text-primary font-heading font-bold text-sm tracking-widest uppercase mb-3 drop-shadow-[0_0_8px_var(--color-primary)]">Bolivia Fitness · Catálogo</p>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <h2 className="text-3xl md:text-6xl font-heading font-black text-white leading-none">
                SUPLEMENTACIÓN<br /><span className="text-primary drop-shadow-[0_0_24px_rgba(220,38,38,0.7)]">PROFESIONAL</span>
              </h2>
              <p className="text-white/45 text-sm max-w-xs leading-relaxed">Toca cualquier producto para ver detalle, elegir presentación y añadir al carrito.</p>
            </div>
            <div className="mt-6 h-px bg-gradient-to-r from-primary/60 via-primary/20 to-transparent" />
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {productos.map((prod, i) => (
              <motion.div key={prod.img} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ delay: i * 0.07, duration: 0.5 }}>
                <ProductCard img={prod.img} nombre={prod.nombre} precio={prod.precio} detalle={prod.detalle} badge={prod.badge}
                  onView={() => setModalProt(i)}
                  onAddToCart={() => addToCart({ img: prod.img, nombre: prod.nombre, precio: prod.precio, variante: '' }, 1)} />
              </motion.div>
            ))}
          </div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
            className="mt-14 md:mt-20 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="https://wa.me/59175666702" target="_blank" rel="noopener noreferrer"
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

      {/* ── GANADOR DE PESO ──────────────────────────────── */}
      <SeccionProductos id="ganador-de-peso" titulo="GANADOR" subtitulo="DE PESO"
        desc="Hipercalóricos y mass gainers para maximizar tu volumen muscular."
        items={productosGanadorPeso} categoria="Ganador de Peso"
        addToCart={addToCart} onOpenCart={() => setCartOpen(true)} onOpenGift={openGiftModal} />

      {/* ── AMINOÁCIDOS ──────────────────────────────────── */}
      <SeccionProductos id="aminoacidos" titulo="AMINO" subtitulo="ÁCIDOS"
        desc="BCAA, EAA, glutamina y creatina. Recuperación y crecimiento muscular óptimos."
        items={productosAminoacidos} categoria="Aminoácidos"
        addToCart={addToCart} onOpenCart={() => setCartOpen(true)} onOpenGift={openGiftModal} />

      {/* ── QUEMA GRASA ──────────────────────────────────── */}
      <SeccionProductos id="quema-grasa" titulo="QUEMA" subtitulo="GRASA"
        desc="Termogénicos, fat burners y L-Carnitina para acelerar tu metabolismo y definición."
        items={productosQuemaGrasa} categoria="Quema Grasa"
        addToCart={addToCart} onOpenCart={() => setCartOpen(true)} onOpenGift={openGiftModal} />

      {/* ── SOLERAS ──────────────────────────────────────── */}
      <SeccionProductos id="soleras" titulo="SOLE" subtitulo="RAS"
        desc="Soleras Bolivia Fitness y Dragon Pharma. Entrena con estilo y representa tu marca."
        items={productosSoleras} categoria="Soleras"
        addToCart={addToCart} onOpenCart={() => setCartOpen(true)} onOpenGift={openGiftModal} />

      {/* ── POLERAS ──────────────────────────────────────── */}
      <SeccionProductos id="poleras" titulo="POLE" subtitulo="RAS"
        desc="Poleras Oversize Bolivia Fitness y Dragon Pharma. Comodidad y estilo para dentro y fuera del gym."
        items={productosPoleras} categoria="Poleras"
        addToCart={addToCart} onOpenCart={() => setCartOpen(true)} onOpenGift={openGiftModal} />

      {/* ── SHORTS ───────────────────────────────────────── */}
      <SeccionProductos id="shorts" titulo="SHOR" subtitulo="TS"
        desc="Shorts Bolivia Fitness para hombre y damas. Ligereza y estilo para cada entrenamiento."
        items={productosShorts} categoria="Shorts"
        addToCart={addToCart} onOpenCart={() => setCartOpen(true)} onOpenGift={openGiftModal} />

      {/* ── GORRAS & MEDIAS ──────────────────────────────── */}
      <SeccionProductos id="gorras-medias" titulo="GORRAS" subtitulo="& MEDIAS"
        desc="Gorras y medias Bolivia Fitness, Dragon Pharma y Daddy Aioli. El detalle que completa tu look."
        items={productosGorrasMedias} categoria="Gorras & Medias"
        addToCart={addToCart} onOpenCart={() => setCartOpen(true)} onOpenGift={openGiftModal} />

      {/* ── INFO RÁPIDA ──────────────────────────────────── */}
      <section className="py-8 md:py-16 border-y border-white/8 bg-white/[0.02]">
        <div className="container mx-auto px-6 md:px-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-10">
            {[
              { icon: <MapPin size={22} className="text-primary" />, titulo: 'En las sucursales', desc: 'Disponible en las 7 sucursales Bolivia Fitness. Compra antes o después de entrenar sin salir.' },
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

      {/* ── CATEGORÍAS ───────────────────────────────────── */}
      <section className="py-16 md:py-28">
        <div className="container mx-auto px-6 md:px-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10 md:mb-16">
            <p className="text-primary font-heading font-bold text-sm tracking-widest uppercase mb-3 drop-shadow-[0_0_8px_var(--color-primary)]">Bolivia Fitness · Catálogo Completo</p>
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

      {/* ── MARCAS ───────────────────────────────────────── */}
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

      {/* ── SUCURSALES ───────────────────────────────────── */}
      <section className="py-16 md:py-28">
        <div className="container mx-auto px-6 md:px-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8 md:mb-14">
            <p className="text-primary font-heading font-bold text-sm tracking-widest uppercase mb-3 drop-shadow-[0_0_8px_var(--color-primary)]">Bolivia Fitness · Ubicaciones</p>
            <h2 className="text-4xl font-heading font-bold text-white">ENCUÉNTRANOS EN <span className="text-primary drop-shadow-[0_0_18px_var(--color-primary)]">TU SUCURSAL</span></h2>
            <p className="text-white/50 text-sm mt-3 max-w-lg">La tienda está disponible dentro de todas las sucursales Bolivia Fitness.</p>
          </motion.div>
          <div className="flex flex-col gap-2 md:gap-4 mb-10 md:mb-16">
            {[
              { nombre: 'Banzer', dir: 'Av. Banzer' },
              { nombre: 'Centro', dir: 'Plaza 24 de Septiembre' },
              { nombre: 'Radial 17', dir: '2do anillo' },
              { nombre: 'Piraí', dir: 'Zona Piraí' },
              { nombre: 'Satélite', dir: 'Satélite Norte' },
              { nombre: 'Melchor Pinto', dir: 'Av. Melchor Pinto' },
              { nombre: 'UTEPSA', dir: 'Campus UTEPSA' },
            ].map((suc, i) => (
              <motion.div key={suc.nombre} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className="flex items-center gap-4 bg-white/[0.03] border border-white/8 rounded-xl px-5 py-4 hover:border-primary/30 hover:bg-primary/5 transition-all duration-200 group">
                <div className="w-8 h-8 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center shrink-0"><MapPin size={14} className="text-primary" /></div>
                <div>
                  <span className="text-white font-semibold text-sm group-hover:text-primary transition-colors duration-200">{suc.nombre}</span>
                  <p className="text-white/35 text-xs">{suc.dir}</p>
                </div>
                <div className="ml-auto"><span className="text-[10px] text-primary/70 font-black tracking-widest uppercase bg-primary/10 border border-primary/20 rounded-full px-2.5 py-1">Disponible</span></div>
              </motion.div>
            ))}
          </div>
          {/* CTA */}
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="relative overflow-hidden rounded-2xl border border-primary/50 bg-gradient-to-br from-primary/12 via-black to-zinc-900 shadow-[0_0_50px_rgba(220,38,38,0.2)] p-8">
            <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-primary/12 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-44 h-44 rounded-full bg-primary/8 blur-2xl pointer-events-none" />
            <div className="relative">
              <p className="text-primary text-[10px] font-black tracking-[0.4em] uppercase mb-3 drop-shadow-[0_0_6px_var(--color-primary)]">Bolivia Fitness · Tienda Oficial</p>
              <h3 className="text-white font-heading font-black text-2xl md:text-3xl leading-tight mb-3">Tu suplemento ideal,<br /><span className="text-primary drop-shadow-[0_0_14px_var(--color-primary)]">a un paso del gym.</span></h3>
              <p className="text-white/55 text-sm leading-relaxed mb-6 max-w-md">Síguenos en Instagram para ver productos, precios y promociones exclusivas.</p>
              <div className="flex flex-col gap-3 max-w-sm">
                <a href="https://www.instagram.com/zonafitness_bolivia" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 w-full bg-gradient-to-r from-[#E1306C] to-[#833AB4] text-white font-black py-4 px-6 rounded-xl hover:brightness-110 active:scale-95 transition-all duration-200 tracking-wider text-sm">
                  <FaInstagram size={20} /> Seguir @zonafitness_bolivia
                </a>
                <a href="https://wa.me/59175666702" target="_blank" rel="noopener noreferrer"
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

// ─── TARJETA DE RESULTADO DE BÚSQUEDA ────────────────────────────────────────
function SearchResultCard({ prod, addToCart, onOpenCart, onOpenGift }: {
  prod: Producto & { categoria: string };
  addToCart: (item: Omit<CartItem,'qty'>, qty: number) => void;
  onOpenCart: () => void;
  onOpenGift?: (item: Omit<CartItem,'qty'>) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <AnimatePresence>
        {open && (
          <ProductModal items={[prod]} index={0} categoria={prod.categoria}
            onClose={() => setOpen(false)} onPrev={() => {}} onNext={() => {}}
            addToCart={addToCart} onOpenCart={onOpenCart} onOpenGift={onOpenGift} />
        )}
      </AnimatePresence>
      <ProductCard img={prod.img} nombre={prod.nombre} precio={prod.precio}
        detalle={prod.variantes?.[0]?.detalle ?? prod.detalle} badge={prod.badge}
        onView={() => setOpen(true)}
        onAddToCart={() => addToCart({ img: prod.img, nombre: prod.nombre, precio: prod.precio, variante: prod.variantes?.[0]?.detalle ?? '' }, 1)} />
    </>
  );
}
