import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function ShootingStar({ direction = 'ltr', top, startDelay = 0.15 }: { direction?: 'ltr' | 'rtl'; top: string; startDelay?: number }) {
  const isLtr = direction === 'ltr';
  const delay = startDelay;

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ top, left: 0, width: '100%' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0] }}
      transition={{ duration: 1.0, delay, times: [0, 0.08, 0.85, 1] }}
    >
      <motion.div
        style={{ position: 'relative', display: 'flex', alignItems: 'center' }}
        initial={{ x: isLtr ? '-5%' : '105%' }}
        animate={{ x: isLtr ? '105%' : '-5%' }}
        transition={{ duration: 0.85, delay, ease: [0.2, 0.8, 0.6, 1] }}
      >
        {!isLtr && (
          <div style={{
            width: 180, height: 3, borderRadius: 4,
            background: 'linear-gradient(to left, transparent, rgba(255,255,255,0.8))',
            filter: 'blur(0.5px)', flexShrink: 0,
          }} />
        )}
        <div style={{
          width: 10, height: 10, borderRadius: '50%',
          background: 'white', flexShrink: 0,
          boxShadow: '0 0 6px 3px white, 0 0 16px 6px rgba(255,255,255,0.6), 0 0 30px 10px rgba(255,255,255,0.25)',
        }} />
        {isLtr && (
          <div style={{
            width: 180, height: 3, borderRadius: 4,
            background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.8))',
            filter: 'blur(0.5px)', flexShrink: 0,
          }} />
        )}
      </motion.div>
    </motion.div>
  );
}

// Two diagonal stars cross at the exact center of the screen forming an X.
// Rotated ±45° so only x needs animating. Head is anchored at (top:50%, left:50%).
// Trail is absolutely positioned relative to the head using pixel offsets.
const DIAG_DURATION = 2.2;
const TRAIL_W = 520;
const HEAD_R = 11; // radius

function DiagonalStar({ fromTopLeft = true, startDelay = 0 }: { fromTopLeft?: boolean; startDelay?: number }) {
  const rotate = fromTopLeft ? 45 : -45;
  const startX = fromTopLeft ? -2400 : 2400;
  const endX   = fromTopLeft ?  2400 : -2400;

  return (
    <motion.div
      className="absolute inset-0 pointer-events-none overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0] }}
      // duration matches movement so it stays fully visible while crossing
      transition={{ duration: DIAG_DURATION, delay: startDelay, times: [0, 0.04, 0.88, 1] }}
    >
      <motion.div
        style={{ position: 'absolute', top: '50%', left: '50%' }}
        initial={{ x: startX, rotate }}
        animate={{ x: endX,   rotate }}
        transition={{ duration: DIAG_DURATION, delay: startDelay, ease: [0.2, 0.7, 0.5, 1] }}
      >
        {/* Head — centered at (0,0) of the anchor */}
        <div style={{
          position: 'absolute',
          width: HEAD_R * 2, height: HEAD_R * 2, borderRadius: '50%',
          top: -HEAD_R, left: -HEAD_R,
          background: 'white',
          boxShadow: `0 0 8px ${HEAD_R}px white, 0 0 24px ${HEAD_R * 2}px rgba(255,255,255,0.75), 0 0 56px ${HEAD_R * 4}px rgba(255,255,255,0.35)`,
        }} />
        {/* Trail — sits behind the head along the rotated axis.
            fromTopLeft moves in +x → trail is at -x (left of head).
            !fromTopLeft moves in -x → trail is at +x (right of head). */}
        <div style={{
          position: 'absolute',
          width: TRAIL_W, height: 6, borderRadius: 6,
          top: -3,
          ...(fromTopLeft
            ? {
                left: -(TRAIL_W + HEAD_R),
                background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.95))',
              }
            : {
                left: HEAD_R,
                background: 'linear-gradient(to left, transparent, rgba(255,255,255,0.95))',
              }),
          filter: 'blur(1.5px)',
        }} />
      </motion.div>
    </motion.div>
  );
}

export default function IntroAnimation() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hasShown = sessionStorage.getItem('gym-intro-shown');
    if (!hasShown) {
      setShow(true);
      sessionStorage.setItem('gym-intro-shown', 'true');
      
      const timer = setTimeout(() => {
        setShow(false);
      }, 4800);
      
      return () => clearTimeout(timer);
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
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          {/* First pass — horizontal */}
          <ShootingStar direction="ltr" top="calc(50% - 70px)" startDelay={0.15} />
          <ShootingStar direction="rtl" top="calc(50% + 70px)" startDelay={0.15} />
          {/* Second pass — reversed horizontal */}
          <ShootingStar direction="rtl" top="calc(50% - 70px)" startDelay={1.0} />
          <ShootingStar direction="ltr" top="calc(50% + 70px)" startDelay={1.0} />
          {/* Third pass — diagonal X cross */}
          <DiagonalStar fromTopLeft={true} startDelay={1.85} />
          <DiagonalStar fromTopLeft={false} startDelay={1.85} />

          <div className="flex flex-col items-center gap-6">
            <motion.div 
              className="flex items-center gap-3 font-heading font-black text-3xl md:text-5xl uppercase"
              initial={{ opacity: 0, scale: 0.85, letterSpacing: "0.4em" }}
              animate={{ opacity: 1, scale: 1, letterSpacing: "0.15em" }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            >
              <div className="overflow-hidden pb-1">
                <motion.span
                  initial={{ y: 60 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
                  className="block text-white"
                >
                  AESGYM
                </motion.span>
              </div>
              <div className="overflow-hidden pb-1">
                <motion.span
                  initial={{ y: 60 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.5, delay: 0.35, ease: "easeOut" }}
                  className="block gold-gradient-text"
                >
                  BOLIVIA
                </motion.span>
              </div>
            </motion.div>
            
            <motion.div 
              className="h-[2px] bg-primary/70"
              initial={{ width: 0 }}
              animate={{ width: 120 }}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeInOut" }}
            />
            
            <motion.p
              className="text-gray-400 text-xs tracking-[0.3em] uppercase text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.9 }}
            >
              BODYBUILDING · DISCIPLINA · RESULTADOS
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
