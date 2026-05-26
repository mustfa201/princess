/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PrincessPhoto } from '../types';
import { loveMusicBox } from '../utils/audio';

interface PhotoPrintOutProps {
  princess: PrincessPhoto;
  onNextStage: () => void;
}

export default function PhotoPrintOut({ princess, onNextStage }: PhotoPrintOutProps) {
  const [developed, setDeveloped] = useState<boolean>(false);
  const fullCaption = "you look beautiful and mine every single moment Mrs. Mustfa";

  useEffect(() => {
    // Play a delightful cute developing tune
    loveMusicBox.playChimes();

    // Developing phase takes about 3 seconds
    const timer = setTimeout(() => {
      setDeveloped(true);
      // Play note indicating finished development
      loveMusicBox.playNote(880.00, 1.2);
    }, 3200);

    return () => clearTimeout(timer);
  }, [princess]);

  return (
    <div className="min-h-screen bg-pink-100 flex flex-col items-center justify-center p-4 relative overflow-hidden select-none">
      {/* Sparkle background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] left-[20%] animate-pulse text-yellow-300 text-xl">⭐</div>
        <div className="absolute top-[30%] right-[25%] animate-ping text-pink-400 text-lg">💖</div>
        <div className="absolute bottom-[25%] left-[15%] animate-pulse text-pink-300 text-2xl">✨</div>
      </div>

      <div className="w-full max-w-sm flex flex-col items-center">
        {/* Slot simulation at the top */}
        <div className="w-64 h-3.5 bg-zinc-800 rounded-full shadow-inner relative z-20 border border-pink-400">
          <div className="absolute inset-x-4 top-1 h-1 bg-zinc-950 rounded-full" />
        </div>

        {/* POLAROID PHOTO WRAPPER */}
        <motion.div
          initial={{ y: -180, opacity: 0.2 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 2.2, ease: "easeOut" }}
          className="w-full bg-white rounded-[32px] p-4 pt-5 pb-8 shadow-2xl border-4 border-pink-300 flex flex-col items-center relative z-10 mt-[-8px]"
        >
          {/* Virtual Washi Tape item */}
          <div className="absolute -top-4 w-28 h-7 bg-pink-100 border border-pink-300 rounded-xs shadow-xs rotate-[-3deg] backdrop-blur-xs flex items-center justify-center text-[10px] font-mono font-bold tracking-widest text-pink-600 uppercase">
            ♥ FOR AMNA
          </div>

          {/* PHOTO BOX CONTAINER */}
          <div className="relative w-full aspect-square bg-slate-900 rounded-2xl overflow-hidden border-2 border-slate-100 shadow-inner">
            {/* Real photo display */}
            <motion.img
              initial={{ filter: 'grayscale(100%) brightness(5%) contrast(150%) blur(4px)' }}
              animate={developed ? {
                filter: 'grayscale(0%) brightness(100%) contrast(100%) blur(0px)'
              } : {}}
              transition={{ duration: 3.5 }}
              src={princess.imageUrl}
              alt={princess.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover select-none"
              style={{ transform: 'scaleX(-1)' }}
            />

            {/* Shimmering Magic Golden overlay during development */}
            {!developed && (
              <motion.div
                animate={{ opacity: [0.1, 0.4, 0.1], y: [-50, 150, -50] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 bg-gradient-to-t from-transparent via-yellow-200/30 to-transparent pointer-events-none mix-blend-overlay"
              />
            )}

            {/* Developing Chemical Matte Screen */}
            <motion.div
              animate={developed ? { opacity: 0 } : { opacity: [0.9, 0.7, 0.8] }}
              transition={{ duration: 3.2 }}
              className="absolute inset-0 bg-indigo-950/20 mix-blend-color-dodge transition-opacity duration-1000 pointer-events-none"
            />

            {/* Sparkles Overlay when developed */}
            {developed && (
              <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: [0.9, 1.1, 1], opacity: [0.2, 0.8, 0.3] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                  className="absolute text-yellow-300 text-3xl top-4 right-4"
                >
                  ✨
                </motion.div>
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: [0.9, 1.1, 1], opacity: [0.2, 0.8, 0.3] }}
                  transition={{ repeat: Infinity, duration: 2.5, delay: 0.5 }}
                  className="absolute text-pink-300 text-2xl bottom-6 left-6"
                >
                  🌸
                </motion.div>
              </div>
            )}
          </div>

          {/* CAPTION ZONE */}
          <div className="w-full mt-6 text-center">
            {/* Princess Title Badge */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={developed ? { scale: 1, opacity: 1 } : {}}
              transition={{ delay: 1 }}
              className="inline-flex items-center gap-1 px-3 py-1 bg-pink-50 text-pink-600 font-sans font-bold rounded-full text-xs tracking-tight border border-pink-200"
            >
              👑 My Forever: <span className="text-pink-700 font-extrabold">Amna</span>
            </motion.div>

            {/* "omg sooo prettyy 😍✨" Caption */}
            <div className="mt-4 font-sans font-extrabold text-pink-600 text-xl font-serif italic tracking-tight min-h-[28px]">
              <motion.span
                initial={{ opacity: 0 }}
                animate={developed ? { opacity: 1 } : {}}
                transition={{ duration: 1.2, delay: 0.5 }}
              >
                {fullCaption}
              </motion.span>
            </div>

            {/* Interactive description explaining why she is a princess */}
            <div className="mt-3 px-2 text-pink-900 font-sans text-xs font-bold font-medium min-h-[64px] leading-relaxed">
              {developed ? (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 1.2 }}
                >
                  {princess.description}
                </motion.p>
              ) : (
                <div className="flex flex-col items-center justify-center gap-1.5 py-4">
                  <div className="flex gap-1 justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-bounce delay-0" />
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-bounce delay-150" />
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-bounce delay-300" />
                  </div>
                  <span className="font-mono text-[9px] text-pink-405 uppercase tracking-widest font-bold">Developing magic photo...</span>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Action Button to love letter */}
        <AnimatePresence>
          {developed && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ delay: 2, duration: 0.6 }}
              onClick={() => {
                loveMusicBox.playChimes();
                onNextStage();
              }}
              className="mt-8 px-6 py-3.5 bg-pink-500 hover:bg-pink-600 text-white font-sans font-bold text-sm rounded-full shadow-lg transition-all border border-pink-400 flex items-center gap-2 cursor-pointer outline-hidden hover:scale-105 active:scale-95 text-center group"
            >
              Open My Love Letter for You
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
