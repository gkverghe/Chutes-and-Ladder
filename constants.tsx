
import { Portal } from './types';

export const GRID_SIZE = 10;
export const TOTAL_SQUARES = GRID_SIZE * GRID_SIZE;

export const PORTALS: Portal[] = [
  // Ladders
  { from: 1, to: 38, type: 'ladder' },
  { from: 4, to: 14, type: 'ladder' },
  { from: 9, to: 31, type: 'ladder' },
  { from: 21, to: 42, type: 'ladder' },
  { from: 28, to: 84, type: 'ladder' },
  { from: 36, to: 44, type: 'ladder' },
  { from: 51, to: 67, type: 'ladder' },
  { from: 71, to: 91, type: 'ladder' },
  { from: 80, to: 100, type: 'ladder' },
  // Chutes
  { from: 16, to: 6, type: 'chute' },
  { from: 47, to: 26, type: 'chute' },
  { from: 49, to: 11, type: 'chute' },
  { from: 56, to: 53, type: 'chute' },
  { from: 62, to: 19, type: 'chute' },
  { from: 64, to: 60, type: 'chute' },
  { from: 87, to: 24, type: 'chute' },
  { from: 93, to: 73, type: 'chute' },
  { from: 95, to: 75, type: 'chute' },
  { from: 98, to: 78, type: 'chute' },
];

export const PLAYER_COLORS = [
  '#ef4444', // Red 500
  '#3b82f6', // Blue 500
  '#10b981', // Emerald 500
  '#f59e0b', // Amber 500
];
