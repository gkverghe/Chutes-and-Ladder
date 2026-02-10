
import React from 'react';
import { Player } from '../types';
import { PORTALS } from '../constants';

interface SquareProps {
  number: number;
  players: Player[];
}

const Square: React.FC<SquareProps> = ({ number, players }) => {
  const portal = PORTALS.find(p => p.from === number);
  const isLadder = portal?.type === 'ladder';
  const isChute = portal?.type === 'chute';

  const bgColor = (Math.floor((number - 1) / 10) + (number - 1) % 10) % 2 === 0 
    ? 'bg-indigo-50' 
    : 'bg-white';

  return (
    <div className={`relative flex items-center justify-center border border-indigo-100 ${bgColor} group transition-colors hover:bg-indigo-100`}>
      <span className="absolute top-0.5 left-1 text-[8px] md:text-xs font-bold text-indigo-300">
        {number}
      </span>
      
      {/* Indicators for special squares */}
      {isLadder && (
        <div className="text-emerald-500 font-black text-sm md:text-xl drop-shadow-sm opacity-30 group-hover:opacity-60 transition-opacity">
          ▲
        </div>
      )}
      {isChute && (
        <div className="text-rose-500 font-black text-sm md:text-xl drop-shadow-sm opacity-30 group-hover:opacity-60 transition-opacity">
          ▼
        </div>
      )}

      {/* Players on this square */}
      <div className="flex flex-wrap gap-0.5 md:gap-1 justify-center items-center z-10">
        {players.map((player) => (
          <div
            key={player.id}
            className="w-3 h-3 md:w-6 md:h-6 rounded-full border-2 border-white shadow-md transition-all duration-500 transform scale-110"
            style={{ backgroundColor: player.color }}
            title={player.name}
          />
        ))}
      </div>
    </div>
  );
};

export default Square;
