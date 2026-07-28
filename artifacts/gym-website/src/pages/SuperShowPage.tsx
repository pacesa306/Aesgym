import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2, ChevronDown, Send, User, Phone,
  Trophy, Dumbbell,
} from 'lucide-react';

const fieldClass =
  'w-full bg-[#111] border border-white/15 rounded-xl px-4 py-3.5 text-white text-sm placeholder-white/30 focus:outline-none focus:border-primary/70 focus:ring-1 focus:ring-primary/40 transition-all duration-200 appearance-none';

const PHOTOS = [
  { src: '/super-show/cronograma.webp',  alt: 'Cronograma Super Show' },
  { src: '/super-show/descripcion.webp', alt: 'Descripción Super Show' },
  { src: '/super-show/clausura.webp',    alt: 'Super Show Clausura' },
  { src: '/super-show/premiacion.webp',  alt: 'Premiación Super Show' },
  { src: '/super-show/precios.webp',     alt: 'Precios Super Show' },
];

const PRECIOS = [
  { mes: 'JULIO',      atleta: 200, espectador: 60,  active: true  },
  { mes: 'AGOSTO',     atleta: 250, espectador: 70,  active: false },
  { mes: 'SEPTIEMBRE', atleta: 300, espectador: 80,  active: false },
  { mes: 'OCTUBRE',    atleta: 350, espectador: 90,  active: false },
  { mes: 'NOVIEMBRE',  atleta: 400, espectador: 100, active: false },
];

const CATEGORIES = [
  { value: 'bodybuilding',     label: 'Bodybuilding',     prize: '2000 Bs' },
  { value: 'classic_physique', label: 'Classic Physique', prize: '2000 Bs' },
  { value: 'mens_physique',    label: "Men's Physique",   prize: '1000 Bs' },
  { value: 'wellness',         label: 'Wellness',         prize: '2000 Bs' },
  { value: 'bikini_fitness',   label: 'Bikini Fitness',   prize: '1000 Bs' },
  { value: 'fit_model',        label: 'Fit Model',        prize: '1000 Bs' },
];

const GYMS = [
  'AESGYM Piraí', 'AESGYM Banzer', 'AESGYM Satélite Norte',
  'AESGYM Radial 17/5', 'AESGYM Bolívar', 'AESGYM Equipetrol', 'Otro gimnasio',
];

type Step = 'form' | 'success';

export default function SuperShowPage() {
  const [lightbox, setLightbox]   = useState<number | null>(null);
  const [step, setStep]           = useState<Step>('form');
  const [nombre, setNombre]       = useState('');
  const [telefono, setTelefono]   = useState('');
  const [categoria, setCategoria] = useState('');
  const [gimnasio, setGimnasio]   = useState('');
  const [coach, setCoach]         = useState('');
  const [errors, setErrors]       = useState<Record<string, string>>({});

  const selectedCat = CATEGORIES.find(c => c.value === categoria);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!nombre.trim())   e.nombre    = 'Ingresa tu nombre completo';
    if (!telefono.trim()) e.telefono  = 'Ingresa tu número de WhatsApp';
    if (!categoria)       e.categoria = 'Selecciona una categoría';
    if (!gimnasio)        e.gimnasio  = 'Selecciona tu gimnasio';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const lines = [
      `🏆 *PRE-INSCRIPCIÓN — SUPER SHOW CLAUSURA 2026*`,
      ``,
      `👤 Nombre: ${nombre}`,
      `📞 WhatsApp: ${telefono}`,
      `🏅 Categoría: ${selectedCat?.label ?? categoria}`,
      `🏋️ Gimnasio: ${gimnasio}`,
      coach.trim() ? `👨‍🏫 Coach: ${coach.trim()}` : '',
      ``,
      `📅 Evento: 13 y 14 de Noviembre`,
      `📍 Cine Teatro René Moreno`,
      ``,
      `¡Quiero confirmar mi pre-inscripción! 💪`,
    ].filter(Boolean).join('\n');
    window.open(`https://wa.me/59177651025?text=${encodeURIComponent(lines)}`, '_blank');
    setStep('success');
  };

  const reset = () => {
    setStep('form');
    setNombre(''); setTelefono(''); setCategoria('');
    setGimnasio(''); setCoach(''); setErrors({});
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white">

      {/* ── Header ── */}
      <div className="px-4 pt-8 pb-4 text-center">
        <motion.p
          initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="text-xs font-bold uppercase tracking-[0.25em] text-primary mb-1"
        >
          AESGYM Bolivia presenta
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="font-heading font-black text-4xl md:text-5xl tracking-tight text-white"
        >
          SUPER SHOW
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="text-white/50 font-bold uppercase tracking-[0.12em] text-sm mt-1"
        >
          CLAUSURA 2026 · 13 y 14 de Noviembre
        </motion.p>
      </div>

      {/* ── Photo gallery ── */}
      <div className="pb-8">
        {/* Cover — full bleed */}
        <motion.button
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          onClick={() => setLightbox(0)}
          className="w-full focus:outline-none block mb-1"
        >
          <img
            src={PHOTOS[0].src}
            alt={PHOTOS[0].alt}
            style={{ display: 'block', width: '100%', aspectRatio: '3/4', objectFit: 'cover' }}
          />
        </motion.button>

        {/* WhatsApp CTA — below cover */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="px-4 py-4"
        >
          <a
            href="https://wa.me/59177651025"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-full bg-[#25D366] text-black font-heading font-black uppercase tracking-widest text-sm py-4 rounded-xl shadow-[0_4px_24px_rgba(37,211,102,0.4)] hover:brightness-110 active:scale-[0.97] transition-all duration-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Contactar por WhatsApp
          </a>
        </motion.div>

        {/* 2-column grid — remaining 4 photos, no gaps, no padding */}
        <div className="grid grid-cols-2" style={{ gap: '2px' }}>
          {PHOTOS.slice(1).map((p, i) => (
            <motion.button
              key={p.src}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15 + i * 0.06, ease: 'easeOut' }}
              onClick={() => setLightbox(i + 1)}
              className="focus:outline-none overflow-hidden"
            >
              <img
                src={p.src}
                alt={p.alt}
                style={{ display: 'block', width: '100%', aspectRatio: '3/4', objectFit: 'cover' }}
                loading="lazy"
              />
            </motion.button>
          ))}
        </div>
        <p className="text-center text-white/25 text-xs mt-3 px-4">Toca cualquier foto para ampliar</p>
      </div>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            onClick={() => setLightbox(null)}
          >
            {/* Prev */}
            {lightbox > 0 && (
              <button
                onClick={e => { e.stopPropagation(); setLightbox(lightbox - 1); }}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white text-xl font-bold z-10"
              >
                ‹
              </button>
            )}
            <motion.img
              key={lightbox}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.2 }}
              src={PHOTOS[lightbox].src}
              alt={PHOTOS[lightbox].alt}
              className="max-w-[92vw] max-h-[88svh] object-contain rounded-xl"
              onClick={e => e.stopPropagation()}
            />
            {/* Next */}
            {lightbox < PHOTOS.length - 1 && (
              <button
                onClick={e => { e.stopPropagation(); setLightbox(lightbox + 1); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white text-xl font-bold z-10"
              >
                ›
              </button>
            )}
            {/* Close */}
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white text-lg z-10"
            >
              ✕
            </button>
            {/* Counter */}
            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/40 text-xs tracking-widest">
              {lightbox + 1} / {PHOTOS.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Pricing table ── */}
      <div className="px-4 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
        >
          <h2 className="font-heading font-black text-xl md:text-2xl uppercase tracking-widest text-white mb-1">
            Precios pre-venta
          </h2>
          <p className="text-primary text-xs font-bold uppercase tracking-widest mb-5">
            MIENTRAS ANTES, MÁS BARATO
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="py-3 text-left text-xs uppercase tracking-widest text-white/40 font-bold w-1/3">Mes</th>
                  <th className="py-3 text-right text-xs uppercase tracking-widest text-primary font-bold">Atleta</th>
                  <th className="py-3 text-right text-xs uppercase tracking-widest text-white/40 font-bold">Espectador</th>
                </tr>
              </thead>
              <tbody>
                {PRECIOS.map(({ mes, atleta, espectador, active }) => (
                  <tr
                    key={mes}
                    className={`border-b border-white/5 transition-colors ${active ? 'bg-primary/8' : ''}`}
                  >
                    <td className="py-4">
                      <div className="flex items-center gap-2">
                        <span className={`font-bold text-sm ${active ? 'text-white' : 'text-white/50'}`}>{mes}</span>
                        {active && (
                          <span className="text-[10px] bg-primary text-black font-black px-2 py-0.5 rounded-full uppercase tracking-wide">
                            ← AHORA
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-4 text-right">
                      <span className={`font-black text-base ${active ? 'text-primary' : 'text-white/50'}`}>
                        Bs {atleta}
                      </span>
                    </td>
                    <td className="py-4 text-right">
                      <span className={`font-bold text-base ${active ? 'text-white/80' : 'text-white/30'}`}>
                        Bs {espectador}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Extra note */}
          <div className="mt-4 flex flex-col gap-1 text-xs text-white/30 border-t border-white/8 pt-4">
            <p>Inscripción día del pesaje: <span className="text-white/50">Bs 600</span></p>
            <p>Categoría adicional: <span className="text-white/50">Bs 200</span></p>
            <p className="mt-1">Compra en cualquier sucursal AESGYM · Telf: <span className="text-white/50">77651025</span></p>
          </div>
        </motion.div>
      </div>

      {/* ── Awards ── */}
      <div className="px-4 pb-10">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <h2 className="font-heading font-black text-xl uppercase tracking-widest text-white mb-4">Premiación</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {CATEGORIES.map(cat => (
              <div key={cat.value} className="bg-white/4 border border-white/8 rounded-xl px-4 py-3 flex justify-between items-center">
                <p className="text-white/80 text-sm font-bold">{cat.label}</p>
                <p className="text-primary font-black text-sm">{cat.prize}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── Pre-registration form ── */}
      <div className="px-4 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
          className="border border-white/10 rounded-2xl p-6 bg-white/3 max-w-lg mx-auto"
        >
          <div className="mb-6 text-center">
            <p className="text-xs uppercase tracking-widest text-primary font-bold mb-1">Participar</p>
            <h2 className="font-heading font-black text-2xl text-white">Pre-inscripción</h2>
            <p className="text-white/40 text-sm mt-1">
              Completa el formulario — te contactaremos por WhatsApp para confirmar
            </p>
          </div>

          <AnimatePresence mode="wait">
            {step === 'form' ? (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-5"
              >
                {/* Nombre */}
                <div className="flex flex-col gap-1.5">
                  <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/50">
                    <User size={13} /> Nombre completo
                  </label>
                  <input
                    type="text"
                    placeholder="Ej: Carlos Mendoza"
                    value={nombre}
                    onChange={e => { setNombre(e.target.value); setErrors(ev => ({ ...ev, nombre: '' })); }}
                    className={fieldClass}
                  />
                  {errors.nombre && <p className="text-red-400 text-xs">{errors.nombre}</p>}
                </div>

                {/* Teléfono */}
                <div className="flex flex-col gap-1.5">
                  <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/50">
                    <Phone size={13} /> WhatsApp
                  </label>
                  <input
                    type="tel"
                    placeholder="Ej: 70000000"
                    value={telefono}
                    onChange={e => { setTelefono(e.target.value); setErrors(ev => ({ ...ev, telefono: '' })); }}
                    className={fieldClass}
                  />
                  {errors.telefono && <p className="text-red-400 text-xs">{errors.telefono}</p>}
                </div>

                {/* Categoría */}
                <div className="flex flex-col gap-1.5">
                  <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/50">
                    <Trophy size={13} /> Categoría
                  </label>
                  <div className="relative">
                    <select
                      value={categoria}
                      onChange={e => { setCategoria(e.target.value); setErrors(ev => ({ ...ev, categoria: '' })); }}
                      className={fieldClass + ' pr-10 cursor-pointer'}
                    >
                      <option value="" disabled>Selecciona una categoría</option>
                      {CATEGORIES.map(c => (
                        <option key={c.value} value={c.value}>
                          {c.label} — Premio: {c.prize}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
                  </div>
                  {errors.categoria && <p className="text-red-400 text-xs">{errors.categoria}</p>}
                </div>

                {/* Premio highlight */}
                <AnimatePresence>
                  {selectedCat && (
                    <motion.div
                      key={selectedCat.value}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="bg-primary/10 border border-primary/30 rounded-xl px-4 py-3 flex items-center gap-3">
                        <Trophy size={18} className="text-primary shrink-0" />
                        <p className="text-sm text-white/70">
                          Premio en <span className="text-white font-bold">{selectedCat.label}</span>:{' '}
                          <span className="text-primary font-black">{selectedCat.prize}</span>
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Gimnasio */}
                <div className="flex flex-col gap-1.5">
                  <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/50">
                    <Dumbbell size={13} /> Gimnasio donde entrenas
                  </label>
                  <div className="relative">
                    <select
                      value={gimnasio}
                      onChange={e => { setGimnasio(e.target.value); setErrors(ev => ({ ...ev, gimnasio: '' })); }}
                      className={fieldClass + ' pr-10 cursor-pointer'}
                    >
                      <option value="" disabled>Selecciona tu gimnasio</option>
                      {GYMS.map(g => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                    <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
                  </div>
                  {errors.gimnasio && <p className="text-red-400 text-xs">{errors.gimnasio}</p>}
                </div>

                {/* Coach */}
                <div className="flex flex-col gap-1.5">
                  <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/50">
                    Nombre de tu coach{' '}
                    <span className="text-white/25 normal-case font-normal">(opcional)</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Ej: Juan Ríos"
                    value={coach}
                    onChange={e => setCoach(e.target.value)}
                    className={fieldClass}
                  />
                </div>

                {/* Submit */}
                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.97 }}
                  className="mt-2 w-full flex items-center justify-center gap-3 bg-primary text-black font-heading font-black uppercase tracking-widest text-sm py-4 rounded-xl shadow-[0_4px_24px_rgba(220,38,38,0.4)] hover:brightness-110 transition-all duration-200"
                >
                  <Send size={18} />
                  Enviar por WhatsApp
                </motion.button>

                <p className="text-center text-white/25 text-xs leading-relaxed">
                  Se abrirá WhatsApp con tu información pre-cargada.<br />
                  Telf. evento: 77651025
                </p>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="flex flex-col items-center text-center gap-5 py-10"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
                  className="w-20 h-20 rounded-full bg-primary/15 border border-primary/40 flex items-center justify-center"
                >
                  <CheckCircle2 size={40} className="text-primary" />
                </motion.div>
                <h2 className="font-heading font-black text-3xl text-white">¡Registrado!</h2>
                <p className="text-white/50 text-sm leading-relaxed max-w-xs">
                  Tu pre-inscripción fue enviada. El equipo del Super Show te contactará para confirmar.
                </p>
                <button
                  onClick={reset}
                  className="mt-4 text-primary text-sm font-bold underline underline-offset-4 hover:text-white transition-colors"
                >
                  Inscribir a otro atleta
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
