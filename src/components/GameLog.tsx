import { motion } from 'framer-motion';
import { History, X } from 'lucide-react';
import { GameLog as GameLogType } from '../types/game';

interface GameLogProps {
  logs: GameLogType[];
  onClose: () => void;
}

export function GameLog({ logs, onClose }: GameLogProps) {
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
        className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-t-3xl sm:rounded-2xl w-full max-w-md border-t-4 border-cyan-500 shadow-2xl max-h-[70vh] flex flex-col"
      >
        <div className="p-6 border-b border-gray-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <History className="w-6 h-6 text-cyan-400" />
              <h2 className="text-2xl font-bold text-white">Game Log</h2>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white p-2"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {logs.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <History className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>No events yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {logs.map((log, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`p-3 rounded-lg border ${
                    log.type === 'ejection'
                      ? 'bg-red-900/20 border-red-800'
                      : log.type === 'kill'
                      ? 'bg-orange-900/20 border-orange-800'
                      : log.type === 'sabotage'
                      ? 'bg-yellow-900/20 border-yellow-800'
                      : 'bg-cyan-900/20 border-cyan-800'
                  }`}
                >
                  <div className="text-sm text-white">{log.message}</div>
                  <div className="text-xs text-gray-500 mt-1">
                    {new Date(log.timestamp).toLocaleTimeString()}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        <div className="p-6 border-t border-gray-700">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onClose}
            className="w-full bg-cyan-600 hover:bg-cyan-700 text-white py-3 rounded-xl font-bold transition-colors"
          >
            Close
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
