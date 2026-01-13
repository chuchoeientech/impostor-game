import { Player, PlayerRole } from '../types/game';
import { Topic } from '../data/topics';

export const PLAYER_COLORS = [
  '#FF4757', '#00D2FF', '#00FF9F', '#FFD700', '#FF6348',
  '#9B59B6', '#1E90FF', '#FF1493', '#00CED1', '#FF8C00',
  '#32CD32', '#DA70D6'
];

export const PLAYER_EMOJIS = [
  '🚀', '⚡', '💎', '🌟', '🔥',
  '🌊', '🎯', '🎨', '🎭', '🎪',
  '🎸', '🎮'
];

export function assignRoles(playerNames: string[], topic: Topic): { players: Player[], secretWord: string } {
  const playerCount = playerNames.length;
  // Always 1 impostor for this game mode usually
  const impostorCount = 1;

  // Select a random secret word from the topic
  const secretWord = topic.words[Math.floor(Math.random() * topic.words.length)];

  const shuffledIndices = Array.from({ length: playerCount }, (_, i) => i)
    .sort(() => Math.random() - 0.5);

  const players: Player[] = playerNames.map((name, index) => {
    const isImpostor = shuffledIndices.indexOf(index) < impostorCount;
    const role: PlayerRole = isImpostor ? 'impostor' : 'civilian';

    return {
      id: `player-${index}`,
      name,
      role,
      status: 'active',
      color: PLAYER_COLORS[index % PLAYER_COLORS.length],
      emoji: PLAYER_EMOJIS[index % PLAYER_EMOJIS.length],
      word: isImpostor ? undefined : secretWord
    };
  });

  return { players, secretWord };
}

export function getMostVotedPlayer(votes: Record<string, string>): string | null {
  const voteCounts: Record<string, number> = {};

  Object.values(votes).forEach(votedId => {
    if (votedId === 'skip') return; // If we allow skip
    voteCounts[votedId] = (voteCounts[votedId] || 0) + 1;
  });

  let maxVotes = 0;
  let mostVoted: string | null = null;
  let isTie = false;

  Object.entries(voteCounts).forEach(([playerId, count]) => {
    if (count > maxVotes) {
      maxVotes = count;
      mostVoted = playerId;
      isTie = false;
    } else if (count === maxVotes) {
      isTie = true;
    }
  });

  return isTie ? null : mostVoted;
}
