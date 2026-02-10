
import React, { useMemo } from 'react';
import { Player } from '../types';
import { GRID_SIZE, PORTALS } from '../constants';
import Square from './Square';

interface BoardProps {
  players: Player[];
}

const Board: React.FC<BoardProps> = ({ players }) => {
  // Generate square coordinates for SVG drawing
  const squares = useMemo(() => {
    const list = [];
    for (let r = 0; r < GRID_SIZE; r++) {
      const row = GRID_SIZE - 1 - r;
      const isReversed = r % 2 !== 0; // Alternating rows
      for (let c = 0; c < GRID_SIZE; c++) {
        const col = isReversed ? (GRID_SIZE - 1 - c) : c;
        const squareNumber = row * GRID_SIZE + col + 1;
        list.push({
          number: squareNumber,
          row: r,
          col: c
        });
      }
    }
    // Sort by square number for easy lookup
    return list.sort((a, b) => a.number - b.number);
  }, []);

  const getSquarePos = (num: number) => {
    const s = squares[num - 1];
    if (!s) return { x: 0, y: 0 };
    // Center of square in %
    return {
      x: s.col * 10 + 5,
      y: s.row * 10 + 5
    };
  };

  return (
    <div className="relative w-full pb-[100%] h-0 bg-gray-50 rounded-xl overflow-hidden shadow-inner">
      {/* The Grid */}
      <div className="absolute inset-0 grid grid-cols-10 grid-rows-10">
        {Array.from({ length: 100 }).map((_, i) => {
          // Calculate logical square number based on boustrophedon layout
          const r = Math.floor(i / 10);
          const c = i % 10;
          const isReversed = r % 2 !== 0;
          const logicalCol = isReversed ? (9 - c) : c;
          const logicalRow = 9 - r;
          const num = logicalRow * 10 + logicalCol + 1;
          
          return (
            <Square 
              key={num} 
              number={num} 
              players={players.filter(p => p.position === num)} 
            />
          );
        })}
      </div>

      {/* SVG Overlay for Portals (Chutes and Ladders) */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100">
        <defs>
          <marker id="arrowhead" markerWidth="3" markerHeight="3" refX="0" refY="1.5" orient="auto">
            <polygon points="0 0, 3 1.5, 0 3" fill="#ef4444" />
          </marker>
        </defs>
        {PORTALS.map((portal, idx) => {
          const start = getSquarePos(portal.from);
          const end = getSquarePos(portal.to);
          const isLadder = portal.type === 'ladder';
          
          return (
            <g key={`portal-${idx}`}>
              {isLadder ? (
                // Ladder Visuals
                <line 
                  x1={start.x} y1={start.y} 
                  x2={end.x} y2={end.y} 
                  stroke="#10b981" 
                  strokeWidth="1.2" 
                  strokeDasharray="0.5 1.5"
                  className="opacity-60"
                />
              ) : (
                // Chute Visuals
                <path 
                  d={`M ${start.x} ${start.y} Q ${(start.x + end.x) / 2 + 5} ${(start.y + end.y) / 2} ${end.x} ${end.y}`}
                  fill="none"
                  stroke="#f43f5e"
                  strokeWidth="0.8"
                  strokeLinecap="round"
                  className="opacity-50"
                  markerEnd="url(#arrowhead)"
                />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export default Board;
