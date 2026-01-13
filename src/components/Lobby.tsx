import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Trash2, Play, UserPlus } from 'lucide-react';

interface LobbyProps {
  onStartGame: (playerNames: string[]) => void;
  onResetGame: () => void;
}

export function Lobby({ onStartGame, onResetGame }: LobbyProps) {
  const [playerNames, setPlayerNames] = useState<string[]>([]);
  const [inputName, setInputName] = useState('');

  const addPlayer = () => {
    if (inputName.trim() && playerNames.length < 12) {
      setPlayerNames([...playerNames, inputName.trim()]);
      setInputName('');
    }
  };

  const removePlayer = (index: number) => {
    setPlayerNames(playerNames.filter((_, i) => i !== index));
  };

  const canStart = playerNames.length >= 3;

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black flex flex-col p-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-1 flex flex-col max-w-md mx-auto w-full"
      >
        <div className="text-center mb-8 mt-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", bounce: 0.5 }}
            className="inline-block"
          >
            <div className="w-20 h-20 bg-gradient-to-br from-red-600 to-red-900 rounded-full flex items-center justify-center mb-4 mx-auto shadow-lg shadow-red-500/50">
              <Users className="w-10 h-10 text-white" />
            </div>
          </motion.div>
          <h1 className="text-4xl font-bold text-white mb-2">
            EL <span className="text-red-500">IMPOSTOR</span>
          </h1>
          <p className="text-cyan-400 text-sm">Edición Cyberpunk Espacial</p>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 mb-4 border border-cyan-500/20">
          <div className="flex items-center gap-2 mb-4">
            <UserPlus className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl font-bold text-white">Agregar Jugadores</h2>
          </div>

          <div className="flex gap-2 mb-4">
            <input
              type="text"
              value={inputName}
              onChange={(e) => setInputName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addPlayer()}
              placeholder="Nombre del jugador..."
              maxLength={20}
              className="flex-1 bg-gray-900 text-white px-4 py-3 rounded-lg border border-cyan-500/30 focus:border-cyan-500 focus:outline-none"
            />
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={addPlayer}
              disabled={!inputName.trim() || playerNames.length >= 12}
              className="bg-cyan-500 text-black px-6 py-3 rounded-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Agregar
            </motion.button>
          </div>

          <div className="text-xs text-gray-400 mb-2">
            {playerNames.length}/12 jugadores (min: 3)
          </div>
        </div>

        <div className="flex-1 bg-gray-800/50 backdrop-blur-sm rounded-2xl p-4 mb-4 border border-cyan-500/20 overflow-y-auto">
          {playerNames.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-500">
              <Users className="w-16 h-16 mb-2 opacity-30" />
              <p>Sin jugadores todavía</p>
            </div>
          ) : (
            <div className="space-y-2">
              {playerNames.map((name, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-gray-900/50 rounded-lg p-3 flex items-center justify-between border border-gray-700"
                >
                  <span className="text-white font-medium">{name}</span>
                  <button
                    onClick={() => removePlayer(index)}
                    className="text-red-500 hover:text-red-400 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-3">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => onStartGame(playerNames)}
            disabled={!canStart}
            className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 ${canStart
                ? 'bg-gradient-to-r from-red-600 to-red-800 text-white shadow-lg shadow-red-500/50'
                : 'bg-gray-700 text-gray-500 cursor-not-allowed'
              }`}
          >
            <Play className="w-6 h-6" />
            Comenzar Juego
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onResetGame}
            className="w-full py-3 rounded-xl font-bold bg-gray-700 text-gray-300 hover:bg-gray-600"
          >
            Reiniciar Todo
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
