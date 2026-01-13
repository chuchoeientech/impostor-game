import { motion } from 'framer-motion';
import { Skull, Users } from 'lucide-react';
import { Player } from '../types/game';

interface EjectionScreenProps {
  player: Player | null; // The voted player
  wasImpostor: boolean;
  onContinue: () => void;
}

export function EjectionScreen({ player, wasImpostor, onContinue }: EjectionScreenProps) {
  if (!player) {
    return null;
  }

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 ${wasImpostor
        ? 'bg-gradient-to-b from-blue-900 via-black to-black' // Civilians win (Good thing)
        : 'bg-gradient-to-b from-gray-900 via-black to-black' // Mistake
      }`}>
      <div className="max-w-md w-full text-center">
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, type: "spring" }}
          className="mb-8"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.2, 1] }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mb-6"
          >
            <div
              className="w-32 h-32 mx-auto rounded-full flex items-center justify-center text-5xl border-4 border-white/20"
              style={{ backgroundColor: player.color }}
            >
              {player.emoji}
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-4xl font-bold text-white mb-4"
          >
            {player.name}
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2, type: "spring", bounce: 0.5 }}
            className="text-2xl font-bold mb-8 uppercase tracking-widest text-gray-300"
          >
            fue votado
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.8, duration: 0.5 }}
          className={`p-8 rounded-2xl mb-8 ${wasImpostor
              ? 'bg-gradient-to-br from-green-500/20 to-blue-600/20 border-2 border-green-500'
              : 'bg-red-900/50 border-2 border-red-500'
            }`}
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 2, type: "spring" }}
            className="mb-4"
          >
            {wasImpostor ? (
              <Skull className="w-16 h-16 mx-auto text-green-400" />
            ) : (
              <Users className="w-16 h-16 mx-auto text-red-400" />
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.2 }}
            className={`text-3xl font-bold ${wasImpostor ? 'text-green-400' : 'text-red-400'
              }`}
          >
            {wasImpostor ? (
              <>
                <span className="text-white block mb-2">¡ERA EL IMPOSTOR!</span>
                <span className="text-sm text-gray-300 font-normal">Los Civiles Ganan</span>
              </>
            ) : (
              <>
                <span className="text-white block mb-2">NO ERA EL IMPOSTOR</span>
                <span className="text-sm text-gray-300 font-normal">El juego continúa...</span>
              </>
            )}
          </motion.div>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5 }}
          whileTap={{ scale: 0.95 }}
          onClick={onContinue}
          className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg ${wasImpostor
              ? 'bg-gradient-to-r from-green-600 to-blue-800 text-white shadow-green-500/50'
              : 'bg-gradient-to-r from-red-600 to-orange-800 text-white shadow-red-500/50'
            }`}
        >
          {wasImpostor ? 'Ver Resultados' : 'Continuar Jugando'}
        </motion.button>
      </div>
    </div>
  );
}
