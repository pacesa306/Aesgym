import React, { useState } from 'react';
import { useParams, Link, useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Clock, Phone, ArrowLeft, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { FaWhatsapp, FaInstagram, FaFacebook, FaTiktok } from 'react-icons/fa';
import { branches } from '@/data/branches';

export default function SucursalDetailPage() {
  const params = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const branch = branches.find(b => b.id === params.id);
  
  if (!branch) {
    setLocation('/sucursales');
    return null;
  }

  const images = branch.images ?? [];
  const heroImage = branch.cardImage ?? (images[0] ?? null);

  const openLightbox = (i: number) => setLightboxIndex(i);
  const closeLightbox = () => setLightboxIndex(null);
  const prevImage = () => setLightboxIndex(i => i !== null ? (i - 1 + images.length) % images.length : null);
  const nextImage = () => setLightboxIndex(i => i !== null ? (i + 1) % images.length : null);

  return (
    <section className="py-24 bg-[#050505] min-h-screen">
      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            onClick={closeLightbox}
          >
            <button
              className="absolute top-5 right-5 text-white hover:text-primary transition-colors z-10"
              onClick={closeLightbox}
            >
              <X size={32} />
            </button>
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-primary transition-colors z-10 p-2"
              onClick={e => { e.stopPropagation(); prevImage(); }}
            >
              <ChevronLeft size={40} />
            </button>
            <motion.img
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              src={images[lightboxIndex]}
              alt={`${branch.name} - foto ${lightboxIndex + 1}`}
              className="max-h-[90vh] max-w-[90vw] object-contain rounded-sm"
              onClick={e => e.stopPropagation()}
            />
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-primary transition-colors z-10 p-2"
              onClick={e => { e.stopPropagation(); nextImage(); }}
            >
              <ChevronRight size={40} />
            </button>
            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-gray-500 text-sm tracking-wider">
              {lightboxIndex + 1} / {images.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container mx-auto px-6">
        <Link href="/sucursales" className="inline-flex items-center gap-2 text-gray-400 hover:text-primary transition-colors text-sm font-medium tracking-wide mb-12">
          <ArrowLeft size={16} /> VOLVER A SUCURSALES
        </Link>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col lg:flex-row gap-10"
        >
          {/* LEFT COLUMN */}
          <div className="w-full lg:w-1/2 flex flex-col gap-4">
            <div className={`relative w-full overflow-hidden rounded-sm bg-zinc-900 ${branch.imageAspect} ${branch.accentGlow}`}>
              {heroImage ? (
                <img
                  src={heroImage}
                  alt={branch.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-zinc-600 font-heading tracking-wider uppercase text-sm">Foto de Sucursal</span>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black via-black/80 to-transparent" />
              
              {branch.promo && (
                <div className="absolute top-4 right-4 bg-primary text-black font-bold px-3 py-1 text-sm rounded-sm tracking-wide shadow-lg">
                  {branch.promo}
                </div>
              )}
              
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h1 className="text-2xl md:text-3xl font-heading font-bold text-white tracking-wide">
                  {branch.name}
                </h1>
              </div>
            </div>
            
            <div className="glass-card rounded-sm p-5 flex items-start gap-3 mt-2">
              <MapPin className="text-primary shrink-0 mt-0.5" size={20} />
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-500 mb-1">Dirección</p>
                <p className="text-white text-sm">{branch.address}</p>
              </div>
            </div>
            
            <div className="glass-card rounded-sm p-5 flex items-start gap-3">
              <Clock className="text-primary shrink-0 mt-0.5" size={20} />
              <div className="w-full">
                <p className="text-xs uppercase tracking-wider text-gray-500 mb-3">Horario</p>
                <div className="flex flex-col gap-2">
                  {branch.hours.split('\n').map((line, i) => {
                    const colonIdx = line.indexOf(':');
                    const day  = colonIdx !== -1 ? line.slice(0, colonIdx).trim() : line;
                    const time = colonIdx !== -1 ? line.slice(colonIdx + 1).trim() : '';
                    return (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        <span className="text-gray-400 font-medium whitespace-nowrap">{day}</span>
                        <span className="flex-1 border-b border-dashed border-white/10 min-w-2" />
                        <span className="text-white font-semibold whitespace-nowrap tabular-nums">{time}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            
            <div className="glass-card rounded-sm p-5 flex items-start gap-3">
              <Phone className="text-primary shrink-0 mt-0.5" size={20} />
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-500 mb-1">Teléfono</p>
                <p className="text-white text-sm">{branch.phone}</p>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-3 mt-4">
              <a href={branch.whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-primary text-black font-bold py-3 px-4 rounded-sm hover:bg-white transition-colors text-sm tracking-wide">
                <FaWhatsapp size={16} /> WHATSAPP
              </a>
              {branch.instagramHandle !== "#" && (
                <a href={branch.instagramUrl} target="_blank" rel="noopener noreferrer" className="glass-card flex items-center gap-2 rounded-sm py-3 px-4 text-gray-300 hover:text-primary hover:border-primary/40 transition-colors text-sm tracking-wide">
                  <FaInstagram size={16} /> {branch.instagramHandle}
                </a>
              )}
              {branch.facebookUrl && (
                <a href={branch.facebookUrl} target="_blank" rel="noopener noreferrer" className="glass-card flex items-center gap-2 rounded-sm py-3 px-4 text-gray-300 hover:text-primary hover:border-primary/40 transition-colors text-sm tracking-wide">
                  <FaFacebook size={16} /> Facebook
                </a>
              )}
              {branch.tiktokUrl && (
                <a href={branch.tiktokUrl} target="_blank" rel="noopener noreferrer" className="glass-card flex items-center gap-2 rounded-sm py-3 px-4 text-gray-300 hover:text-primary hover:border-primary/40 transition-colors text-sm tracking-wide">
                  <FaTiktok size={16} /> TikTok
                </a>
              )}
              <a href={branch.mapsUrl} target="_blank" rel="noopener noreferrer" className="glass-card flex items-center gap-2 rounded-sm py-3 px-4 text-gray-300 hover:text-primary hover:border-primary/40 transition-colors text-sm tracking-wide">
                <MapPin size={16} /> Ver en Maps
              </a>
            </div>
          </div>
          
          {/* RIGHT COLUMN */}
          <div className="flex-1 flex flex-col gap-6">
            <div>
              <p className="text-xs uppercase tracking-wider text-gray-500 mb-1">Membresías</p>
              <h2 className="text-2xl font-heading font-bold text-white">Elige tu Plan</h2>
            </div>
            
            <div className="flex flex-col divide-y divide-white/8 border border-white/10 rounded-sm overflow-hidden">
              {branch.plans.map((plan, i) => (
                <motion.a
                  key={plan.name}
                  href={branch.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  className={`group flex items-center justify-between gap-4 px-4 py-3 transition-colors ${
                    plan.highlight
                      ? 'bg-primary/10 hover:bg-primary/20'
                      : 'hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {plan.highlight && (
                      <span className="shrink-0 bg-primary text-black text-[10px] font-black tracking-wider px-2 py-0.5 rounded-sm">
                        MEJOR
                      </span>
                    )}
                    {plan.tag && !plan.highlight && (
                      <span className="shrink-0 bg-white/10 text-white text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-sm">
                        {plan.tag}
                      </span>
                    )}
                    <div className="min-w-0">
                      <p className={`text-sm font-semibold truncate ${plan.highlight ? 'text-primary' : 'text-white'}`}>
                        {plan.name}
                      </p>
                      <p className="text-gray-500 text-xs truncate">{plan.desc}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 shrink-0">
                    <p className="text-xl font-heading font-black text-white">
                      Bs <span className={plan.highlight ? 'text-primary' : ''}>{plan.price}</span>
                    </p>
                    <span className={`text-xs font-bold tracking-wider px-3 py-1.5 rounded-sm border transition-colors whitespace-nowrap ${
                      plan.highlight
                        ? 'bg-primary text-black border-primary group-hover:bg-white group-hover:border-white'
                        : 'border-white/20 text-white group-hover:border-primary group-hover:text-primary'
                    }`}>
                      CONSULTAR
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Add-on banner */}
            {branch.addOn && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="glass-card rounded-sm p-5 border border-primary/30 flex items-start gap-4"
              >
                <div className="shrink-0 w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center text-primary font-heading font-black text-sm">
                  +{branch.addOn.price}
                </div>
                <div>
                  <p className="text-primary text-xs font-bold tracking-wider uppercase mb-1">Add-on disponible</p>
                  <p className="text-white text-sm font-medium">{branch.addOn.desc}</p>
                </div>
              </motion.div>
            )}
            
            <div className="mt-4">
              <p className="text-xs uppercase tracking-wider text-gray-500 mb-3">Ubicación</p>
              <div className="h-64 rounded-sm overflow-hidden border border-white/10 relative group">
                <iframe
                  src={branch.mapEmbedUrl}
                  width="100%" height="100%"
                  style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) grayscale(80%) contrast(120%)" }}
                  allowFullScreen 
                  loading="lazy"
                  title={`Mapa de ${branch.name}`}
                />
                <a
                  href={branch.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute inset-0 flex items-end justify-end p-3"
                  aria-label={`Abrir ubicación de ${branch.name} en Maps`}
                >
                  <span className="flex items-center gap-1.5 bg-black/80 text-primary text-xs font-bold tracking-wider px-3 py-1.5 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <MapPin size={12} /> ABRIR EN MAPS
                  </span>
                </a>
              </div>
            </div>
            
            {branch.promo && (
              <div className="glass-card rounded-sm p-5 border-l-2 border-primary flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-wider text-primary mb-1">{branch.promo}</p>
                  <p className="text-white font-medium text-sm">Trae a un amigo y ambos entrenan juntos. Consulta disponibilidad.</p>
                </div>
                <a href={branch.whatsappUrl} target="_blank" rel="noopener noreferrer"
                   className="shrink-0 w-full sm:w-auto text-center bg-primary text-black font-bold py-2 px-4 rounded-sm text-sm hover:bg-white transition-colors tracking-wide">
                  APLICAR
                </a>
              </div>
            )}
          </div>
        </motion.div>

        {/* Photo Gallery */}
        {images.length > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20"
          >
            <p className="text-xs uppercase tracking-wider text-gray-500 mb-3">Instalaciones</p>
            <h2 className="text-2xl font-heading font-bold text-white mb-8">Galería de Fotos</h2>

            {/* Featured row: first 2 images wide */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              {images.slice(0, 2).map((src, i) => (
                <motion.div
                  key={src}
                  initial={{ opacity: 0, scale: 0.97 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="relative overflow-hidden rounded-sm bg-zinc-900 aspect-[4/3] cursor-pointer group"
                  onClick={() => openLightbox(i)}
                >
                  <img
                    src={src}
                    alt={`${branch.name} - instalaciones ${i + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                </motion.div>
              ))}
            </div>

            {/* Grid: remaining images */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {images.slice(2).map((src, i) => (
                <motion.div
                  key={src}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: i * 0.04 }}
                  className="relative overflow-hidden rounded-sm bg-zinc-900 aspect-square cursor-pointer group"
                  onClick={() => openLightbox(i + 2)}
                >
                  <img
                    src={src}
                    alt={`${branch.name} - instalaciones ${i + 3}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}