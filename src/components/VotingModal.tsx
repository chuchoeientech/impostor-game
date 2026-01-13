import { motion } from 'framer-motion';
import { Vote, UserX, X } from 'lucide-react';
import { Player } from '../types/game';

interface VotingModalProps {
  players: Player[];
  currentPlayerId: string;
  votes: Record<string, string>;
  onVote: (targetId: string | null) => void;
  onConfirmVote: () => void;
  onClose: () => void;
}

export function VotingModal({
  players,
  currentPlayerId,
  votes,
  onVote,
  onConfirmVote,
  onClose
}: VotingModalProps) {
  const alivePlayers = players.filter(p => p.status === 'alive');
  const currentVote = votes[currentPlayerId];
  const hasVoted = currentVote !== undefined;

  const getVoteCount = (playerId: string) => {
    return Object.values(votes).filter(v => v === playerId).length;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 100, opacity: 0, scale: 0.9 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 100, opacity: 0, scale: 0.9 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-gradient-to-b from-gray-800 to-black rounded-t-3xl sm:rounded-2xl w-full max-w-md border-t-4 border-orange-500 shadow-2xl max-h-[85vh] flex flex-col"
      >
        <div className="p-6 border-b border-gray-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Vote className="w-6 h-6 text-orange-400" />
              <h2 className="text-2xl font-bold text-white">Vote to Eject</h2>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white p-2"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <p className="text-gray-400 text-sm mt-2">
            {hasVoted ? 'You voted. Waiting for others...' : 'Select a player to vote out'}
          </p>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-2">
          {alivePlayers.map(player => {
            const voteCount = getVoteCount(player.id);
            const isSelected = currentVote === player.id;

            return (
              <motion.button
                key={player.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => !hasVoted && onVote(player.id)}
                disabled={hasVoted}
                className={`w-full p-4 rounded-xl flex items-center gap-3 transition-all ${
                  isSelected
                    ? 'bg-orange-900/50 border-2 border-orange-500'
                    : 'bg-gray-900/50 border border-gray-700 hover:border-orange-500/50'
                } ${hasVoted && !isSelected ? 'opacity-60' : ''}`}
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-xl"
                  style={{ backgroundColor: player.color }}
                >
                  {player.emoji}
                </div>
                <div className="flex-1 text-left">
                  <div className="text-white font-medium">{player.name}</div>
                  {voteCount > 0 && (
                    <div className="text-orange-400 text-xs mt-1">
                      {voteCount} {voteCount === 1 ? 'vote' : 'votes'}
                    </div>
                  )}
                </div>
                {isSelected && (
                  <div className="text-orange-400">
                    <Vote className="w-5 h-5" />
                  </div>
                )}
              </motion.button>
            );
          })}

          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => !hasVoted && onVote(null)}
            disabled={hasVoted}
            className={`w-full p-4 rounded-xl flex items-center gap-3 transition-all ${
              currentVote === null
                ? 'bg-blue-900/50 border-2 border-blue-500'
                : 'bg-gray-900/30 border border-gray-700 hover:border-blue-500/50'
            } ${hasVoted && currentVote !== null ? 'opacity-60' : ''}`}
          >
            <div className="w-12 h-12 rounded-full bg-gray-700 flex items-center justify-center">
              <UserX className="w-6 h-6 text-gray-400" />
            </div>
            <div className="flex-1 text-left">
              <div className="text-white font-medium">Skip Vote</div>
              <div className="text-gray-400 text-xs">Don't eject anyone</div>
            </div>
            {currentVote === null && (
              <div className="text-blue-400">
                <Vote className="w-5 h-5" />
              </div>
            )}
          </motion.button>
        </div>

        <div className="p-6 border-t border-gray-700">
          <motion.button
            whileTap={{ scale: hasVoted ? 0.95 : 1 }}
            onClick={onConfirmVote}
            disabled={!hasVoted}
            className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
              hasVoted
                ? 'bg-gradient-to-r from-orange-600 to-red-700 text-white shadow-lg'
                : 'bg-gray-700 text-gray-500 cursor-not-allowed'
            }`}
          >
            {hasVoted ? 'Confirm Vote' : 'Make Your Vote'}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
