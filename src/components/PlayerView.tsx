import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clipboard, Skull, MessageCircle, History, LogOut } from 'lucide-react';
import { Player, GameLog as GameLogType } from '../types/game';
import { TaskList } from './TaskList';
import { ImpostorTools } from './ImpostorTools';
import { QuickChat } from './QuickChat';
import { GameLog } from './GameLog';

interface PlayerViewProps {
  currentPlayer: Player;
  allPlayers: Player[];
  gameLog: GameLogType[];
  killCooldown: number;
  lastKillTime: number;
  onToggleTask: (taskId: string) => void;
  onKill: (targetId: string) => void;
  onSabotage: () => void;
  onSwitchPlayer: () => void;
}

export function PlayerView({
  currentPlayer,
  allPlayers,
  gameLog,
  killCooldown,
  lastKillTime,
  onToggleTask,
  onKill,
  onSabotage,
  onSwitchPlayer
}: PlayerViewProps) {
  const [showTasks, setShowTasks] = useState(false);
  const [showImpostorTools, setShowImpostorTools] = useState(false);
  const [showQuickChat, setShowQuickChat] = useState(false);
  const [showGameLog, setShowGameLog] = useState(false);

  const isImpostor = currentPlayer.role === 'impostor';
  const isAlive = currentPlayer.status === 'alive';

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-900/95 backdrop-blur-sm border-t border-cyan-500/30 p-4 z-40">
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center text-xl"
              style={{ backgroundColor: currentPlayer.color }}
            >
              {currentPlayer.emoji}
            </div>
            <div>
              <div className="text-white font-bold">{currentPlayer.name}</div>
              <div className={`text-xs ${isImpostor ? 'text-red-400' : 'text-cyan-400'}`}>
                {isImpostor ? 'Impostor' : 'Crewmate'}
                {!isAlive && ' (Dead)'}
              </div>
            </div>
          </div>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onSwitchPlayer}
            className="text-gray-400 hover:text-white p-2"
          >
            <LogOut className="w-5 h-5" />
          </motion.button>
        </div>

        {isAlive && (
          <div className="grid grid-cols-4 gap-2">
            {!isImpostor && (
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowTasks(true)}
                className="bg-cyan-600 hover:bg-cyan-700 text-white p-3 rounded-lg flex flex-col items-center gap-1 transition-colors"
              >
                <Clipboard className="w-5 h-5" />
                <span className="text-xs">Tasks</span>
              </motion.button>
            )}

            {isImpostor && (
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowImpostorTools(true)}
                className="bg-red-600 hover:bg-red-700 text-white p-3 rounded-lg flex flex-col items-center gap-1 transition-colors col-span-2"
              >
                <Skull className="w-5 h-5" />
                <span className="text-xs">Impostor Tools</span>
              </motion.button>
            )}

            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowQuickChat(true)}
              className="bg-purple-600 hover:bg-purple-700 text-white p-3 rounded-lg flex flex-col items-center gap-1 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span className="text-xs">Chat</span>
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowGameLog(true)}
              className="bg-gray-700 hover:bg-gray-600 text-white p-3 rounded-lg flex flex-col items-center gap-1 transition-colors"
            >
              <History className="w-5 h-5" />
              <span className="text-xs">Log</span>
            </motion.button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {showTasks && (
          <TaskList
            player={currentPlayer}
            onToggleTask={onToggleTask}
            onClose={() => setShowTasks(false)}
          />
        )}

        {showImpostorTools && (
          <ImpostorTools
            players={allPlayers}
            currentPlayerId={currentPlayer.id}
            killCooldown={killCooldown}
            lastKillTime={lastKillTime}
            onKill={onKill}
            onSabotage={onSabotage}
            onClose={() => setShowImpostorTools(false)}
          />
        )}

        {showQuickChat && (
          <QuickChat onClose={() => setShowQuickChat(false)} />
        )}

        {showGameLog && (
          <GameLog logs={gameLog} onClose={() => setShowGameLog(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
