import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { branches } from '@/data/branches';

type Tipo = 'queja' | 'recomendacion';

export default function BuzonPage() {
  const [tipo, setTipo] = useState<Tipo>('queja');
  const [sucursal, setSucursal] = useState('');
  const [nombre, setNombre] = useState('');
  const [contacto, setContacto] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [enviado, setEnviado] = useState(false);

  const inputCls =
    'w-full bg-[#111] border border-white/30 shadow-[0_0_8px_rgba(255,255,255,0.15)] rounded-lg px-4 py-3 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-white/70 focus:shadow-[0_0_16px_rgba(255,255,255,0.35)] transition-all';

  const handleEnviar = () => {
    const tipoLabel = tipo === 'queja' ? 'QUEJA' : 'RECOMENDACIÓN';
    const sucursalLabel = sucursal || 'General / Todas las sucursales';
    const lines = [
      `📋 *${tipoLabel} — AESGYM Bolivia*`,
      ``,
      `📍 Sucursal: ${sucursalLabel}`,
      nombre ? `👤 Nombre: ${nombre}` : null,
      contacto ? `📞 Contacto: ${contacto}` : null,
      ``,
      `💬 Mensaje:`,
      mensaje,
    ].filter(Boolean).join('\n');

    const url = `https://wa.me/59162239239?text=${encodeURIComponent(lines)}`;
    window.open(url, '_blank');
    setEnviado(true);
    setTimeout(() => setEnviado(false), 4000);
  };

  return (
    <div className="min-h-screen bg-[#050505]">
      <section className="py-24">
        <div className="container mx-auto px-6 max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#0d0d0d] border border-white/20 shadow-[0_0_30px_rgba(255,255,255,0.08)] rounded-2xl p-8 flex flex-col gap-6"
          >
            {/* Header */}
            <div>
              <h1 className="text-3xl font-heading font-black text-white leading-tight mb-2">
                Buzón de Quejas y<br />Recomendaciones
              </h1>
              <p className="text-gray-400 text-sm leading-relaxed">
                Tu opinión nos ayuda a mejorar. Cuéntanos qué sucedió o qué te gustaría ver en{' '}
                <span className="text-primary font-semibold">AESGYM Bolivia</span>.
              </p>
            </div>

            {/* Tipo toggle */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setTipo('queja')}
                className={`py-3 rounded-lg font-heading font-black tracking-widest uppercase text-sm transition-all duration-200
                  ${tipo === 'queja'
                    ? 'bg-primary text-black shadow-[0_0_16px_rgba(220,38,38,0.6)]'
                    : 'bg-transparent border border-white/30 text-white/70 hover:border-white/60'}`}
              >
                Queja
              </button>
              <button
                onClick={() => setTipo('recomendacion')}
                className={`py-3 rounded-lg font-heading font-black tracking-widest uppercase text-sm transition-all duration-200
                  ${tipo === 'recomendacion'
                    ? 'bg-primary text-black shadow-[0_0_16px_rgba(220,38,38,0.6)]'
                    : 'bg-transparent border border-white/30 text-white/70 hover:border-white/60'}`}
              >
                Recomendación
              </button>
            </div>

            {/* Sucursal */}
            <div className="flex flex-col gap-1">
              <label className="text-white/50 text-xs uppercase tracking-widest font-bold">Sucursal (Opcional)</label>
              <select
                value={sucursal}
                onChange={e => setSucursal(e.target.value)}
                className={inputCls + ' appearance-none cursor-pointer'}
              >
                <option value="">General / Todas las sucursales</option>
                {branches.map(b => (
                  <option key={b.id} value={b.name}>{b.name}</option>
                ))}
              </select>
            </div>

            {/* Nombre */}
            <div className="flex flex-col gap-1">
              <label className="text-white/50 text-xs uppercase tracking-widest font-bold">Nombre (Opcional)</label>
              <input
                type="text"
                placeholder="Tu nombre"
                value={nombre}
                onChange={e => setNombre(e.target.value)}
                className={inputCls}
              />
            </div>

            {/* Contacto */}
            <div className="flex flex-col gap-1">
              <label className="text-white/50 text-xs uppercase tracking-widest font-bold">Contacto (Opcional)</label>
              <input
                type="text"
                placeholder="Teléfono o correo"
                value={contacto}
                onChange={e => setContacto(e.target.value)}
                className={inputCls}
              />
            </div>

            {/* Mensaje */}
            <div className="flex flex-col gap-1">
              <label className="text-white/50 text-xs uppercase tracking-widest font-bold">Mensaje</label>
              <textarea
                rows={5}
                placeholder="Cuéntanos los detalles..."
                value={mensaje}
                onChange={e => setMensaje(e.target.value)}
                className={inputCls + ' resize-none'}
              />
            </div>

            {/* Enviar */}
            <button
              onClick={handleEnviar}
              disabled={!mensaje.trim()}
              className="w-full flex items-center justify-center gap-3 bg-primary text-black font-heading font-black tracking-widest uppercase py-4 rounded-lg hover:bg-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-[0_0_14px_rgba(220,38,38,0.5)] text-sm"
            >
              <FaWhatsapp size={18} />
              {enviado ? '¡Enviado por WhatsApp!' : 'ENVIAR POR WHATSAPP'}
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
