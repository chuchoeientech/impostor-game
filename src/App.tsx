import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { GameState, Winner, Player } from './types/game';
import { Topic } from './data/topics';
import {
  assignRoles,
} from './utils/gameLogic';
import { Lobby } from './components/Lobby';
import { TopicSelection } from './components/TopicSelection'; // New component
import { RoleReveal } from './components/RoleReveal';
import { GameScreen } from './components/GameScreen';
import { EjectionScreen } from './components/EjectionScreen';
import { Trophy, Skull } from 'lucide-react';

function App() {
  const [gameState, setGameState] = useState<GameState>({
    phase: 'lobby',
    players: [],
    currentRevealIndex: 0,
    currentTopic: null,
    secretWord: null,
    activePlayerId: null,
    votes: {},
    gameLog: [],
    winner: null
  });

  const [ejectedPlayerId, setEjectedPlayerId] = useState<string | null>(null);

  const handleProceedToTopic = (playerNames: string[]) => {
    // Initial player objects (roles assigned later)
    // Actually we assign roles AFTER topic selection now
    const initialPlayers: Player[] = playerNames.map((name, i) => ({
      id: `player-${i}`,
      name,
      role: 'civilian', // Placeholder
      status: 'active',
      color: '#fff', // Placeholder
      emoji: '🙂'    // Placeholder
    }));

    setGameState(prev => ({
      ...prev,
      phase: 'topicSelection',
      players: initialPlayers // Just names basically
    }));
  };

  const handleSelectTopic = (topic: Topic) => {
    // Now we assign roles and words
    const playerNames = gameState.players.map(p => p.name);
    const { players, secretWord } = assignRoles(playerNames, topic);

    setGameState(prev => ({
      ...prev,
      phase: 'roleReveal',
      players,
      currentRevealIndex: 0,
      currentTopic: topic,
      secretWord
    }));
  };

  const handleNextReveal = () => {
    setGameState(prev => ({
      ...prev,
      currentRevealIndex: prev.currentRevealIndex + 1
    }));
  };

  const handleFinishReveal = () => {
    setGameState(prev => ({
      ...prev,
      phase: 'playing'
    }));
  };

  const handleVote = (targetId: string) => {
    // In this simplified version, clicking a player IS the vote result
    setEjectedPlayerId(targetId);
    setGameState(prev => ({
      ...prev,
      phase: 'ejection'
    }));
  };

  const handleContinueAfterEjection = () => {
    if (!ejectedPlayerId) return;

    const ejectedPlayer = gameState.players.find(p => p.id === ejectedPlayerId);
    if (!ejectedPlayer) return;

    if (ejectedPlayer.role === 'impostor') {
      // Impostor Caught! Civilians Win
      setGameState(prev => ({
        ...prev,
        winner: 'civilians',
        phase: 'gameOver'
      }));
    } else {
      // Mistake! Game Continues
      const updatedPlayers = gameState.players.map(p =>
        p.id === ejectedPlayerId ? { ...p, status: 'eliminated' as const } : p
      );

      setGameState(prev => ({
        ...prev,
        phase: 'playing',
        players: updatedPlayers
      }));
      setEjectedPlayerId(null);
    }
  };

  const handleImpostorWin = () => {
    setGameState(prev => ({
      ...prev,
      winner: 'impostor',
      phase: 'gameOver'
    }));
  };

  const handleResetGame = () => {
    setGameState({
      phase: 'lobby',
      players: [],
      currentRevealIndex: 0,
      currentTopic: null,
      secretWord: null,
      activePlayerId: null,
      votes: {},
      gameLog: [],
      winner: null
    });
    setEjectedPlayerId(null);
  };

  return (
    <div className="min-h-screen font-sans">
      <AnimatePresence mode="wait">
        {gameState.phase === 'lobby' && (
          <Lobby
            onStartGame={handleProceedToTopic}
            onResetGame={handleResetGame}
          />
        )}

        {gameState.phase === 'topicSelection' && (
          <TopicSelection
            onSelectTopic={handleSelectTopic}
            onBack={handleResetGame}
          />
        )}

        {gameState.phase === 'roleReveal' && gameState.currentTopic && (
          <RoleReveal
            players={gameState.players}
            currentIndex={gameState.currentRevealIndex}
            topicName={gameState.currentTopic.name}
            onNext={handleNextReveal}
            onFinish={handleFinishReveal}
          />
        )}

        {gameState.phase === 'playing' && (
          <GameScreen
            players={gameState.players}
            topicName={gameState.currentTopic?.name}
            onVote={handleVote}
            onImpostorWin={handleImpostorWin}
          />
        )}

        {gameState.phase === 'ejection' && ejectedPlayerId && (
          <EjectionScreen
            player={gameState.players.find(p => p.id === ejectedPlayerId) || null}
            wasImpostor={gameState.players.find(p => p.id === ejectedPlayerId)?.role === 'impostor'}
            onContinue={handleContinueAfterEjection}
          />
        )}

        {gameState.phase === 'gameOver' && (
          <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-md w-full text-center"
            >
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", bounce: 0.6 }}
                className="mb-8"
              >
                {gameState.winner === 'impostor' ? (
                  <div className="w-32 h-32 bg-gradient-to-br from-red-600 to-red-900 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-red-500/50">
                    <Skull className="w-16 h-16 text-white" />
                  </div>
                ) : (
                  <div className="w-32 h-32 bg-gradient-to-br from-cyan-600 to-blue-900 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-cyan-500/50">
                    <Trophy className="w-16 h-16 text-white" />
                  </div>
                )}
              </motion.div>

              <h1 className={`text-5xl font-bold mb-4 ${gameState.winner === 'impostor' ? 'text-red-500' : 'text-cyan-400'
                }`}>
                {gameState.winner === 'impostor' ? '¡IMPOSTOR GANA!' : '¡CIVILES GANAN!'}
              </h1>

              <p className="text-gray-400 mb-8 text-xl">
                {gameState.winner === 'impostor'
                  ? 'Nadie pudo descubrir quién era...'
                  : 'Descubrieron al impostor correctamente'}
              </p>

              {gameState.secretWord && (
                <div className="mb-8 p-4 bg-gray-800 rounded-xl border border-gray-700">
                  <p className="text-sm text-gray-500 uppercase tracking-widest mb-1">Palabra Secreta</p>
                  <p className="text-2xl font-bold text-white">{gameState.secretWord}</p>
                </div>
              )}

              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleResetGame}
                className="w-full bg-gradient-to-r from-gray-700 to-gray-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:from-gray-600 hover:to-gray-500"
              >
                Jugar de Nuevo
              </motion.button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
