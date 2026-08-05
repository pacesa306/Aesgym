import React from 'react';
import { Link } from 'wouter';
import { ArrowLeft } from 'lucide-react';

export default function SucursalDetailPage() {
  return (
    <section className="py-24 bg-[#050505] min-h-screen flex items-center justify-center">
      <div className="container mx-auto px-6 text-center">
        <Link href="/sucursales" className="inline-flex items-center gap-2 text-gray-400 hover:text-primary transition-colors text-sm font-medium tracking-wide mb-12">
          <ArrowLeft size={16} /> VOLVER A TIENDAS
        </Link>
        <p className="text-white/40 text-sm uppercase tracking-widest">Bolivia Fitness</p>
      </div>
    </section>
  );
}
