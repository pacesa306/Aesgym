import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ChevronDown, Send, User, Phone, MapPin, Dumbbell } from 'lucide-react';
import { branches } from '@/data/branches';

type Step = 'form' | 'success';

const fieldClass =
  'w-full bg-[#111] border border-white/15 rounded-xl px-4 py-3.5 text-white text-sm placeholder-white/30 focus:outline-none focus:border-primary/70 focus:ring-1 focus:ring-primary/40 transition-all duration-200 appearance-none';

export default function InscripcionPage() {
  const [step, setStep] = useState<Step>('form');
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [sucursalId, setSucursalId] = useState('');
  const [planNombre, setPlanNombre] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const selectedBranch = branches.find(b => b.id === sucursalId);

  // Reset plan when branch changes
  useEffect(() => {
    setPlanNombre('');
  }, [sucursalId]);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!nombre.trim()) e.nombre = 'Ingresa tu nombre completo';
    if (!telefono.trim()) e.telefono = 'Ingresa tu número de teléfono';
    if (!sucursalId) e.sucursal = 'Selecciona una sucursal';
    if (!planNombre) e.plan = 'Selecciona un plan';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const branch = branches.find(b => b.id === sucursalId);
    const whatsapp = branch?.whatsappUrl ?? 'https://wa.me/59161533893';
    const plan = branch?.plans.find(p => p.name === planNombre);

    const lines = [
      `¡Hola! Quiero inscribirme en AESGYM Bolivia 💪`,
      ``,
      `👤 Nombre: ${nombre}`,
      `📞 Teléfono: ${telefono}`,
      `🏋️ Sucursal: ${branch?.name ?? sucursalId}`,
      `📋 Plan: ${planNombre}${plan ? ` — ${plan.price} Bs.` : ''}`,
      mensaje.trim() ? `📝 Mensaje: ${mensaje.trim()}` : '',
      ``,
      `¿Pueden darme más información? ¡Gracias!`,
    ].filter(l => l !== null).join('\n');

    const url = `${whatsapp}?text=${encodeURIComponent(lines)}`;
    window.open(url, '_blank');
    setStep('success');
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      {/* Hero */}
      <section className="relative overflow-hidden pt-12 pb-8">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/8 via-transparent to-transparent pointer-events-none" />
        <div className="container mx-auto px-6 md:px-16 text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-primary font-heading font-bold text-xs tracking-[0.2em] uppercase mb-3 drop-shadow-[0_0_8px_var(--color-primary)]"
          >
            AESGYM Bolivia · Únete ahora
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="font-heading font-black text-4xl md:text-6xl leading-none text-white mb-4"
          >
            INSCRÍBETE<br />
            <span className="text-primary drop-shadow-[0_0_28px_rgba(220,38,38,0.6)]">HOY</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.18 }}
            className="text-white/40 text-sm max-w-sm mx-auto leading-relaxed"
          >
            Completa el formulario y nos comunicamos contigo por WhatsApp para confirmar tu inscripción.
          </motion.p>
        </div>
      </section>

      {/* Form / Success */}
      <section className="pb-20">
        <div className="container mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-[0.8fr_1.2fr] md:px-16">
          <aside className="h-fit border border-white/10 bg-white/[0.03] p-6 md:sticky md:top-28 md:p-8">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-primary">Tu siguiente paso</p>
            <h2 className="mt-3 font-heading text-2xl font-black uppercase leading-tight text-white md:text-3xl">
              Entrena con el equipo correcto.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/55">
              Déjanos tus datos y te conectamos con la sucursal y el plan que elegiste. Sin llamadas interminables.
            </p>
            <div className="mt-7 space-y-4 border-t border-white/10 pt-6">
              {[
                'Respuesta directa por WhatsApp',
                'Planes para cada objetivo',
                '7 sucursales en Santa Cruz',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-white/75">
                  <CheckCircle2 size={17} className="shrink-0 text-primary" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            {selectedBranch && (
              <div className="mt-7 border-t border-white/10 pt-6">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Sucursal seleccionada</p>
                <p className="mt-2 font-heading text-sm font-black uppercase text-white">
                  {selectedBranch.name.replace('AESGYM BOLIVIA — ', '')}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-white/45">{selectedBranch.address}</p>
              </div>
            )}
          </aside>

          <div className="max-w-lg">
          <AnimatePresence mode="wait">
            {step === 'form' ? (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-5"
              >
                {/* Nombre */}
                <div className="flex flex-col gap-1.5">
                  <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/60">
                    <User size={13} /> Nombre completo
                  </label>
                  <input
                    type="text"
                    placeholder="Ej: Juan Pérez"
                    value={nombre}
                    onChange={e => { setNombre(e.target.value); setErrors(ev => ({ ...ev, nombre: '' })); }}
                    className={fieldClass}
                  />
                  {errors.nombre && <p className="text-red-400 text-xs mt-0.5">{errors.nombre}</p>}
                </div>

                {/* Teléfono */}
                <div className="flex flex-col gap-1.5">
                  <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/60">
                    <Phone size={13} /> Teléfono / WhatsApp
                  </label>
                  <input
                    type="tel"
                    placeholder="Ej: 70000000"
                    value={telefono}
                    onChange={e => { setTelefono(e.target.value); setErrors(ev => ({ ...ev, telefono: '' })); }}
                    className={fieldClass}
                  />
                  {errors.telefono && <p className="text-red-400 text-xs mt-0.5">{errors.telefono}</p>}
                </div>

                {/* Sucursal */}
                <div className="flex flex-col gap-1.5">
                  <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/60">
                    <MapPin size={13} /> Sucursal
                  </label>
                  <div className="relative">
                    <select
                      value={sucursalId}
                      onChange={e => { setSucursalId(e.target.value); setErrors(ev => ({ ...ev, sucursal: '' })); }}
                      className={fieldClass + ' pr-10 cursor-pointer'}
                    >
                      <option value="" disabled>Selecciona una sucursal</option>
                      {branches.map(b => (
                        <option key={b.id} value={b.id}>
                          {b.name.replace('AESGYM BOLIVIA — ', '')}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
                  </div>
                  {errors.sucursal && <p className="text-red-400 text-xs mt-0.5">{errors.sucursal}</p>}
                </div>

                {/* Plan */}
                <div className="flex flex-col gap-1.5">
                  <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/60">
                    <Dumbbell size={13} /> Plan
                  </label>
                  <div className="relative">
                    <select
                      value={planNombre}
                      onChange={e => { setPlanNombre(e.target.value); setErrors(ev => ({ ...ev, plan: '' })); }}
                      disabled={!sucursalId}
                      className={fieldClass + ' pr-10 cursor-pointer disabled:opacity-40'}
                    >
                      <option value="" disabled>
                        {sucursalId ? 'Selecciona un plan' : 'Primero elige una sucursal'}
                      </option>
                      {selectedBranch?.plans.map(p => (
                        <option key={p.name} value={p.name}>
                          {p.name} — {p.price} Bs.
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
                  </div>
                  {errors.plan && <p className="text-red-400 text-xs mt-0.5">{errors.plan}</p>}
                </div>

                {/* Plan detail */}
                <AnimatePresence>
                  {planNombre && selectedBranch && (() => {
                    const plan = selectedBranch.plans.find(p => p.name === planNombre);
                    return plan ? (
                      <motion.div
                        key={plan.name}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="bg-primary/10 border border-primary/30 rounded-xl px-4 py-3 text-sm text-white/70 leading-snug">
                          <span className="text-primary font-bold">{plan.price} Bs.</span> — {plan.desc}
                        </div>
                      </motion.div>
                    ) : null;
                  })()}
                </AnimatePresence>

                {/* Mensaje opcional */}
                <div className="flex flex-col gap-1.5">
                  <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/60">
                    Mensaje adicional <span className="text-white/30 normal-case font-normal">(opcional)</span>
                  </label>
                  <textarea
                    placeholder="¿Tienes alguna pregunta o comentario?"
                    value={mensaje}
                    onChange={e => setMensaje(e.target.value)}
                    rows={3}
                    className={fieldClass + ' resize-none'}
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
                  Al enviar, se abrirá WhatsApp con tu información pre-cargada.<br />
                  No compartimos tus datos con terceros.
                </p>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="flex flex-col items-center text-center gap-5 py-12"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
                  className="w-20 h-20 rounded-full bg-primary/15 border border-primary/40 flex items-center justify-center"
                >
                  <CheckCircle2 size={40} className="text-primary" />
                </motion.div>
                <h2 className="font-heading font-black text-3xl text-white">¡Listo!</h2>
                <p className="text-white/50 text-sm leading-relaxed max-w-xs">
                  Tu mensaje fue enviado a la sucursal. En breve te contactamos para confirmar tu inscripción.
                </p>
                <button
                  onClick={() => { setStep('form'); setNombre(''); setTelefono(''); setSucursalId(''); setPlanNombre(''); setMensaje(''); }}
                  className="mt-4 text-primary text-sm font-bold underline underline-offset-4 hover:text-white transition-colors"
                >
                  Inscribir a otra persona
                </button>
              </motion.div>
            )}
          </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
}
