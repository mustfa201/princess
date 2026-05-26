/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface PrincessPhoto {
  id: string;
  name: string;
  imageUrl: string;
  aestheticColor: string;
  description: string;
  themeSongNotes: number[]; // Frequencies for sound effect matching her theme!
}

export interface Compliment {
  id: string;
  text: string;
  emoji: string;
}

export type AppStage = 'PIN_LOCK' | 'CAMERA_SNAP' | 'PHOTO_PRINTED' | 'LOVE_LETTER';
