import { motion } from 'framer-motion';
import { TOPICS, Topic } from '../data/topics';
import { BookOpen } from 'lucide-react';

interface TopicSelectionProps {
    onSelectTopic: (topic: Topic) => void;
    onBack: () => void;
}

export function TopicSelection({ onSelectTopic, onBack }: TopicSelectionProps) {
    return (
        <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black flex flex-col p-4">
            <div className="flex-1 max-w-md mx-auto w-full">
                <h2 className="text-3xl font-bold text-white text-center mb-8 mt-8">
                    Elige un Tópico
                </h2>

                <div className="grid gap-4">
                    {TOPICS.map((topic) => (
                        <motion.button
                            key={topic.id}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => onSelectTopic(topic)}
                            className="bg-gray-800/80 backdrop-blur border border-cyan-500/30 p-6 rounded-xl flex items-center gap-4 hover:border-cyan-500 hover:bg-gray-800 transition-colors"
                        >
                            <div className="w-12 h-12 rounded-full bg-cyan-900/50 flex items-center justify-center">
                                <BookOpen className="w-6 h-6 text-cyan-400" />
                            </div>
                            <div className="text-left">
                                <h3 className="text-xl font-bold text-white">{topic.name}</h3>
                                <p className="text-sm text-gray-400">{topic.words.length} palabras posibles</p>
                            </div>
                        </motion.button>
                    ))}
                </div>

                <button
                    onClick={onBack}
                    className="w-full mt-8 py-3 rounded-xl font-bold bg-gray-700 text-gray-300 hover:bg-gray-600"
                >
                    Volver
                </button>
            </div>
        </div>
    );
}
