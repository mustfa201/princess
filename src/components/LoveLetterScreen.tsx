/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, Sparkles, MapPin, Compass, Gift, Mail, 
  ChevronDown, Volume2, VolumeX, Flame, Star, Trophy
} from 'lucide-react';
import { loveMusicBox } from '../utils/audio';
import { COMPLIMENTS } from '../data';
import { PrincessPhoto } from '../types';

interface LoveLetterScreenProps {
  printedPrincesses: PrincessPhoto[];
}

interface FloatingHeart {
  id: number;
  x: number;
  y: number;
  size: number;
  emoji: string;
}

export default function LoveLetterScreen({ printedPrincesses }: LoveLetterScreenProps) {
  const [envelopeOpen, setEnvelopeOpen] = useState<boolean>(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState<boolean>(false);
  const [activeNote, setActiveNote] = useState<string>('');
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);
  const [currentCompliment, setCurrentCompliment] = useState<string>('');
  const [shakingJar, setShakingJar] = useState<boolean>(false);
  const [hugsCount, setHugsCount] = useState<number>(0); 
  const [kissesCount, setKissesCount] = useState<number>(0); 

  useEffect(() => {
    // Automatically reveal a starting compliment
    setCurrentCompliment("Tap the magic compliment jar below for a direct whisper from my heart! ✨");
    // Hard reset so dev-server/hot-reload never shows stale defaults
    setHugsCount(0);
    setKissesCount(0);
    
    return () => {
      loveMusicBox.stopMelody();
    };
  }, []);

  const handleToggleMusic = () => {
    const playing = loveMusicBox.toggleMelody((note) => {
      setActiveNote(note);
      // Automatically clear after a short delay
      setTimeout(() => setActiveNote(''), 400);
    });
    setIsPlayingMusic(playing);
  };

  const throwKiss = () => {
    loveMusicBox.playNote(587.33, 0.4); // Sweet note
    setKissesCount(prev => prev + 1);

    // Create a batch of cute floating strawberries, oranges, stars, and Cancer signs
    const newHearts: FloatingHeart[] = Array.from({ length: 15 }).map((_, i) => ({
      id: Date.now() + i,
      x: 10 + Math.random() * 80, // Screen width range 10% - 90%
      y: 80, 
      size: 18 + Math.random() * 28,
      emoji: ['🍓', '🍊', '⭐', '♋', '✨', '💖', '😘', '🌸', '💝', '🌹'][Math.floor(Math.random() * 10)]
    }));

    setHearts(prev => [...prev, ...newHearts]);

    // Cleanup after 3s
    setTimeout(() => {
      setHearts(prev => prev.filter(h => !newHearts.includes(h)));
    }, 3000);
  };

  const triggerHug = () => {
    loveMusicBox.playNote(440.00, 0.6); // Cozy note
    setHugsCount(prev => prev + 1);

    // Create a batch of cozy floating hugs with strawberries and oranges too!
    const newHugs: FloatingHeart[] = Array.from({ length: 15 }).map((_, i) => ({
      id: Date.now() + i,
      x: 10 + Math.random() * 80,
      y: 80,
      size: 18 + Math.random() * 28,
      emoji: ['🤗', '🍓', '🍊', '⭐', '♋', '✨', '💝', '💖', '🌸'][Math.floor(Math.random() * 9)]
    }));

    setHearts(prev => [...prev, ...newHugs]);

    // Cleanup after 3s
    setTimeout(() => {
      setHearts(prev => prev.filter(h => !newHugs.includes(h)));
    }, 3000);

    // Cute bubble expansion ripple
    const container = document.getElementById('letter-container');
    if (container) {
      container.classList.add('animate-pulse');
      setTimeout(() => {
        container.classList.remove('animate-pulse');
      }, 800);
    }
  };

  const shakeJar = () => {
    if (shakingJar) return;
    setShakingJar(true);
    loveMusicBox.playNote(659.25, 0.3);

    // Shake delay
    setTimeout(() => {
      setShakingJar(false);
      // Select a random compliment
      const randIdx = Math.floor(Math.random() * COMPLIMENTS.length);
      setCurrentCompliment(COMPLIMENTS[randIdx].text + " " + COMPLIMENTS[randIdx].emoji);
      loveMusicBox.playChimes();
    }, 850);
  };

  // Pre-compiled core text for her
  const loveLetterText = `~ ✦ ~
With all of my heart, forever and always

My Dearest, My Everything,

I have written this letter a thousand times in my heart before I ever put it into words, because some feelings are so big, so overwhelming, so completely consuming, that ordinary language feels too small to hold them. But I need you to know. I need you to feel every single word of this, deep in your soul, the way I feel you in mine.

I love you. And I don't mean that lightly. I mean it in the way that the moon loves the night, completely, without conditions, without end. I love you in the quiet mornings before the world wakes up. I love you in the middle of ordinary days when a thought of you makes me smile for no reason anyone else could see. I love you in every version of every moment, and I would choose you over and over and over again without a single hesitation.

And those eyes of yours. Oh, those eyes. They are the most beautiful thing I have ever seen in my life. When you look at me, I swear the rest of the world disappears. There is something in your eyes that is pure magic, a warmth and a depth that I could get lost in forever and never once want to find my way back. You don't even know what you do to me when you look at me like that. You are breathtaking, entirely, completely, unbelievably breathtaking.

I am yours. Every piece of me, every thought, every dream, every heartbeat, belongs to you. There is no part of me that does not love you. And I want you to carry that with you wherever you go, like a light in your pocket: you are loved fiercely, you are loved wholly, you are loved by someone who sees all of you and thinks the world got so, so lucky the day you came into it.

You are the most beautiful thing in my life. Not just the way you look, though my God, you are stunning, but the way you laugh, the way you care, the way you carry yourself. The way you make ordinary moments feel like something worth remembering forever. You are beauty in every form it takes, and I am so grateful, every single day, that I get to call you mine.

No one could ever replace you. Not in a million lifetimes. You are not just one of a kind, you are the only kind. There is no one who laughs like you, loves like you, or makes me feel the way you do. You are irreplaceable in the truest, deepest, most permanent sense of that word. My heart only has one name written across it, and that name is yours.

And I want to marry you. Only you. I want to stand before everyone we love and promise you forever out loud, because quietly knowing it in my heart is not enough anymore. I want the whole world to know that I chose you and that I would choose you every single day for the rest of my life. I am not just in love with you. I am committed to you, devoted to you, and I am going to spend my whole life making sure you never, ever doubt how deeply you are loved.

So this is me, telling you with everything I have: you are my person. My favorite person. My forever person. And I cannot wait to spend the rest of my life proving it to you.

Completely and forever yours,
Your Husband ♡
~ ✦ ~`;

  return (
    <div id="letter-container" className="min-h-screen bg-pink-100 love-grid-dots flex flex-col items-center p-4 pb-20 relative select-none overflow-hidden">
      
      {/* Drifting atmospheric slow fruits, stars and Cancer symbols */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div 
          animate={{ y: [0, -30, 0], rotate: [0, 360] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[12%] left-[4%] text-3xl opacity-40 select-none"
        >
          🍓
        </motion.div>
        <motion.div 
          animate={{ y: [10, -20, 10], rotate: [0, -360] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[35%] right-[6%] text-3xl opacity-40 select-none"
        >
          🍊
        </motion.div>
        <motion.div 
          animate={{ scale: [0.9, 1.3, 0.9], rotate: [0, 15, -15, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[28%] left-[6%] text-4xl text-yellow-500 opacity-55"
        >
          ⭐
        </motion.div>
        <motion.div 
          animate={{ rotate: -360 }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[48%] right-[8%] text-4xl text-pink-600 opacity-50 font-bold"
        >
          ♋
        </motion.div>
        <motion.div 
          animate={{ y: [0, -15, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[65%] left-[8%] text-3xl opacity-40 select-none"
        >
          🍓
        </motion.div>
        <motion.div 
          animate={{ y: [0, 25, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[10%] right-[12%] text-3xl opacity-45 select-none"
        >
          🍊
        </motion.div>
      </div>

      {/* Absolute floating hearts renderer */}
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
        {hearts.map((h) => (
          <motion.div
            key={h.id}
            initial={{ opacity: 1, x: `${h.x}vw`, y: '80vh', scale: 0.5 }}
            animate={{ 
              opacity: 0, 
              x: `${h.x + (Math.random() - 0.5) * 30}vw`,
              y: '10vh', 
              scale: 1.5,
              rotate: (Math.random() - 0.5) * 60
            }}
            transition={{ duration: 2.2, ease: "easeOut" }}
            className="absolute pointer-events-none"
            style={{ fontSize: `${h.size}px` }}
          >
            {h.emoji}
          </motion.div>
        ))}
      </div>

      {/* Floating Note Visualizer */}
      <AnimatePresence>
        {activeNote && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 10 }}
            animate={{ opacity: 1, scale: 1.2, y: -20 }}
            exit={{ opacity: 0 }}
            className="fixed top-8 right-8 z-40 bg-white text-pink-600 font-mono text-xs font-bold px-3 py-1.5 rounded-full shadow-md border border-pink-300 flex items-center gap-1"
          >
            🎵 {activeNote}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Music Box Controller Float Button */}
      <button
        onClick={handleToggleMusic}
        className={`fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:scale-110 active:scale-90 transition-all cursor-pointer opacity-90 ${
          isPlayingMusic 
            ? 'bg-pink-600 text-white animate-spin' 
            : 'bg-white text-pink-600 border border-pink-300'
        }`}
        style={{ animationDuration: '8s' }}
      >
        {isPlayingMusic ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
      </button>

      {/* MAIN ENVELOPE FLOW */}
      {!envelopeOpen ? (
        <div className="min-h-screen flex flex-col items-center justify-center max-w-md w-full text-center relative z-10 p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full flex flex-col items-center"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="relative cursor-pointer group"
              onClick={() => {
                loveMusicBox.playChimes();
                setEnvelopeOpen(true);
              }}
            >
              {/* Virtual Glowing Red Mailbox Sealed Letter */}
              <div className="w-72 h-44 bg-white rounded-[32px] border-4 border-pink-300 shadow-2xl relative overflow-hidden flex items-center justify-center p-4">
                <div className="absolute top-0 inset-x-0 h-4 bg-pink-100" />
                
                {/* Diagonal lines mapping the physical envelope fold */}
                <svg className="absolute inset-0 w-full h-full text-pink-200" fill="none" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M0,0 L50,50 L100,0" stroke="currentColor" strokeWidth="2" />
                  <path d="M0,100 L40,55" stroke="currentColor" strokeWidth="2" />
                  <path d="M100,100 L60,55" stroke="currentColor" strokeWidth="2" />
                </svg>

                {/* Wax Seal Initials Badge */}
                <motion.div
                  whileHover={{ scale: 1.15 }}
                  className="w-16 h-16 rounded-full bg-gradient-to-r from-pink-500 to-rose-600 border-4 border-white shadow-lg flex items-center justify-center z-10 text-white relative"
                >
                  <Heart className="w-6 h-6 fill-white text-white animate-pulse" />
                  <span className="absolute text-[8px] font-mono font-bold text-pink-100 tracking-wider uppercase -bottom-1 bg-pink-600 px-1 rounded">OPEN ME</span>
                </motion.div>
              </div>

              {/* Sparkle lines floating over seal */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-96 h-96 border border-dashed border-pink-300/50 rounded-full animate-spin opacity-40" style={{ animationDuration: '40s' }} />
            </motion.div>

            <h3 className="font-sans font-extrabold text-[#9d174d] text-xl tracking-tight mt-10">
              A Sealed Letter for You 💌
            </h3>
            <p className="text-pink-850/80 font-bold text-xs max-w-xs mt-2 leading-relaxed">
              Sweetheart, I left my whole heart inside this envelope. Tap the pulsing golden wax seal above to slide it open!
            </p>
          </motion.div>
        </div>
      ) : (
        /* EXPANDED INTERACTIVE LOVE LETTER */
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-2xl px-2 py-4 flex flex-col items-center"
        >
          {/* TOP PRINCESS MATCH BADGE COLLECTIONS */}
          <div className="w-full flex flex-col items-center text-center mt-2 mb-8 bg-white border-2 border-pink-300 p-4 rounded-3xl relative overflow-hidden">
            <div className="absolute top-2 right-2 text-pink-300 opacity-20 text-xl">⭐</div>
            <span className="text-[10px] font-mono font-extrabold text-pink-600 tracking-widest uppercase block mb-1.5">♥ ACTIVE FAIRY PRINCESS MATCH ♥</span>
            
            {/* Show printing history if multiple, or the active printed princess */}
            <div className="flex gap-2 items-center flex-wrap justify-center">
              {printedPrincesses.length > 0 ? (
                printedPrincesses.map((p, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 bg-pink-50 shadow-xs border border-pink-200 px-3 py-1 rounded-full text-xs font-bold text-pink-700">
                    👑 {p.name}
                  </div>
                ))
              ) : (
                <div className="text-xs text-pink-500 font-bold">Pure Love Royalty Unlocked</div>
              )}
            </div>
          </div>

          {/* PHYSICAL LINEN-TEXTURED PAPER LETTER FRAME */}
          <motion.article
            initial={{ y: 50 }}
            animate={{ y: 0 }}
            transition={{ type: "spring", stiffness: 60 }}
            className="w-full bg-[#fdfaf6] border-4 border-[#e6dfd3] shadow-2xl rounded-[32px] p-6 sm:p-12 relative overflow-hidden max-w-xl flex flex-col"
          >
            {/* Letter Head Logo decoration */}
            <div className="flex items-center justify-between border-b border-[#F0E3CB] pb-4 mb-8 font-mono text-[10px] text-amber-800 select-none font-bold">
              <span>FOR MY ONLY PRINCESS 👑</span>
              <span>DATE: CURRENT LOVING DAY</span>
            </div>

            {/* Letter Handwriting Text */}
            <span className="text-pink-500 text-lg mb-4 font-bold select-none">♥</span>
            <div className="font-sans text-amber-950 leading-relaxed text-sm whitespace-pre-line tracking-wide border-b border-[#F0E3CB]/60 pb-8 font-bold">
              {loveLetterText}
            </div>

            {/* Signature Badge */}
            <div className="mt-6 self-end text-right font-serif italic text-amber-900 pr-4">
              <span className="block text-xs text-amber-800/60 tracking-wider uppercase font-sans font-extrabold not-italic">Written physically by</span>
              <span className="text-lg font-bold block mt-1">Mustfa ♥</span>
            </div>
          </motion.article>

          {/* SECTION 2: SURPRISE EXPERIMENTS & INTERACTIVE TRAY */}
          <div className="w-full max-w-xl text-center mt-12 mb-4">
            <h4 className="font-sans font-black text-pink-800 text-sm tracking-widest uppercase mb-1">
              ─ SURPRISE SURGICAL TRAY ─
            </h4>
            <p className="text-pink-900 font-bold text-[11px]">
              Tap these cute activities below to trigger real-time love responses to my terminal!
            </p>
          </div>

          {/* SURPRISE ACTIVITIES BENTO GRID */}
          <div className="w-full max-w-xl grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            
            {/* ACTIVITIES BOX 1: COMPLIMENTS SHAKER JAR */}
            <motion.div
              whileHover={{ y: -4 }}
              className="bg-white rounded-[32px] p-6 border-4 border-pink-300 shadow-md flex flex-col items-center justify-between gap-4 text-center group"
            >
              <div className="flex flex-col items-center">
                <span className="text-[10px] font-mono tracking-widest font-bold text-pink-505 uppercase">COMPLIMENT DIAL</span>
                <h5 className="font-sans font-black text-pink-850 text-sm mt-1">Whispering Jar ✨</h5>
              </div>

              {/* Shaker jar item graphic/icon */}
              <motion.div
                animate={shakingJar ? {
                  rotate: [-15, 15, -15, 15, 0],
                  scale: [1, 1.1, 1]
                } : {}}
                onClick={shakeJar}
                className="w-20 h-24 bg-pink-50 rounded-b-2xl rounded-t-lg border-2 border-pink-300 relative shadow-inner cursor-pointer flex flex-col items-center justify-center pt-4"
              >
                {/* Vintage Cork lid */}
                <div className="absolute top-0 w-12 h-3.5 bg-amber-700/80 rounded-t-sm border border-amber-800" />
                <Gift className="w-8 h-8 text-pink-500 fill-pink-100 group-hover:scale-110 transition-transform" />
                <motion.span 
                  animate={{ scale: [1, 1.2, 1] }} 
                  transition={{ repeat: Infinity, duration: 2 }} 
                  className="text-xs mt-1 block"
                >
                  🍭
                </motion.span>
              </motion.div>

              {/* Display card showing parsed complement */}
              <div className="p-3.5 bg-pink-50 rounded-2xl text-xs text-pink-700 border border-pink-100 min-h-[50px] flex items-center justify-center font-bold">
                {currentCompliment}
              </div>

              <button
                onClick={shakeJar}
                disabled={shakingJar}
                className="w-full py-2 bg-pink-500 hover:bg-pink-600 text-white font-sans font-bold rounded-lg text-xs tracking-tight transition-colors cursor-pointer border border-pink-600 uppercase"
              >
                {shakingJar ? 'Shaking Jar...' : 'Shake the Jar 💖'}
              </button>
            </motion.div>

            {/* ACTIVITIES BOX 2: LONG DISTANCE LOVE COMPASS */}
            <motion.div
              whileHover={{ y: -4 }}
              className="bg-white rounded-[32px] p-6 border-4 border-pink-300 shadow-md flex flex-col items-center justify-between text-center"
            >
              <div className="flex flex-col items-center w-full">
                <span className="text-[10px] font-mono tracking-widest font-bold text-pink-505 uppercase">HEART SYNC MAP</span>
                <h5 className="font-sans font-black text-pink-850 text-sm mt-1">Dual Pulse Ribbon 📍</h5>
              </div>

              {/* Visual Maps join map coordinates */}
              <div className="w-full flex justify-between items-center py-4 px-3 relative my-2">
                <div className="flex flex-col items-center gap-1 z-10">
                  <div className="w-9 h-9 rounded-full bg-pink-100 shadow-xs flex items-center justify-center text-pink-700 font-sans font-bold text-xs ring-4 ring-pink-50">
                    📍
                  </div>
                  <span className="text-[10px] font-bold text-pink-800 font-sans">My Heart</span>
                </div>

                {/* Pulsing Connected love path wire */}
                <div className="flex-1 h-1.5 border-t-2 border-dashed border-pink-400 relative mx-1">
                  <motion.div
                    animate={{ left: ['0%', '100%', '0%'] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    className="absolute -top-2 w-4.5 h-4.5 rounded-full bg-pink-500 flex items-center justify-center text-[9px] text-white shadow-xs font-bold"
                  >
                    ♥
                  </motion.div>
                </div>

                <div className="flex flex-col items-center gap-1 z-10">
                  <div className="w-9 h-9 rounded-full bg-pink-100 shadow-xs flex items-center justify-center text-pink-700 font-sans font-bold text-xs ring-4 ring-pink-50">
                    📍
                  </div>
                  <span className="text-[10px] font-bold text-pink-800 font-sans">You Queen</span>
                </div>
              </div>

              {/* Realtime stats boxes */}
              <div className="w-full bg-pink-50 p-3 rounded-2xl flex justify-around text-center border border-pink-100/40 mt-1 mb-3">
                <div className="flex flex-col">
                  <span className="font-mono font-bold text-pink-600 text-sm flex justify-center items-center gap-1">
                    <Heart className="w-3.5 h-3.5 fill-pink-500 text-pink-500" />
                    {kissesCount}
                  </span>
                  <span className="text-[9px] font-sans text-pink-800 font-bold capitalize">Kisses Sent</span>
                </div>
                <div className="w-[1px] bg-pink-200" />
                <div className="flex flex-col">
                  <span className="font-mono font-bold text-pink-600 text-sm flex justify-center items-center gap-1">
                    🔋 {hugsCount}
                  </span>
                  <span className="text-[9px] font-sans text-pink-800 font-bold capitalize">Hugs Sent</span>
                </div>
              </div>

              {/* Micro actions selectors */}
              <div className="grid grid-cols-2 gap-2 w-full">
                <button
                  onClick={throwKiss}
                  className="py-2.5 bg-pink-550 hover:bg-pink-600 active:scale-95 text-white font-sans font-bold rounded-xl text-xs tracking-tight transition-transform cursor-pointer shadow-md inline-flex items-center justify-center gap-1"
                >
                  Send Kiss 😘
                </button>
                <button
                  onClick={triggerHug}
                  className="py-2.5 bg-pink-100 hover:bg-pink-200 active:scale-95 text-pink-700 font-sans font-bold rounded-xl text-xs tracking-tight transition-transform cursor-pointer border border-pink-300 inline-flex items-center justify-center gap-1"
                >
                  Send Hug 🤗
                </button>
              </div>
            </motion.div>

          </div>
        </motion.div>
      )}
    </div>
  );
}
