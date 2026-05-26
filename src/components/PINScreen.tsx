/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { KeyRound, HelpCircle, Heart, Lock, Unlock, Sparkles } from 'lucide-react';
import { loveMusicBox } from '../utils/audio';

interface PINScreenProps {
  onUnlock: () => void;
}

export default function PINScreen({ onUnlock }: PINScreenProps) {
  const [pin, setPin] = useState<string>('');
  const [error, setError] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [unlocked, setUnlocked] = useState<boolean>(false);

  const CORRECT_PIN = '1904'; 
  const CORRECT_PIN_ALT = '0419';

  const handleKeyPress = (num: string) => {
    if (pin.length < 4) {
      const newPin = pin + num;
      setPin(newPin);
      
      // Play a delightful tiny pitch note relative to the digit to make the keys feel real and whimsical!
      const pitches = [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25, 587.33, 659.25];
      const digitVal = parseInt(num) || 0;
      loveMusicBox.playNote(pitches[digitVal], 0.3);

      if (newPin.length === 4) {
        if (newPin === CORRECT_PIN || newPin === CORRECT_PIN_ALT) {
          // Play a delightful major chord cascade on success
          loveMusicBox.playChimes();
          setUnlocked(true);
          setTimeout(() => {
            onUnlock();
          }, 1200);
        } else {
          // Play a sad discordant beep
          loveMusicBox.playNote(150, 0.4);
          setError(true);
          setTimeout(() => {
            setPin('');
            setError(false);
          }, 800);
        }
      }
    }
  };

  const handleBackspace = () => {
    if (pin.length > 0) {
      setPin(pin.slice(0, -1));
      loveMusicBox.playNote(300, 0.15);
    }
  };

  return (
    <div className="min-h-screen bg-pink-100 love-grid-dots flex flex-col items-center justify-center p-4 selection:bg-pink-200 relative overflow-hidden">
      {/* Decorative Floating Amna-themed Strawberries, Oranges, Stars and Zodiac particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div 
          animate={{ y: [0, -25, 0], rotate: [0, 360, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-12 left-[10%] text-4xl opacity-90"
        >
          🍓
        </motion.div>
        <motion.div 
          animate={{ y: [0, -30, 0], rotate: [0, -360, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-16 right-[12%] text-4xl opacity-90"
        >
          🍊
        </motion.div>
        <motion.div 
          animate={{ scale: [1, 1.3, 1], rotate: [0, 15, -15, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[42%] left-[8%] text-3xl text-yellow-400 font-bold opacity-90"
        >
          ⭐
        </motion.div>
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-[20%] right-[10%] text-4xl text-pink-600 font-extrabold opacity-80"
        >
          ♋
        </motion.div>
        <motion.div 
          animate={{ y: [0, -15, 0], scale: [0.9, 1.1, 0.9] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-1/4 left-[15%] text-3xl opacity-80"
        >
          🍓
        </motion.div>
        <motion.div 
          animate={{ y: [10, -15, 10], scale: [1, 1.2, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute top-[15%] right-[25%] text-3xl opacity-85"
        >
          🍊
        </motion.div>
        <motion.div 
          animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[40%] right-[20%] text-2xl font-bold text-yellow-500"
        >
          ✨
        </motion.div>
        <motion.div 
          animate={{ y: [0, -20, 0], rotate: [0, 45, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="absolute bottom-8 left-[35%] text-3xl text-pink-500"
        >
          ♋
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md bg-white rounded-[40px] p-8 shadow-2xl border-4 border-pink-300 text-center relative z-10"
      >
        {/* Heart Top Badge */}
        <div className="flex justify-center -mt-16 mb-6">
          <div className="relative">
            <motion.div
              animate={unlocked ? { scale: [1, 1.3, 1] } : { scale: [1, 1.08, 1] }}
              transition={{ duration: unlocked ? 0.6 : 1.5, repeat: unlocked ? 1 : Infinity }}
              className="w-16 h-16 rounded-full bg-pink-500 border-2 border-white shadow-md flex items-center justify-center text-white"
            >
              {unlocked ? (
                <Unlock className="w-8 h-8" />
              ) : (
                <Lock className="w-8 h-8" />
              )}
            </motion.div>
            <motion.div 
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute -inset-1 rounded-full bg-pink-300 -z-10 bg-opacity-40 blur-xs"
            />
          </div>
        </div>

        {/* Text Area */}
        <h2 className="font-sans font-bold tracking-tight text-2xl text-pink-600 flex justify-center items-center gap-1.5">
          To My Princess Amna <Sparkles className="w-5 h-5 text-yellow-500 fill-yellow-300" />
        </h2>
        <p className="text-pink-800 text-sm mt-2 mb-8 font-medium">
          Enter the secret pin code of my heart to open your surprise package. Amna is mines forever 💖
        </p>

        {/* Pin Indicator Bubbles */}
        <div className="flex justify-center gap-6 mb-8">
          {[0, 1, 2, 3].map((index) => {
            const hasNum = pin.length > index;
            return (
              <motion.div
                key={index}
                animate={error ? { x: [-5, 5, -5, 5, 0] } : unlocked ? { scale: 1.2, backgroundColor: '#f472b6' } : {}}
                transition={{ duration: error ? 0.3 : 0.2 }}
                className={`w-4 h-4 rounded-full border-2 transition-colors duration-200 ${
                  unlocked 
                    ? 'bg-pink-500 border-pink-500' 
                    : error 
                      ? 'bg-red-500 border-red-500' 
                      : hasNum 
                        ? 'bg-pink-400 border-pink-400' 
                        : 'bg-transparent border-pink-300'
                }`}
              />
            );
          })}
        </div>

        {/* Custom Numeric Keypad */}
        <div className="grid grid-cols-3 gap-3.5 mb-6">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
            <motion.button
              key={num}
              whileTap={{ scale: 0.9 }}
              onClick={() => handleKeyPress(num)}
              disabled={unlocked}
              className="h-14 rounded-2xl bg-pink-50 hover:bg-pink-100 text-pink-700 font-sans font-bold text-lg active:scale-95 transition-all outline-hidden border border-pink-200 flex items-center justify-center cursor-pointer shadow-xs"
            >
              {num}
            </motion.button>
          ))}
          
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => handleKeyPress('0')}
            disabled={unlocked}
            className="col-start-2 h-14 rounded-2xl bg-pink-50 hover:bg-pink-100 text-pink-700 font-sans font-bold text-lg active:scale-95 transition-all outline-hidden border border-pink-200 flex items-center justify-center cursor-pointer shadow-xs"
          >
            0
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleBackspace}
            disabled={unlocked || pin.length === 0}
            className="h-14 rounded-2xl bg-pink-200 hover:bg-pink-300 text-pink-700 active:scale-95 transition-all outline-hidden flex items-center justify-center cursor-pointer"
          >
            ⌫
          </motion.button>
        </div>

        {/* Clue/Hint Button */}
        <div className="mt-4 flex flex-col items-center gap-2">
          <button
            onClick={() => {
              setShowHint(!showHint);
              loveMusicBox.playNote(440, 0.4);
            }}
            className="inline-flex items-center gap-1.5 text-xs text-pink-600 hover:text-pink-700 transition-colors uppercase font-mono tracking-wider font-semibold cursor-pointer"
          >
            <HelpCircle className="w-4 h-4" />
            {showHint ? 'Hide Clue' : 'Need a Clue?'}
          </button>

          <AnimatePresence>
            {showHint && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="p-3 bg-pink-50 border border-pink-100 rounded-2xl text-xs text-pink-850 text-left mt-2 flex gap-2">
                  <Heart className="w-5 h-5 text-pink-400 fill-pink-300 shrink-0 select-none" />
                  <div>
                    <span className="font-semibold block">A secret code of our love!</span>
                    Our secret combination is our special anniversary date: 19th of April (19/04) 🌸 Enter <strong className="font-mono text-pink-700 bg-white px-1.5 py-0.5 rounded border border-pink-200">1904</strong> (or 0419!) to unlock the magic!
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
