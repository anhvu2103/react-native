import { useState, useEffect, useCallback } from 'react';
import { Player, MatchScore } from '../types/types';
import { saveGameSession, loadGameSession } from '../services/gameStorage';

interface UseGameWithPersistenceOptions {
  gameType: string;
}

interface UseGameWithPersistenceReturn {
  players: Player[];
  matchData: MatchScore[];
  isLoading: boolean;
  setPlayers: (players: Player[]) => void;
  setMatchData: (matchData: MatchScore[]) => void;
  resetGame: () => void;
}

/**
 * Custom hook for managing game state with persistence
 * Automatically loads saved game data on mount and saves on changes
 * @param gameType - The type of game (e.g., 'gingummy', 'poker')
 * @returns Game state and controls with automatic persistence
 */
export const useGameWithPersistence = (
  gameType: string
): UseGameWithPersistenceReturn => {
  const [players, setPlayers] = useState<Player[]>([]);
  const [matchData, setMatchData] = useState<MatchScore[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  /**
   * Load saved game data on component mount
   */
  useEffect(() => {
    const loadSavedGame = async () => {
      try {
        const savedSession = await loadGameSession(gameType);
        
        if (savedSession) {
          setPlayers(savedSession.players);
          setMatchData(savedSession.matchData);
        }
      } catch (error) {
        console.error('Error loading saved game:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadSavedGame();
  }, [gameType]);

  /**
   * Save game data whenever players or match data changes
   */
  useEffect(() => {
    if (isLoading) {
      console.log('🔄 Skipping save - still loading');
      return; // Don't save during initial load
    }

    console.log(`📊 Hook detected change for ${gameType}: ${players.length} players, ${matchData.length} matches`);

    const saveData = async () => {
      try {
        await saveGameSession(gameType, players, matchData);
      } catch (error) {
        console.error('Error saving game data:', error);
      }
    };

    // Use a small debounce to avoid saving on every render
    const timeoutId = setTimeout(saveData, 500);
    return () => clearTimeout(timeoutId);
  }, [players, matchData, gameType, isLoading]);

  /**
   * Reset game state and clear saved data
   */
  const resetGame = useCallback(() => {
    setPlayers([]);
    setMatchData([]);
  }, []);

  return {
    players,
    matchData,
    isLoading,
    setPlayers,
    setMatchData,
    resetGame
  };
};

