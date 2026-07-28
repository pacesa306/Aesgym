import React from 'react';
import { motion } from 'framer-motion';
import { Check, Clock3, MapPin } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { branches } from '@/data/branches';

export default function PreciosPage() {

  return (
    <div className="min-h-screen bg-[#050505]">
      <section className="relative overflow-hidden border-b border-white/10 py-14 md:py-24">
        <div className="container mx-auto px-6 md:px-16">
          <div className="relative mx-auto max-w-4xl text-center">
            <p className="mb-4 text-xs font-black uppercase tracking-[0.3em] text-primary drop-shadow-[0_0_8px_rgba(220,38,38,0.7)]">
              AESGYM Bolivia · Entrena con propósito
            </p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-5 font-heading text-4xl font-black uppercase leading-none md:text-6xl"
            >
              PLANES DE <span className="text-primary">MEMBRESÍA</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mx-auto max-w-2xl text-sm leading-relaxed text-white/60 md:text-lg"
            >
              Compara opciones, elige dónde entrenar y escríbenos directamente por WhatsApp.
              Te ayudamos a encontrar el plan ideal para tus objetivos.
            </motion.p>
            <div className="mt-8 grid grid-cols-1 gap-3 text-left sm:grid-cols-3">
              {[
                { icon: MapPin, title: '7 sucursales', text: 'Elige la más cómoda para ti' },
                { icon: Clock3, title: 'Horarios flexibles', text: 'Entrena a tu ritmo' },
                { icon: Check, title: 'Inscripción directa', text: 'Respuesta por WhatsApp' },
              ].map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex items-center gap-3 border border-white/10 bg-white/[0.03] px-4 py-3">
                  <Icon size={17} className="shrink-0 text-primary" />
                  <div>
                    <p className="text-xs font-black uppercase tracking-wider text-white">{title}</p>
                    <p className="mt-0.5 text-[11px] text-white/45">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-12 md:gap-20">
            {branches.map((branch, bi) => (
              <motion.div
                key={branch.id}
                id={`precios-${branch.id}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: bi * 0.05 }}
                className="scroll-mt-28"
              >
                {/* Branch header */}
                <div className="flex items-center gap-4 mb-5 md:mb-8">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-zinc-800 border border-white/10 shrink-0">
                    {branch.cardImage && (
                      <img src={branch.cardImage} alt={branch.name} loading="lazy" className="w-full h-full object-cover" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-white font-heading font-bold text-lg leading-tight">{branch.name}</h3>
                    <p className="text-white/60 text-xs">{branch.address}</p>
                  </div>
                </div>

                {/* Plans grid */}
                <div className="grid grid-cols-2 gap-3 md:gap-5 mb-4 md:mb-6">
                  {branch.plans.map((plan, i) => (
                    <motion.a
                      key={plan.name}
                      href={branch.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.04 }}
                      className={`relative flex flex-col gap-1 rounded-lg p-4 border transition-all duration-200 bg-[#111] hover:bg-zinc-900
                        border-red-700/60 shadow-[0_0_14px_rgba(220,38,38,0.45)] hover:shadow-[0_0_28px_rgba(220,38,38,0.75)]
                        ${plan.highlight ? '!border-primary !shadow-[0_0_32px_rgba(220,38,38,0.9),0_0_8px_rgba(220,38,38,0.6)]' : ''}`}
                    >
                      {plan.highlight && (
                        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-black text-[10px] font-black tracking-wider px-3 py-0.5 rounded-full whitespace-nowrap shadow-lg">
                          MEJOR PRECIO
                        </span>
                      )}
                      {plan.tag && !plan.highlight && (
                        <span className="self-start bg-white/10 text-white/70 text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-sm mb-1">
                          {plan.tag}
                        </span>
                      )}
                      <p className="text-xs font-semibold uppercase tracking-wider text-white">{plan.name}</p>
                      <p className="text-3xl font-heading font-black leading-none text-white">
                        {plan.price} <span className="text-lg font-bold">Bs.</span>
                      </p>
                      <p className="text-white/80 text-xs leading-snug mt-1">{plan.desc}</p>
                    </motion.a>
                  ))}
                </div>

                {/* WhatsApp CTA */}
                <a
                  href={branch.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full bg-primary text-black font-bold py-3 px-6 rounded-lg hover:bg-white transition-colors tracking-wider text-sm"
                >
                  <FaWhatsapp size={18} /> CONTACTAR POR WHATSAPP
                </a>

                {/* Divider */}
                {bi < branches.length - 1 && (
                  <div className="mt-12 md:mt-20 border-t border-white/8" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
