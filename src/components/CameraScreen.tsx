/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, ZoomIn, ZoomOut, Zap, Eye, Sparkles, Heart } from 'lucide-react';
import { loveMusicBox } from '../utils/audio';
import { PRINCESSES } from '../data';
import { PrincessPhoto } from '../types';

interface CameraScreenProps {
  onSnap: (princess: PrincessPhoto, customPhotoUrl?: string) => void;
}

export default function CameraScreen({ onSnap }: CameraScreenProps) {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [hasCamera, setHasCamera] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [cameraError, setCameraError] = useState<string>('');
  const [zoom, setZoom] = useState<number>(1);
  const [flashOn, setFlashOn] = useState<boolean>(true);
  const [selectedFilter, setSelectedFilter] = useState<'fairy' | 'retro' | 'warm'>('fairy');
  const [countdown, setCountdown] = useState<number | null>(null);
  const [isFlashing, setIsFlashing] = useState<boolean>(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Initialize Camera
  useEffect(() => {
    let activeStream: MediaStream | null = null;
    async function setupCamera() {
      try {
        setIsLoading(true);
        setCameraError('');
        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error('Camera API unavailable');
        }
        let mediaStream: MediaStream;
        try {
          mediaStream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } }
          });
        } catch {
          // Fallback for browsers/devices that reject facingMode constraint
          mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
        }
        activeStream = mediaStream;
        setStream(mediaStream);
        setHasCamera(true);
      } catch (err) {
        console.warn('Camera access denied or unavailable:', err);
        setHasCamera(false);
        setCameraError('Allow camera permission and use HTTPS.');
      } finally {
        setIsLoading(false);
      }
    }

    setupCamera();

    // Cleanup
    return () => {
      if (activeStream) {
        activeStream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !stream) return;
    video.srcObject = stream;
    video.play().catch(() => {
      // Some browsers require an explicit user interaction; keep UI alive.
    });
  }, [stream]);

  const handleZoomIn = () => {
    if (zoom < 1.8) {
      setZoom(prev => Math.min(prev + 0.2, 1.8));
      loveMusicBox.playNote(400, 0.1);
    }
  };

  const handleZoomOut = () => {
    if (zoom > 1.0) {
      setZoom(prev => Math.max(prev - 0.2, 1.0));
      loveMusicBox.playNote(350, 0.1);
    }
  };

  const handleTriggerSnap = () => {
    if (countdown !== null) return;
    
    // Start countdown at 3
    setCountdown(3);
    loveMusicBox.playNote(523.25, 0.2); // Tone for 3

    const runCountdown = (curr: number) => {
      if (curr === 1) {
        setTimeout(() => {
          setCountdown(null);
          triggerFlash();
        }, 1000);
      } else {
        setTimeout(() => {
          const next = curr - 1;
          setCountdown(next);
          loveMusicBox.playNote(523.25 + (3 - next) * 100, 0.2); // Increment sound pitch
          runCountdown(next);
        }, 1000);
      }
    };

    runCountdown(3);
  };

  const triggerFlash = () => {
    if (flashOn) {
      setIsFlashing(true);
      loveMusicBox.playNote(1200, 0.1); // High pitch flash sound
    } else {
      loveMusicBox.playNote(800, 0.15);
    }

    setTimeout(() => {
      setIsFlashing(false);
      
      // Always pick Amna, and capture the exact frame clicked (when camera is available)
      const selected = { ...PRINCESSES[0] };

      const video = videoRef.current;
      if (video && video.videoWidth > 0 && video.videoHeight > 0) {
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          selected.imageUrl = canvas.toDataURL('image/png');
        }
      }

      onSnap(selected);
    }, 400);
  };

  return (
    <div className="min-h-screen bg-pink-100 flex flex-col items-center justify-center p-4 relative z-10 selection:bg-pink-200 overflow-hidden">
      {/* Slow floating atmospheric background strawberry/orange/star elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div 
          animate={{ y: [0, -25, 0], rotate: [0, 360] }}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
          className="absolute top-[15%] left-[6%] text-3xl opacity-40 select-none"
        >
          🍓
        </motion.div>
        <motion.div 
          animate={{ y: [0, 20, 0], rotate: [0, -360] }}
          transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
          className="absolute top-[28%] right-[7%] text-3xl opacity-40 select-none"
        >
          🍊
        </motion.div>
        <motion.div 
          animate={{ scale: [0.8, 1.2, 0.8] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[25%] left-[9%] text-2xl opacity-50 text-yellow-500"
        >
          ⭐
        </motion.div>
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[45%] right-[9%] text-3xl opacity-40 text-pink-500"
        >
          ♋
        </motion.div>
        <motion.div 
          animate={{ y: [0, -22, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[62%] left-[10%] text-3xl opacity-40 select-none"
        >
          🍓
        </motion.div>
        <motion.div 
          animate={{ y: [0, 18, 0] }}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[8%] right-[14%] text-3xl opacity-40 select-none"
        >
          🍊
        </motion.div>
      </div>

      {/* Sparkly Ambient items */}
      <div className="absolute top-4 flex items-center gap-2 text-pink-600 font-sans font-bold bg-white px-5 py-2.5 rounded-full shadow-md text-xs border border-pink-200 uppercase tracking-widest z-10">
        <Sparkles className="w-4 h-4 text-yellow-500 fill-yellow-300 animate-spin" />
        SMILE FOR ME BEAUTIFUL! 📸
      </div>

      <div className="w-full max-w-lg mt-8">
        {/* PHYSICAL CAMERA BODY DESIGN - Vibrant Palette adaptation */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="bg-pink-500 rounded-[40px] p-6 shadow-2xl border-4 border-pink-600 relative overflow-hidden flex flex-col gap-4 select-none"
        >
          {/* Top Metallic Camera Ridges */}
          <div className="absolute top-0 inset-x-0 h-4 bg-white/30 pointer-events-none" />
          
          {/* Top Physical Buttons Details */}
          <div className="flex justify-between items-center -mt-2 px-6">
            <div className="flex gap-2.5">
              {/* Cute screws */}
              <div className="w-3 h-3 rounded-full bg-pink-300 border border-pink-400 shadow-inner flex items-center justify-center text-[5px] text-pink-700 font-sans">⊛</div>
              <div className="w-3 h-3 rounded-full bg-pink-300 border border-pink-400 shadow-inner flex items-center justify-center text-[5px] text-pink-700 font-sans">⊛</div>
            </div>

            <div className="flex gap-4 items-end">
              {/* Classic Lens details from design */}
              <div className="w-12 h-6 bg-pink-350 rounded-full border border-white"></div>

              {/* Flash Lens */}
              <button
                onClick={() => {
                  setFlashOn(!flashOn);
                  loveMusicBox.playNote(480, 0.1);
                }}
                className={`w-10 h-6 rounded-md shadow-inner flex items-center justify-center transition-colors cursor-pointer ${
                  flashOn ? 'bg-yellow-250 border border-white' : 'bg-pink-600 border border-pink-700'
                }`}
              >
                <Zap className={`w-3.5 h-3.5 ${flashOn ? 'text-yellow-600' : 'text-pink-300'}`} />
              </button>

              {/* Shutter Button Top Cover */}
              <motion.button
                whileTap={{ y: 3 }}
                onClick={handleTriggerSnap}
                disabled={countdown !== null}
                className="w-16 h-4 bg-pink-600 rounded-t-lg border-x-2 border-t-2 border-pink-700 focus:outline-hidden hover:bg-pink-400 transition-colors shadow-md cursor-pointer relative"
              >
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[9px] font-sans font-bold text-pink-100 uppercase tracking-widest leading-none">SNAP</span>
              </motion.button>
            </div>
          </div>

          {/* VIEW FINDER / LCD BACK PANEL */}
          <div className="relative bg-zinc-800 rounded-2xl p-2 border-4 border-pink-450 shadow-2xl aspect-video w-full overflow-hidden flex flex-col justify-between">
            {/* Viewfinder Grid overlay & Camera Specs */}
            <div className="absolute inset-0 border border-white/10 pointer-events-none z-20" />
            
            {/* Camera Specs Header Overlay */}
            <div className="absolute top-1.5 inset-x-3 flex justify-between text-white/70 font-mono text-[9px] z-20 drop-shadow-md select-none">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping inline-block" />
                REC 4k 60FPS
              </span>
              <span className="flex items-center gap-1 border border-white/20 px-1 rounded bg-black/30">
                ZOOM {zoom.toFixed(1)}x
              </span>
              <span className="text-emerald-400">🔋 100%</span>
            </div>

            {/* LIVE FEED CONTAINER */}
            <div className="relative w-full h-full rounded-lg overflow-hidden bg-radial from-pink-900/40 to-slate-900 flex items-center justify-center">
              {hasCamera ? (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  style={{ transform: `scale(${zoom}) scaleX(-1)` }}
                  className={`w-full h-full object-cover transition-transform duration-300 ${
                    selectedFilter === 'fairy' ? 'brightness-110 contrast-95 saturate-110 sepia-10' :
                    selectedFilter === 'retro' ? 'brightness-105 contrast-90 sepia-25 grayscale-0' :
                    'brightness-105 contrast-105 saturate-100 hue-rotate-15'
                  }`}
                />
              ) : (
                /* Falling Back to beautiful stylized princess mirror silhouette */
                <div className="w-full h-full bg-gradient-to-br from-pink-200 to-purple-200 flex flex-col items-center justify-center text-center p-4">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                    className="absolute w-44 h-44 border border-pink-100/40 rounded-full flex items-center justify-center opacity-70 pointer-events-none"
                  >
                    <div className="w-36 h-36 border-2 border-dashed border-pink-300/50 rounded-full" />
                  </motion.div>

                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                    className="z-10 relative bg-white/30 backdrop-blur-md p-4 rounded-full border border-white/40 shadow-xl"
                  >
                    <Heart className="w-12 h-12 text-pink-500 fill-pink-300" />
                  </motion.div>
                  <span className="font-sans font-bold text-pink-700 text-sm tracking-tight mt-4 z-10 drop-shadow-md flex items-center gap-1">
                    Say Cheese! <Sparkles className="w-4 h-4 text-pink-400 fill-pink-450 inline animate-bounce" />
                  </span>
                  <p className="text-pink-850/80 text-[11px] max-w-xs mt-1 z-10 font-bold dropdown shadow-sm bg-white/60 p-1 px-3 rounded-full">
                    {isLoading ? 'Opening camera...' : (cameraError || 'Proceed to capture your magic match!')}
                  </p>
                </div>
              )}

              {/* Interactive Virtual Floating Glass Princess Crown overlay */}
              <div className="absolute top-[25%] left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none z-10">
                <motion.div
                  animate={{ y: [0, -3, 0], scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                  className="text-yellow-400 drop-shadow-[0_4px_12px_rgba(245,158,11,0.6)] flex flex-col items-center"
                >
                  👑
                  <span className="font-mono text-[8px] bg-pink-500 text-white rounded px-2 mt-1 font-bold">HER PRINCESS MAJESTY</span>
                </motion.div>
              </div>

              {/* Countdown overlays */}
              <AnimatePresence>
                {countdown !== null && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.3 }}
                    animate={{ opacity: 1, scale: 1.8 }}
                    exit={{ opacity: 0, scale: 2.2 }}
                    className="absolute inset-0 flex items-center justify-center z-30 font-sans font-bold text-rose-500 drop-shadow-[0_4px_15px_rgba(239,68,68,0.7)] text-5xl"
                  >
                    {countdown}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* White Flash Anim */}
              <AnimatePresence>
                {isFlashing && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-white z-45 flex items-center justify-center"
                    transition={{ duration: 0.05 }}
                  >
                    <div className="font-sans font-bold text-3xl tracking-widest text-slate-800">CHEESE! 📸</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* LCD Lower Bar Details */}
            <div className="flex justify-between items-center text-white/50 font-mono text-[8px] pt-1 z-20">
              <span className="flex items-center gap-1">
                <Eye className="w-2.5 h-2.5" /> AF-S AUTO Focus
              </span>
              <span>FILTER: {selectedFilter.toUpperCase()}</span>
            </div>
          </div>

          {/* LOWER CONTROLS & CAMERA DIALS */}
          <div className="flex justify-between items-center mt-2 px-1 gap-2">
            {/* Filters selectors dial */}
            <div className="flex gap-1.5 items-center">
              <span className="text-[10px] font-sans font-bold text-pink-100 uppercase tracking-wider">FILTERS:</span>
              {(['fairy', 'retro', 'warm'] as const).map((filt) => (
                <button
                  key={filt}
                  onClick={() => {
                    setSelectedFilter(filt);
                    loveMusicBox.playNote(300 + (filt === 'fairy' ? 100 : filt === 'retro' ? 0 : 200), 0.1);
                  }}
                  className={`px-2.5 py-1 text-[9px] font-sans font-bold uppercase rounded-md border transition-all cursor-pointer ${
                    selectedFilter === filt 
                      ? 'bg-pink-700 text-white border-pink-850 shadow-xs' 
                      : 'bg-pink-100 text-pink-700 border-pink-300 hover:bg-pink-200'
                  }`}
                >
                  {filt}
                </button>
              ))}
            </div>

            {/* Camera Zoom Rings */}
            <div className="flex gap-2">
              <button
                onClick={handleZoomOut}
                disabled={zoom <= 1.0}
                className="w-8 h-8 rounded-full bg-pink-400 hover:bg-pink-300 border border-pink-600 text-white font-bold flex items-center justify-center cursor-pointer shadow-inner disabled:opacity-50"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={handleZoomIn}
                disabled={zoom >= 1.8}
                className="w-8 h-8 rounded-full bg-pink-400 hover:bg-pink-300 border border-pink-600 text-white font-bold flex items-center justify-center cursor-pointer shadow-inner disabled:opacity-50"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Large Main Shutter Button Panel */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleTriggerSnap}
              disabled={countdown !== null}
              className="w-16 h-16 rounded-full bg-gradient-to-r from-pink-600 to-rose-600 border-4 border-white shadow-xl flex items-center justify-center text-white active:from-rose-600 transition-all cursor-pointer relative"
            >
              <Camera className="w-6 h-6" />
              <div className="absolute -inset-2 rounded-full bg-pink-400 -z-10 opacity-25 animate-ping" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
