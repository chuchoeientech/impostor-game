import { Topic } from '../data/topics';

export type PlayerRole = 'civilian' | 'impostor';
export type GamePhase = 'lobby' | 'topicSelection' | 'roleReveal' | 'playing' | 'voting' | 'ejection' | 'gameOver';
export type PlayerStatus = 'active' | 'eliminated';
export type Winner = 'civilians' | 'impostor';

export interface Player {
  id: string;
  name: string;
  role: PlayerRole;
  status: PlayerStatus;
  color: string;
  emoji: string;
  word?: string; // The word assigned to the player (null for impostor)
}

export interface GameLog {
  timestamp: number;
  message: string;
  type: 'info' | 'vote' | 'result';
}

export interface GameState {
  phase: GamePhase;
  players: Player[];
  currentRevealIndex: number;
  currentTopic: Topic | null;
  secretWord: string | null;
  activePlayerId: string | null; // Whose turn it is to speak? Or just generally active?
  votes: Record<string, string>; // voterId -> targetPlayerId
  gameLog: GameLog[];
  winner: Winner | null;
}
