import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2, ChevronDown, Send, User, Phone,
  Trophy, Calendar, MapPin, Dumbbell,
} from 'lucide-react';

const fieldClass =
  'w-full bg-[#111] border border-white/15 rounded-xl px-4 py-3.5 text-white text-sm placeholder-white/30 focus:outline-none focus:border-primary/70 focus:ring-1 focus:ring-primary/40 transition-all duration-200 appearance-none';

const CATEGORIES = [
  { value: 'bodybuilding',     label: 'Bodybuilding',     prize: '2000 Bs' },
  { value: 'classic_physique', label: 'Classic Physique', prize: '2000 Bs' },
  { value: 'mens_physique',    label: "Men's Physique",   prize: '1000 Bs' },
  { value: 'wellness',         label: 'Wellness',         prize: '2000 Bs' },
  { value: 'bikini_fitness',   label: 'Bikini Fitness',   prize: '1000 Bs' },
  { value: 'fit_model',        label: 'Fit Model',        prize: '1000 Bs' },
];

const GYMS = [
  'AESGYM Piraí',
  'AESGYM Banzer',
  'AESGYM Satélite Norte',
  'AESGYM Radial 17/5',
  'AESGYM Bolívar',
  'AESGYM Equipetrol',
  'Otro gimnasio',
];

// Pre-venta price by month (current month = July 2026)
const PREVENTA_PRICE = '60 Bs';

type Step = 'form' | 'success';

export default function SuperShowPage() {
  const [step, setStep] = useState<Step>('form');
  const [nombre, setNombre]       = useState('');
  const [telefono, setTelefono]   = useState('');
  const [categoria, setCategoria] = useState('');
  const [gimnasio, setGimnasio]   = useState('');
  const [coach, setCoach]         = useState('');
  const [errors, setErrors]       = useState<Record<string, string>>({});

  const selectedCat = CATEGORIES.find(c => c.value === categoria);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!nombre.trim())    e.nombre    = 'Ingresa tu nombre completo';
    if (!telefono.trim())  e.telefono  = 'Ingresa tu número de WhatsApp';
    if (!categoria)        e.categoria = 'Selecciona una categoría';
    if (!gimnasio)         e.gimnasio  = 'Selecciona tu gimnasio';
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

    const url = `https://wa.me/59177651025?text=${encodeURIComponent(lines)}`;
    window.open(url, '_blank');
    setStep('success');
  };

  const reset = () => {
    setStep('form');
    setNombre(''); setTelefono(''); setCategoria('');
    setGimnasio(''); setCoach(''); setErrors({});
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white">

      {/* ── Hero banner ── */}
      <div className="relative overflow-hidden">
        <img
          src="/super-show/clausura.webp"
          alt="Super Show Clausura 2026"
          className="w-full max-h-[420px] object-cover object-top opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-[#050505]" />
        <div className="absolute inset-0 flex flex-col items-center justify-end pb-8 px-4 text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xs font-bold uppercase tracking-[0.25em] text-primary mb-2"
          >
            AESGYM Bolivia presenta
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="font-heading font-black text-4xl md:text-6xl tracking-tight text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)]"
          >
            SUPER SHOW
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-white/70 font-bold uppercase tracking-[0.15em] text-sm mt-1"
          >
            CLAUSURA 2026
          </motion.p>
        </div>
      </div>

      {/* ── Info cards ── */}
      <div className="max-w-4xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Fecha */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col gap-2"
        >
          <Calendar size={22} className="text-primary" />
          <p className="text-xs uppercase tracking-widest text-white/40 font-bold">Fecha</p>
          <p className="text-white font-black text-lg leading-tight">13 y 14 de<br />Noviembre</p>
          <p className="text-white/40 text-xs">Día 13: Pesaje · Día 14: Competencia</p>
        </motion.div>

        {/* Lugar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }}
          className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col gap-2"
        >
          <MapPin size={22} className="text-primary" />
          <p className="text-xs uppercase tracking-widest text-white/40 font-bold">Lugar</p>
          <p className="text-white font-black text-lg leading-tight">Cine Teatro<br />René Moreno</p>
          <p className="text-white/40 text-xs">Santa Cruz de la Sierra</p>
        </motion.div>

        {/* Pre-venta */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.26 }}
          className="bg-primary/10 border border-primary/30 rounded-2xl p-5 flex flex-col gap-2"
        >
          <Trophy size={22} className="text-primary" />
          <p className="text-xs uppercase tracking-widest text-white/40 font-bold">Pre-venta actual</p>
          <p className="text-primary font-black text-3xl">{PREVENTA_PRICE}</p>
          <p className="text-white/40 text-xs">Boletería: 100 Bs · Compra en cualquier sucursal AESGYM</p>
        </motion.div>
      </div>

      {/* ── Pricing timeline ── */}
      <div className="max-w-4xl mx-auto px-4 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="bg-white/4 border border-white/8 rounded-2xl p-5"
        >
          <p className="text-xs uppercase tracking-widest text-white/40 font-bold mb-4">Precio de pre-venta por mes</p>
          <div className="grid grid-cols-5 gap-2">
            {[
              { mes: 'Julio',      precio: '60',  active: true  },
              { mes: 'Agosto',     precio: '70',  active: false },
              { mes: 'Septiembre', precio: '80',  active: false },
              { mes: 'Octubre',    precio: '90',  active: false },
              { mes: 'Noviembre',  precio: '100', active: false },
            ].map(({ mes, precio, active }) => (
              <div
                key={mes}
                className={`flex flex-col items-center gap-1 rounded-xl py-3 px-1 text-center transition-all ${
                  active
                    ? 'bg-primary/20 border border-primary/50 ring-1 ring-primary/30'
                    : 'bg-white/4 border border-white/8'
                }`}
              >
                <p className={`text-[11px] font-bold uppercase tracking-wide ${active ? 'text-primary' : 'text-white/40'}`}>{mes}</p>
                <p className={`font-black text-lg leading-none ${active ? 'text-primary' : 'text-white/50'}`}>{precio}</p>
                <p className={`text-[10px] ${active ? 'text-primary/70' : 'text-white/25'}`}>Bs</p>
                {active && <span className="text-[9px] bg-primary text-black font-black px-1.5 py-0.5 rounded-full uppercase tracking-wide">Ahora</span>}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── Prizes ── */}
      <div className="max-w-4xl mx-auto px-4 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
        >
          <p className="text-xs uppercase tracking-widest text-white/40 font-bold mb-3">Premiación</p>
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
      <div className="max-w-lg mx-auto px-4 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="border border-white/10 rounded-2xl p-6 bg-white/3"
        >
          <div className="mb-6 text-center">
            <p className="text-xs uppercase tracking-widest text-primary font-bold mb-1">Participar</p>
            <h2 className="font-heading font-black text-2xl text-white">Pre-inscripción</h2>
            <p className="text-white/40 text-sm mt-1">Completa el formulario — te contactaremos por WhatsApp para confirmar</p>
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
                          Premio al ganador en <span className="text-white font-bold">{selectedCat.label}</span>:{' '}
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
                    <MapPin size={13} /> Nombre de tu coach{' '}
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
