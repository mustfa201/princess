/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PrincessPhoto, Compliment } from './types';
import amnaPhoto from './assets/amna.png';

export const PRINCESSES: PrincessPhoto[] = [
  {
    id: 'amna',
    name: 'Amna 🌹',
    imageUrl: amnaPhoto,
    aestheticColor: 'from-pink-100 to-rose-200',
    description: 'Amna, you are my forever. My heart recognizes you in every lifetime, and I choose you in every one.',
    themeSongNotes: [440, 493.88, 554.37, 587.33, 659.25]
  }
];

export const COMPLIMENTS: Compliment[] = [
  { id: '1', text: "Your smile is my favorite visual in the entire universe.", emoji: "💖" },
  { id: '2', text: "Even though we are miles apart, you hold my heart closer than anyone ever could.", emoji: "🌸" },
  { id: '3', text: "OMGGGG, you are seriously the prettiest person to exist!", emoji: "👑" },
  { id: '4', text: "Your voice is like a gentle lullaby that makes all my worries disappear.", emoji: "🎵" },
  { id: '5', text: "Every single day I wake up so grateful that I get to call you mine.", emoji: "💌" },
  { id: '6', text: "You have this magical superpower of making my day a hundred times brighter with just a single text.", emoji: "🌟" },
  { id: '7', text: "I love you more than all the stars in the midnight sky combined.", emoji: "🌌" },
  { id: '8', text: "You are my princess, my dream girl, and my best friend, all wrapped into one perfect human.", emoji: "🧸" },
  { id: '9', text: "I already have my ticket to your heart and it is a lifetime pass.", emoji: "🎫" },
  { id: '10', text: "Your laughter is literally the soundtrack of my happiest moments.", emoji: "🍭" }
];
