import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ── Horizontal shooting star (passes 1 & 2) ── */
function ShootingStar({ direction = 'ltr', top, startDelay = 0.15 }: {
  direction?: 'ltr' | 'rtl'; top: string; startDelay?: number;
}) {
  const isLtr = direction === 'ltr';
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ top, left: 0, width: '100%' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0] }}
      transition={{ duration: 1.0, delay: startDelay, times: [0, 0.08, 0.85, 1] }}
    >
      <motion.div
        style={{ position: 'relative', display: 'flex', alignItems: 'center' }}
        initial={{ x: isLtr ? '-5%' : '105%' }}
        animate={{ x: isLtr ? '105%' : '-5%' }}
        transition={{ duration: 0.85, delay: startDelay, ease: [0.2, 0.8, 0.6, 1] }}
      >
        {!isLtr && (
          <div style={{
            width: 180, height: 3, borderRadius: 4, flexShrink: 0,
            background: 'linear-gradient(to left, transparent, rgba(255,255,255,0.8))',
            filter: 'blur(0.5px)',
          }} />
        )}
        <div style={{
          width: 10, height: 10, borderRadius: '50%', flexShrink: 0,
          background: 'white',
          boxShadow: '0 0 6px 3px white, 0 0 16px 6px rgba(255,255,255,0.6)',
        }} />
        {isLtr && (
          <div style={{
            width: 180, height: 3, borderRadius: 4, flexShrink: 0,
            background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.8))',
            filter: 'blur(0.5px)',
          }} />
        )}
      </motion.div>
    </motion.div>
  );
}

/* ── Collision star — flies from left or right toward screen center ── */
function CollisionStar({ fromLeft = true, startDelay = 0 }: {
  fromLeft?: boolean; startDelay?: number;
}) {
  const TRAIL = 360;
  const HEAD  = 13; // radius

  return (
    <motion.div
      className="absolute inset-0 pointer-events-none overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1] }}
      transition={{ duration: 1.15, delay: startDelay, times: [0, 0.06, 1] }}
    >
      {/* Anchored at screen center */}
      <motion.div
        style={{ position: 'absolute', top: '50%', left: '50%' }}
        initial={{ x: fromLeft ? -1800 : 1800 }}
        animate={{ x: 0 }}
        transition={{ duration: 1.15, delay: startDelay, ease: [0.4, 0, 0.6, 1] }}
      >
        {/* Head */}
        <div style={{
          position: 'absolute',
          width: HEAD * 2, height: HEAD * 2, borderRadius: '50%',
          top: -HEAD, left: -HEAD,
          background: 'white',
          boxShadow: `0 0 10px ${HEAD}px white, 0 0 30px ${HEAD * 2}px rgba(255,255,255,0.8), 0 0 70px ${HEAD * 4}px rgba(255,255,255,0.4)`,
        }} />
        {/* Trail — behind the head relative to travel direction */}
        <div style={{
          position: 'absolute',
          width: TRAIL, height: 5, borderRadius: 5, top: -2.5,
          ...(fromLeft
            ? {
                left: -(TRAIL + HEAD),
                background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.95))',
              }
            : {
                left: HEAD,
                background: 'linear-gradient(to left, transparent, rgba(255,255,255,0.95))',
              }),
          filter: 'blur(1px)',
        }} />
      </motion.div>
    </motion.div>
  );
}

/* ── Explosion flash ── */
function ExplosionFlash({ onDone }: { onDone: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-[200] pointer-events-none"
      style={{ background: 'white' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0] }}
      transition={{ duration: 0.9, times: [0, 0.05, 0.25, 1], ease: 'easeOut' }}
      onAnimationComplete={onDone}
    />
  );
}

/* ── Main intro ── */
export default function IntroAnimation() {
  const [show, setShow]   = useState(false);
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    const hasShown = sessionStorage.getItem('gym-intro-shown');
    if (!hasShown) {
      setShow(true);
      sessionStorage.setItem('gym-intro-shown', 'true');

      // Collision happens at delay 2.0 + duration 1.15 = 3.15 s
      const flashTimer = setTimeout(() => setFlash(true), 3150);
      return () => clearTimeout(flashTimer);
    }
    return () => {};
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {/* Pass 1 */}
          <ShootingStar direction="ltr" top="calc(50% - 70px)" startDelay={0.15} />
          <ShootingStar direction="rtl" top="calc(50% + 70px)" startDelay={0.15} />
          {/* Pass 2 — reversed */}
          <ShootingStar direction="rtl" top="calc(50% - 70px)" startDelay={1.0} />
          <ShootingStar direction="ltr" top="calc(50% + 70px)" startDelay={1.0} />
          {/* Collision */}
          <CollisionStar fromLeft={true}  startDelay={2.0} />
          <CollisionStar fromLeft={false} startDelay={2.0} />

          {/* Flash on collision */}
          {flash && <ExplosionFlash onDone={() => setTimeout(() => setShow(false), 1000)} />}

          {/* Logo */}
          <div className="flex flex-col items-center gap-6">
            <motion.div
              className="flex items-center gap-3 font-heading font-black text-3xl md:text-5xl uppercase"
              initial={{ opacity: 0, scale: 0.85, letterSpacing: '0.4em' }}
              animate={{ opacity: 1, scale: 1, letterSpacing: '0.15em' }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
            >
              <div className="overflow-hidden pb-1">
                <motion.span
                  initial={{ y: 60 }} animate={{ y: 0 }}
                  transition={{ duration: 0.5, delay: 0.15, ease: 'easeOut' }}
                  className="block text-white"
                >AESGYM</motion.span>
              </div>
              <div className="overflow-hidden pb-1">
                <motion.span
                  initial={{ y: 60 }} animate={{ y: 0 }}
                  transition={{ duration: 0.5, delay: 0.35, ease: 'easeOut' }}
                  className="block gold-gradient-text"
                >BOLIVIA</motion.span>
              </div>
            </motion.div>

            <motion.div
              className="h-[2px] bg-primary/70"
              initial={{ width: 0 }} animate={{ width: 120 }}
              transition={{ duration: 0.8, delay: 0.6, ease: 'easeInOut' }}
            />

            <motion.p
              className="text-gray-400 text-xs tracking-[0.3em] uppercase text-center"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.9 }}
            >
              BODYBUILDING · DISCIPLINA · RESULTADOS
            </motion.p>

            <motion.p
              className="text-white/60 text-sm tracking-[0.2em] uppercase text-center"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.1 }}
            >
              Saul Camacho
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
