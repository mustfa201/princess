/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Heart, RotateCcw, Camera } from 'lucide-react';

import PINScreen from './components/PINScreen';
import CameraScreen from './components/CameraScreen';
import PhotoPrintOut from './components/PhotoPrintOut';
import LoveLetterScreen from './components/LoveLetterScreen';

import { AppStage, PrincessPhoto } from './types';
import { loveMusicBox } from './utils/audio';

export default function App() {
  const [stage, setStage] = useState<AppStage>('PIN_LOCK');
  const [activePrincess, setActivePrincess] = useState<PrincessPhoto | null>(null);
  const [printedCollection, setPrintedCollection] = useState<PrincessPhoto[]>([]);

  // Sound effects of stage changes
  const transitionTo = (nextStage: AppStage) => {
    setStage(nextStage);
  };

  const handleUnlockSuccess = () => {
    transitionTo('CAMERA_SNAP');
  };

  const handleCameraSnap = (princess: PrincessPhoto) => {
    setActivePrincess(princess);
    // Add to collection if not already included
    setPrintedCollection(prev => {
      if (prev.some(p => p.id === princess.id)) {
        return prev;
      }
      return [...prev, princess];
    });
    transitionTo('PHOTO_PRINTED');
  };

  const handlePhotoDeveloperFinish = () => {
    transitionTo('LOVE_LETTER');
  };

  const handleRetakePhoto = () => {
    loveMusicBox.playNote(440, 0.2);
    transitionTo('CAMERA_SNAP');
  };

  return (
    <div className="relative min-h-screen bg-pink-100 text-pink-900 font-sans selection:bg-pink-200 overflow-x-hidden p-3 sm:p-6 border-8 border-pink-300 relative">
      
      {/* GLOWING AMBIENT BACKGROUND DETAILS */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-pink-300/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-rose-300/15 rounded-full blur-3xl" />
      </div>

      {/* CORE FRAME ORCHESTRATION WITH STAGGER TRANSITIONS */}
      <div className="relative z-10 w-full min-h-full flex flex-col justify-between">
        
        {/* UPPER NAVIGATION BAR/DOCK (Visible after PIN stage) */}
        {stage !== 'PIN_LOCK' && (
          <motion.header 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-7xl mx-auto px-2 py-4 flex flex-col sm:flex-row justify-between items-center gap-4 select-none mb-4"
          >
            <div className="flex items-center gap-4 bg-white px-6 py-2 rounded-full border-2 border-pink-400 shadow-sm">
              <span className="text-pink-500 font-bold text-xs sm:text-sm tracking-widest uppercase">Status: Access Granted</span>
              <div className="flex gap-1.5">
                <div className="w-3 h-3 bg-pink-400 rounded-full animate-pulse"></div>
                <div className="w-3 h-3 bg-pink-400 rounded-full"></div>
                <div className="w-3 h-3 bg-pink-400 rounded-full"></div>
                <div className="w-3 h-3 bg-pink-400 rounded-full"></div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-pink-600 font-bold text-xl sm:text-2xl italic tracking-tighter">Amna, My Forever ✨</div>
              
              {/* Quick buttons tray */}
              {stage === 'LOVE_LETTER' && (
                <button
                  onClick={handleRetakePhoto}
                  className="px-3 py-1 bg-pink-500 hover:bg-pink-600 text-white font-sans font-bold text-xs rounded-full shadow-xs transition-colors cursor-pointer border border-pink-600"
                >
                  📸 Camera
                </button>
              )}
            </div>
          </motion.header>
        )}

        {/* CONTAINER VIEWPORTS */}
        <main className="flex-1 w-full max-w-7xl mx-auto flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {stage === 'PIN_LOCK' && (
              <motion.div
                key="pin"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
              >
                <PINScreen onUnlock={handleUnlockSuccess} />
              </motion.div>
            )}

            {stage === 'CAMERA_SNAP' && (
              <motion.div
                key="camera"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
              >
                <CameraScreen onSnap={handleCameraSnap} />
              </motion.div>
            )}

            {stage === 'PHOTO_PRINTED' && activePrincess && (
              <motion.div
                key="printed"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -40 }}
                transition={{ duration: 0.4 }}
              >
                <PhotoPrintOut 
                  princess={activePrincess} 
                  onNextStage={handlePhotoDeveloperFinish} 
                />
              </motion.div>
            )}

            {stage === 'LOVE_LETTER' && (
              <motion.div
                key="letter"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                <LoveLetterScreen printedPrincesses={printedCollection} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* CUTE SIGNATURE FOOTER */}
        <footer className="w-full text-center py-6 text-[10px] text-rose-400 select-none tracking-widest uppercase font-mono relative z-10">
          Made with infinite love for Amna • {new Date().getFullYear()} 🌸
        </footer>
      </div>
    </div>
  );
}
