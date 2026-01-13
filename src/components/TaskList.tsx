import { motion } from 'framer-motion';
import { CheckCircle2, Circle, X, Clipboard } from 'lucide-react';
import { Player, Task } from '../types/game';

interface TaskListProps {
  player: Player;
  onToggleTask: (taskId: string) => void;
  onClose: () => void;
}

export function TaskList({ player, onToggleTask, onClose }: TaskListProps) {
  const completedCount = player.tasks.filter(t => t.completed).length;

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
        className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-t-3xl sm:rounded-2xl w-full max-w-md border-t-4 border-cyan-500 shadow-2xl max-h-[80vh] flex flex-col"
      >
        <div className="p-6 border-b border-gray-700">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Clipboard className="w-6 h-6 text-cyan-400" />
              <h2 className="text-2xl font-bold text-white">Your Tasks</h2>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white p-2"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="text-cyan-400 text-sm">
            {completedCount}/{player.tasks.length} completed
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-3">
          {player.tasks.map((task, index) => (
            <motion.button
              key={task.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => onToggleTask(task.id)}
              whileTap={{ scale: 0.98 }}
              className={`w-full p-4 rounded-xl flex items-center gap-4 transition-all ${
                task.completed
                  ? 'bg-cyan-900/30 border border-cyan-500/50'
                  : 'bg-gray-800/50 border border-gray-700 hover:border-cyan-500/30'
              }`}
            >
              {task.completed ? (
                <CheckCircle2 className="w-6 h-6 text-cyan-400 flex-shrink-0" />
              ) : (
                <Circle className="w-6 h-6 text-gray-500 flex-shrink-0" />
              )}
              <div className="flex-1 text-left">
                <div className={`font-medium ${
                  task.completed ? 'text-cyan-400 line-through' : 'text-white'
                }`}>
                  {task.name}
                </div>
              </div>
            </motion.button>
          ))}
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
