import { motion } from 'framer-motion';
import { Skull, Users, BookOpen, AlertCircle } from 'lucide-react';
import { Player } from '../types/game';

interface GameScreenProps {
  players: Player[];
  topicName: string | undefined;
  onVote: (playerId: string) => void;
  onImpostorWin: () => void;
}

export function GameScreen({
  players,
  topicName,
  onVote,
  onImpostorWin
}: GameScreenProps) {
  const activePlayers = players.filter(p => p.status === 'active');
  const eliminatedPlayers = players.filter(p => p.status === 'eliminated');

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black flex flex-col items-center p-4">
      {/* Topic Header */}
      <div className="w-full max-w-md bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-cyan-500/30 mb-6 text-center shadow-lg shadow-cyan-900/20">
        <div className="flex items-center justify-center gap-2 text-cyan-400 mb-2">
          <BookOpen className="w-5 h-5" />
          <span className="text-sm font-bold uppercase tracking-wider">Tópico Actual</span>
        </div>
        <h2 className="text-3xl font-bold text-white mb-1">{topicName}</h2>
      </div>

      {/* Players Grid */}
      <div className="w-full max-w-md flex-1 mb-20">
        <div className="grid grid-cols-2 gap-3">
          {activePlayers.map(player => (
            <motion.button
              key={player.id}
              onClick={() => onVote(player.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-gray-800/40 p-3 rounded-xl border border-gray-700 flex flex-col items-center gap-2 hover:bg-gray-800 hover:border-cyan-500/50 transition-all"
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
                style={{ backgroundColor: player.color }}
              >
                {player.emoji}
              </div>
              <span className="text-white font-medium text-sm truncate w-full text-center">
                {player.name}
              </span>
            </motion.button>
          ))}
        </div>

        {eliminatedPlayers.length > 0 && (
          <div className="mt-8 border-t border-gray-800 pt-4">
            <h3 className="text-gray-500 text-sm mb-3">Eliminados</h3>
            <div className="flex flex-wrap gap-2">
              {eliminatedPlayers.map(p => (
                <div key={p.id} className="opacity-50 grayscale flex items-center gap-1 bg-gray-900 px-2 py-1 rounded text-xs text-gray-400">
                  <span>{p.emoji}</span>
                  <span>{p.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-black/80 backdrop-blur-md border-t border-white/10">
        <div className="max-w-md mx-auto flex flex-col gap-3">
          <p className="text-xs text-gray-400 text-center mb-1">
            Toque un jugador arriba para votar/acusar
          </p>

          <button
            onClick={onImpostorWin}
            className="w-full py-3 rounded-lg font-bold border border-red-900/50 text-red-500 hover:bg-red-900/20 transition-colors flex items-center justify-center gap-2 text-sm"
          >
            <Skull className="w-4 h-4" />
            Impostor adivinó la palabra (Impostor Gana)
          </button>
        </div>
      </div>
    </div>
  );
}
