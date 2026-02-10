
import React, { useState, useEffect, useCallback } from 'react';
import { Player, GameState } from './types';
import { TOTAL_SQUARES, PORTALS, PLAYER_COLORS } from './constants';
import Board from './components/Board';
import Controls from './components/Controls';
import GameLog from './components/GameLog';
import WinnerOverlay from './components/WinnerOverlay';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    players: [
      { id: 1, name: 'Player 1', position: 1, color: PLAYER_COLORS[0], isAI: false },
      { id: 2, name: 'Computer', position: 1, color: PLAYER_COLORS[1], isAI: true },
    ],
    currentPlayerIndex: 0,
    isGameOver: false,
    winner: null,
    lastRoll: null,
    gameLog: ['Welcome to Chutes & Ladders! Choose a mode and roll!'],
    isRolling: false,
    isMoving: false,
    vsAI: true,
  });

  const checkPortals = (position: number): number => {
    const portal = PORTALS.find(p => p.from === position);
    return portal ? portal.to : position;
  };

  const handleRoll = useCallback(async () => {
    if (gameState.isGameOver || gameState.isRolling || gameState.isMoving) return;

    // 1. Roll the Dice
    setGameState(prev => ({ ...prev, isRolling: true }));
    await new Promise(resolve => setTimeout(resolve, 800));
    const roll = Math.floor(Math.random() * 6) + 1;
    
    setGameState(prev => ({ 
      ...prev, 
      isRolling: false, 
      isMoving: true, 
      lastRoll: roll,
      gameLog: [...prev.gameLog.slice(-19), `${prev.players[prev.currentPlayerIndex].name} rolled a ${roll}!`]
    }));

    // 2. Incremental Movement
    let currentPos = gameState.players[gameState.currentPlayerIndex].position;
    const targetWalkingPos = Math.min(currentPos + roll, TOTAL_SQUARES);

    for (let step = currentPos + 1; step <= targetWalkingPos; step++) {
      await new Promise(resolve => setTimeout(resolve, 500)); // 0.5s delay between squares
      setGameState(prev => ({
        ...prev,
        players: prev.players.map((p, idx) => 
          idx === prev.currentPlayerIndex ? { ...p, position: step } : p
        )
      }));
    }

    // 3. Handle Portals (Chutes/Ladders)
    const finalPosition = checkPortals(targetWalkingPos);
    
    if (finalPosition !== targetWalkingPos) {
      await new Promise(resolve => setTimeout(resolve, 600)); // Pause before jumping portal
      const portal = PORTALS.find(p => p.from === targetWalkingPos);
      const msg = portal?.type === 'ladder' 
        ? `Up the ladder to ${finalPosition}!` 
        : `Down the chute to ${finalPosition}!`;
      
      setGameState(prev => ({
        ...prev,
        gameLog: [...prev.gameLog.slice(-19), msg],
        players: prev.players.map((p, idx) => 
          idx === prev.currentPlayerIndex ? { ...p, position: finalPosition } : p
        )
      }));
      await new Promise(resolve => setTimeout(resolve, 500));
    }

    // 4. Check Win Condition and End Turn
    setGameState(prev => {
      const isWinner = finalPosition === TOTAL_SQUARES;
      if (isWinner) {
        return {
          ...prev,
          isGameOver: true,
          winner: prev.players[prev.currentPlayerIndex],
          isMoving: false,
          gameLog: [...prev.gameLog, `${prev.players[prev.currentPlayerIndex].name} wins!`]
        };
      }

      return {
        ...prev,
        isMoving: false,
        currentPlayerIndex: (prev.currentPlayerIndex + 1) % prev.players.length
      };
    });
  }, [gameState.isGameOver, gameState.isRolling, gameState.isMoving, gameState.players, gameState.currentPlayerIndex]);

  // AI Turn Handling
  useEffect(() => {
    const currentPlayer = gameState.players[gameState.currentPlayerIndex];
    if (currentPlayer.isAI && !gameState.isGameOver && !gameState.isRolling && !gameState.isMoving) {
      const timer = setTimeout(() => {
        handleRoll();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [gameState.currentPlayerIndex, gameState.isGameOver, gameState.isRolling, gameState.isMoving, handleRoll, gameState.players]);

  const toggleMode = (vsAI: boolean) => {
    setGameState(prev => ({
      ...prev,
      vsAI,
      players: [
        { id: 1, name: prev.players[0].name || 'Player 1', position: 1, color: PLAYER_COLORS[0], isAI: false },
        { id: 2, name: vsAI ? (prev.vsAI ? prev.players[1].name : 'Computer') : (prev.vsAI ? 'Player 2' : prev.players[1].name), position: 1, color: PLAYER_COLORS[1], isAI: vsAI },
      ],
      currentPlayerIndex: 0,
      isGameOver: false,
      winner: null,
      lastRoll: null,
      gameLog: [`Mode changed to ${vsAI ? 'Vs Computer' : 'Vs Player'}. Good luck!`],
      isRolling: false,
      isMoving: false,
    }));
  };

  const handleNameChange = (id: number, newName: string) => {
    setGameState(prev => ({
      ...prev,
      players: prev.players.map(p => p.id === id ? { ...p, name: newName } : p)
    }));
  };

  const resetGame = () => {
    setGameState(prev => ({
      ...prev,
      players: prev.players.map(p => ({ ...p, position: 1 })),
      currentPlayerIndex: 0,
      isGameOver: false,
      winner: null,
      lastRoll: null,
      gameLog: ['Game reset! Let\'s go again!'],
      isRolling: false,
      isMoving: false,
    }));
  };

  return (
    <div className="min-h-screen bg-sky-100 flex flex-col items-center justify-center p-4 md:p-8">
      <header className="mb-6 text-center">
        <h1 className="text-5xl md:text-7xl title-font text-indigo-600 drop-shadow-lg mb-2">
          Chutes & Ladders
        </h1>
        <p className="text-indigo-800 font-semibold italic">A Classic Race to Square 100!</p>
      </header>

      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 bg-white p-4 rounded-3xl shadow-2xl border-4 border-white overflow-hidden">
          <Board players={gameState.players} />
        </div>

        <div className="lg:col-span-4 flex flex-col gap-6 h-full">
          <Controls 
            gameState={gameState} 
            onRoll={handleRoll} 
            onReset={resetGame}
            onToggleMode={toggleMode}
            onNameChange={handleNameChange}
          />
          <GameLog logs={gameState.gameLog} />
        </div>
      </div>

      {gameState.isGameOver && gameState.winner && (
        <WinnerOverlay winner={gameState.winner} onReset={resetGame} />
      )}
    </div>
  );
};

export default App;
