import { motion } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';
import { QUICK_CHAT_PHRASES } from '../utils/gameLogic';

interface QuickChatProps {
  onClose: () => void;
}

export function QuickChat({ onClose }: QuickChatProps) {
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
        className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-t-3xl sm:rounded-2xl w-full max-w-md border-t-4 border-purple-500 shadow-2xl"
      >
        <div className="p-6 border-b border-gray-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageCircle className="w-6 h-6 text-purple-400" />
              <h2 className="text-2xl font-bold text-white">Quick Chat</h2>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white p-2"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <p className="text-gray-400 text-sm mt-2">
            Use these phrases during discussion
          </p>
        </div>

        <div className="p-6 grid grid-cols-2 gap-3 max-h-96 overflow-y-auto">
          {QUICK_CHAT_PHRASES.map((phrase, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onClose}
              className="p-4 bg-gray-900/50 hover:bg-purple-900/30 border border-gray-700 hover:border-purple-500/50 rounded-xl text-white font-medium transition-all"
            >
              {phrase}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
