
import React from 'react';
import { Player } from '../types';

interface WinnerOverlayProps {
  winner: Player;
  onReset: () => void;
}

const WinnerOverlay: React.FC<WinnerOverlayProps> = ({ winner, onReset }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-indigo-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-white rounded-[40px] p-10 max-w-md w-full text-center shadow-2xl transform animate-popIn">
        <div className="text-6xl mb-4">🏆</div>
        <h2 className="text-4xl title-font text-indigo-900 mb-2">We Have a Winner!</h2>
        <div 
          className="inline-block px-6 py-2 rounded-full text-white font-bold mb-6 text-xl shadow-md"
          style={{ backgroundColor: winner.color }}
        >
          {winner.name}
        </div>
        <p className="text-gray-600 mb-8 font-medium">
          Congratulations! You navigated the chutes and climbed the ladders all the way to 100!
        </p>
        <button
          onClick={onReset}
          className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-lg shadow-lg transition-all active:scale-95"
        >
          Play Again
        </button>
      </div>
      
      {/* Confetti-like animations could go here */}
      <style>{`
        @keyframes popIn {
          0% { transform: scale(0.8); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes fadeIn {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        .animate-popIn { animation: popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; }
        .animate-fadeIn { animation: fadeIn 0.4s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default WinnerOverlay;
