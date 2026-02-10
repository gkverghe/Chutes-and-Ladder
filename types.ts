
export interface Player {
  id: number;
  name: string;
  position: number; // 1 to 100
  color: string;
  isAI: boolean;
}

export interface Portal {
  from: number;
  to: number;
  type: 'chute' | 'ladder';
}

export interface GameState {
  players: Player[];
  currentPlayerIndex: number;
  isGameOver: boolean;
  winner: Player | null;
  lastRoll: number | null;
  gameLog: string[];
  isRolling: boolean;
  isMoving: boolean; // New state to track if a piece is currently in motion
  vsAI: boolean;     // New state to track game mode
}
