
import React, { useEffect, useRef } from 'react';

interface GameLogProps {
  logs: string[];
}

const GameLog: React.FC<GameLogProps> = ({ logs }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="bg-indigo-900 rounded-3xl p-6 shadow-xl flex-grow max-h-[400px] flex flex-col">
      <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
        <span className="w-2 h-2 bg-emerald-400 rounded-full" />
        Adventure Log
      </h3>
      <div 
        ref={containerRef}
        className="overflow-y-auto space-y-3 flex-grow pr-2 scrollbar-thin scrollbar-thumb-indigo-700 scrollbar-track-transparent"
      >
        {logs.map((log, i) => (
          <div 
            key={i} 
            className="text-indigo-200 text-sm py-2 border-b border-indigo-800 last:border-0 animate-fadeIn"
          >
            {log}
          </div>
        ))}
      </div>
    </div>
  );
};

export default GameLog;
