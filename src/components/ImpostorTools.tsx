import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Skull, Zap, Clock, X } from 'lucide-react';
import { Player } from '../types/game';
import { KILL_COOLDOWN_MS } from '../utils/gameLogic';

interface ImpostorToolsProps {
  players: Player[];
  currentPlayerId: string;
  killCooldown: number;
  lastKillTime: number;
  onKill: (targetId: string) => void;
  onSabotage: () => void;
  onClose: () => void;
}

export function ImpostorTools({
  players,
  currentPlayerId,
  killCooldown,
  lastKillTime,
  onKill,
  onSabotage,
  onClose
}: ImpostorToolsProps) {
  const [showKillMenu, setShowKillMenu] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);

  const alivePlayers = players.filter(
    p => p.status === 'alive' && p.id !== currentPlayerId
  );

  const canKill = Date.now() - lastKillTime >= killCooldown;

  useEffect(() => {
    if (!canKill) {
      const interval = setInterval(() => {
        const remaining = Math.max(0, killCooldown - (Date.now() - lastKillTime));
        setTimeLeft(Math.ceil(remaining / 1000));
        if (remaining <= 0) {
          clearInterval(interval);
        }
      }, 100);
      return () => clearInterval(interval);
    }
  }, [canKill, killCooldown, lastKillTime]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-gradient-to-b from-red-900 to-black rounded-t-3xl sm:rounded-2xl w-full max-w-md border-t-4 border-red-500 shadow-2xl"
      >
        <div className="p-6 border-b border-red-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Skull className="w-6 h-6 text-red-400" />
              <h2 className="text-2xl font-bold text-white">Impostor Tools</h2>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white p-2"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <AnimatePresence mode="wait">
            {!showKillMenu ? (
              <motion.div
                key="tools"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-3"
              >
                <motion.button
                  whileTap={{ scale: canKill ? 0.98 : 1 }}
                  onClick={() => canKill && setShowKillMenu(true)}
                  disabled={!canKill}
                  className={`w-full p-6 rounded-xl font-bold text-xl flex items-center justify-center gap-3 transition-all ${
                    canKill
                      ? 'bg-gradient-to-r from-red-600 to-red-800 text-white shadow-lg shadow-red-500/50'
                      : 'bg-gray-800 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {canKill ? (
                    <>
                      <motion.div
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [1, 0.8, 1]
                        }}
                        transition={{ duration: 1, repeat: Infinity }}
                      >
                        <Skull className="w-7 h-7" />
                      </motion.div>
                      KILL
                    </>
                  ) : (
                    <>
                      <Clock className="w-6 h-6" />
                      Cooldown: {timeLeft}s
                    </>
                  )}
                </motion.button>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    onSabotage();
                    onClose();
                  }}
                  className="w-full p-6 rounded-xl font-bold text-xl flex items-center justify-center gap-3 bg-gradient-to-r from-orange-600 to-red-700 text-white shadow-lg shadow-orange-500/50"
                >
                  <Zap className="w-7 h-7" />
                  SABOTAGE
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                key="killmenu"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="space-y-3"
              >
                <div className="text-center mb-4">
                  <h3 className="text-white font-bold text-lg mb-2">Select Target</h3>
                  <p className="text-red-400 text-sm">Choose a player to eliminate</p>
                </div>

                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {alivePlayers.map(player => (
                    <motion.button
                      key={player.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        onKill(player.id);
                        setShowKillMenu(false);
                        onClose();
                      }}
                      className="w-full bg-gray-900/50 rounded-lg p-4 flex items-center gap-3 border border-red-800 hover:border-red-500 transition-colors"
                    >
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
                        style={{ backgroundColor: player.color }}
                      >
                        {player.emoji}
                      </div>
                      <div className="flex-1 text-left">
                        <div className="text-white font-medium">{player.name}</div>
                      </div>
                      <Skull className="w-5 h-5 text-red-500" />
                    </motion.button>
                  ))}
                </div>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowKillMenu(false)}
                  className="w-full p-3 rounded-xl font-bold bg-gray-700 text-white"
                >
                  Cancel
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}
