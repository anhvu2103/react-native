import AsyncStorage from '@react-native-async-storage/async-storage';
import { Player, MatchScore } from '../types/types';

/**
 * Service for persisting game data using AsyncStorage
 * Provides methods to save and retrieve game sessions
 */

interface GameSession {
  gameType: string; // 'gingummy', 'poker', 'blackjack', etc.
  players: Player[];
  matchData: MatchScore[];
  createdAt: string;
  updatedAt: string;
}

const GAME_DATA_KEY = '@GamingApp:gameData';

/**
 * Save game session data to persistent storage
 * @param gameType - The type of game (e.g., 'gingummy', 'poker')
 * @param players - Array of players in the game
 * @param matchData - Array of match scores
 * @returns Promise that resolves when data is saved
 */
export const saveGameSession = async (
  gameType: string,
  players: Player[],
  matchData: MatchScore[]
): Promise<void> => {
  try {
    const existingData = await AsyncStorage.getItem(GAME_DATA_KEY);
    const allSessions = existingData ? JSON.parse(existingData) : {};
    
    const now = new Date().toISOString();
    
    // Preserve createdAt if it exists
    const existingSession = allSessions[gameType];
    
    const session: GameSession = {
      gameType,
      players,
      matchData,
      createdAt: existingSession?.createdAt || now,
      updatedAt: now
    };

    console.log(`💾 Saving ${gameType}: ${players.length} players, ${matchData.length} matches`);

    allSessions[gameType] = session;

    await AsyncStorage.setItem(GAME_DATA_KEY, JSON.stringify(allSessions));
    console.log(`✅ Successfully saved ${gameType} session`);
  } catch (error) {
    console.error('Error saving game session:', error);
    throw error;
  }
};

/**
 * Load game session data from persistent storage
 * @param gameType - The type of game to load
 * @returns Promise that resolves with game session data or null if not found
 */
export const loadGameSession = async (
  gameType: string
): Promise<GameSession | null> => {
  try {
    const data = await AsyncStorage.getItem(GAME_DATA_KEY);
    
    if (!data) {
      return null;
    }

    const allSessions = JSON.parse(data);
    return allSessions[gameType] || null;
  } catch (error) {
    console.error('Error loading game session:', error);
    return null;
  }
};

/**
 * Clear all game session data
 * @returns Promise that resolves when data is cleared
 */
export const clearAllGameSessions = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(GAME_DATA_KEY);
  } catch (error) {
    console.error('Error clearing game sessions:', error);
    throw error;
  }
};

/**
 * Clear specific game session
 * @param gameType - The type of game to clear
 * @returns Promise that resolves when data is cleared
 */
export const clearGameSession = async (gameType: string): Promise<void> => {
  try {
    const data = await AsyncStorage.getItem(GAME_DATA_KEY);
    
    if (data) {
      const allSessions = JSON.parse(data);
      delete allSessions[gameType];
      await AsyncStorage.setItem(GAME_DATA_KEY, JSON.stringify(allSessions));
    }
  } catch (error) {
    console.error('Error clearing game session:', error);
    throw error;
  }
};

/**
 * Get all saved game sessions
 * @returns Promise that resolves with all game sessions
 */
export const getAllGameSessions = async (): Promise<Record<string, GameSession>> => {
  try {
    const data = await AsyncStorage.getItem(GAME_DATA_KEY);
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.error('Error getting all game sessions:', error);
    return {};
  }
};

