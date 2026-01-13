import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, Users, Skull, BookOpen } from 'lucide-react';
import { Player } from '../types/game';

interface RoleRevealProps {
  players: Player[];
  currentIndex: number;
  topicName: string | undefined;
  onNext: () => void;
  onFinish: () => void;
}

export function RoleReveal({ players, currentIndex, topicName, onNext, onFinish }: RoleRevealProps) {
  const [isRevealed, setIsRevealed] = useState(false);
  const currentPlayer = players[currentIndex];
  const isLastPlayer = currentIndex === players.length - 1;

  const handleReveal = () => {
    setIsRevealed(true);
  };

  const handleContinue = () => {
    setIsRevealed(false);
    if (isLastPlayer) {
      onFinish();
    } else {
      onNext();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black flex flex-col items-center justify-center p-4">
      <AnimatePresence mode="wait">
        {!isRevealed ? (
          <motion.div
            key="hidden"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="w-full max-w-md"
          >
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-cyan-500/30 text-center">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mb-6"
              >
                <EyeOff className="w-20 h-20 mx-auto text-cyan-400" />
              </motion.div>

              <h2 className="text-3xl font-bold text-white mb-4">
                Turno de {currentPlayer.name}
              </h2>

              <p className="text-gray-400 mb-8">
                Pasa el dispositivo a <span className="text-cyan-400 font-bold">{currentPlayer.name}</span>
              </p>

              <div className="text-sm text-gray-500 mb-6">
                Jugador {currentIndex + 1} de {players.length}
              </div>

              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleReveal}
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-cyan-500/50 flex items-center justify-center gap-2"
              >
                <Eye className="w-6 h-6" />
                Tocar para Revelar
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="revealed"
            initial={{ opacity: 0, scale: 0.5, rotateY: 180 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ type: "spring", duration: 0.8 }}
            className="w-full max-w-md"
          >
            <motion.div
              initial={{ boxShadow: '0 0 0px rgba(0,0,0,0)' }}
              animate={{
                boxShadow: currentPlayer.role === 'impostor'
                  ? ['0 0 20px rgba(255,0,0,0.5)', '0 0 60px rgba(255,0,0,0.8)', '0 0 20px rgba(255,0,0,0.5)']
                  : ['0 0 20px rgba(0,210,255,0.5)', '0 0 60px rgba(0,210,255,0.8)', '0 0 20px rgba(0,210,255,0.5)']
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className={`rounded-2xl p-8 text-center ${currentPlayer.role === 'impostor'
                  ? 'bg-gradient-to-b from-red-900/50 to-black border-2 border-red-500'
                  : 'bg-gradient-to-b from-cyan-900/50 to-black border-2 border-cyan-500'
                }`}
            >
              <div className="mb-4 text-gray-400 flex flex-col items-center">
                <span className="text-sm uppercase tracking-widest mb-1">Tópico</span>
                <div className="flex items-center gap-2 text-xl font-bold text-white">
                  <BookOpen className="w-5 h-5" />
                  {topicName}
                </div>
              </div>

              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.3, type: "spring", bounce: 0.6 }}
                className="mb-6"
              >
                <div
                  className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center ${currentPlayer.role === 'impostor'
                      ? 'bg-gradient-to-br from-red-600 to-red-900'
                      : 'bg-gradient-to-br from-cyan-600 to-blue-900'
                    }`}
                  style={{ fontSize: '3rem' }}
                >
                  {currentPlayer.role === 'impostor' ? (
                    <Skull className="w-12 h-12 text-white" />
                  ) : (
                    <Users className="w-12 h-12 text-white" />
                  )}
                </div>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-3xl font-bold mb-4"
              >
                {currentPlayer.role === 'impostor' ? (
                  <span className="text-red-500">ERES EL IMPOSTOR</span>
                ) : (
                  <span className="text-cyan-400">PALABRA SECRETA</span>
                )}
              </motion.h2>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="mb-8"
              >
                {currentPlayer.role === 'impostor' ? (
                  <div className="space-y-2 text-red-300">
                    <p className="text-lg">¡Intenta adivinar la palabra!</p>
                    <p className="text-sm text-gray-400">Escucha a los demás y disimula.</p>
                  </div>
                ) : (
                  <div className="space-y-2 text-cyan-300">
                    <p className="text-4xl font-extrabold text-white tracking-widest uppercase my-4">
                      {currentPlayer.word}
                    </p>
                    <p className="text-sm text-gray-400">Describe la palabra sin decirla.</p>
                  </div>
                )}
              </motion.div>

              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleContinue}
                className={`w-full py-4 rounded-xl font-bold text-lg ${currentPlayer.role === 'impostor'
                    ? 'bg-gradient-to-r from-red-600 to-red-800 text-white shadow-lg shadow-red-500/50'
                    : 'bg-gradient-to-r from-cyan-600 to-blue-800 text-white shadow-lg shadow-cyan-500/50'
                  }`}
              >
                {isLastPlayer ? 'Comenzar Juego' : 'Siguiente Jugador'}
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
