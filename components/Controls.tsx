
import React from 'react';
import { GameState } from '../types';

interface ControlsProps {
  gameState: GameState;
  onRoll: () => void;
  onReset: () => void;
  onToggleMode: (vsAI: boolean) => void;
  onNameChange: (id: number, newName: string) => void;
}

const Controls: React.FC<ControlsProps> = ({ gameState, onRoll, onReset, onToggleMode, onNameChange }) => {
  const { players, currentPlayerIndex, isGameOver, isRolling, isMoving, lastRoll, vsAI } = gameState;
  const currentPlayer = players[currentPlayerIndex];
  const canInteract = !isGameOver && !isRolling && !isMoving;

  return (
    <div className="bg-white p-6 rounded-3xl shadow-xl flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-indigo-900">Players</h2>
          <button 
            onClick={onReset}
            className="text-xs font-semibold text-indigo-500 hover:text-indigo-700 transition-colors"
          >
            Reset Game
          </button>
        </div>

        {/* Mode Toggle */}
        <div className="flex bg-gray-100 p-1 rounded-xl">
          <button
            onClick={() => onToggleMode(true)}
            className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${vsAI ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Vs Computer
          </button>
          <button
            onClick={() => onToggleMode(false)}
            className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${!vsAI ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Vs Player
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {players.map((player, idx) => (
          <div 
            key={player.id} 
            className={`p-4 rounded-2xl flex items-center gap-4 transition-all duration-300 border-2 ${
              idx === currentPlayerIndex && !isGameOver ? 'border-indigo-500 bg-indigo-50 scale-105 shadow-md' : 'border-transparent bg-gray-50 opacity-70'
            }`}
          >
            <div 
              className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold shadow-sm transition-transform duration-500 shrink-0"
              style={{ backgroundColor: player.color, transform: idx === currentPlayerIndex && isMoving ? 'scale(1.2)' : 'scale(1)' }}
            >
              {player.name ? player.name.charAt(0).toUpperCase() : '?'}
            </div>
            <div className="flex-1 min-w-0">
              <input 
                type="text"
                value={player.name}
                onChange={(e) => onNameChange(player.id, e.target.value)}
                placeholder="Enter name..."
                disabled={isMoving || isRolling}
                className={`w-full bg-transparent border-none p-0 font-bold focus:ring-0 truncate transition-colors ${
                  idx === currentPlayerIndex && !isGameOver ? 'text-indigo-900' : 'text-gray-700'
                } ${(!isMoving && !isRolling) ? 'hover:bg-indigo-100/50 cursor-text' : 'cursor-default'}`}
              />
              <p className="text-xs text-gray-500 font-medium">Square {player.position} {player.isAI && '• AI'}</p>
            </div>
            {idx === currentPlayerIndex && !isGameOver && (
              <div className="w-2 h-2 rounded-full bg-indigo-500 animate-ping shrink-0" />
            )}
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-col items-center gap-4">
        <div className="relative h-24 w-24 flex items-center justify-center">
          <div 
            className={`w-20 h-20 bg-white border-4 border-indigo-600 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-300 ${isRolling ? 'animate-bounce rotate-12' : ''}`}
          >
            {lastRoll ? (
              <span className="text-4xl font-black text-indigo-900">{lastRoll}</span>
            ) : (
              <span className="text-gray-300 text-3xl">🎲</span>
            )}
          </div>
          {isRolling && (
            <div className="absolute inset-0 bg-white/20 backdrop-blur-[1px] rounded-2xl flex items-center justify-center">
              <span className="animate-spin text-2xl">🌀</span>
            </div>
          )}
        </div>

        <button
          onClick={onRoll}
          disabled={!canInteract || currentPlayer.isAI}
          className={`w-full py-4 px-8 rounded-2xl text-xl font-bold text-white shadow-lg transform transition-all active:scale-95 ${
            !canInteract || currentPlayer.isAI
              ? 'bg-gray-400 cursor-not-allowed grayscale'
              : 'bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-600 hover:to-blue-700 hover:-translate-y-1'
          }`}
        >
          {isGameOver ? "Game Over!" : 
           currentPlayer.isAI ? `${currentPlayer.name}'s Turn...` : 
           isRolling ? "Rolling..." : 
           isMoving ? "Moving..." : "Roll Dice!"}
        </button>
      </div>
    </div>
  );
};

export default Controls;
