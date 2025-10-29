import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * View all stored game data in AsyncStorage
 * Useful for debugging and checking what's saved
 */
export const viewStoredGameData = async () => {
  try {
    const allKeys = await AsyncStorage.getAllKeys();
    const gameDataKey = allKeys.find(key => key.includes('GamingApp:gameData'));
    
    if (!gameDataKey) {
      console.log('No game data found in AsyncStorage');
      return null;
    }

    const data = await AsyncStorage.getItem(gameDataKey);
    
    if (data) {
      const parsedData = JSON.parse(data);
      console.log('=== Stored Game Data ===');
      console.log(JSON.stringify(parsedData, null, 2));
      return parsedData;
    }
    
    return null;
  } catch (error) {
    console.error('Error viewing stored data:', error);
    return null;
  }
};

/**
 * View specific game session data
 * @param gameType - The game type to view
 */
export const viewGameSession = async (gameType: string) => {
  try {
    const data = await AsyncStorage.getItem('@GamingApp:gameData');
    
    if (data) {
      const allSessions = JSON.parse(data);
      const session = allSessions[gameType];
      
      if (session) {
        console.log(`=== ${gameType} Game Session ===`);
        console.log(JSON.stringify(session, null, 2));
        return session;
      } else {
        console.log(`No session found for game type: ${gameType}`);
        return null;
      }
    }
    
    return null;
  } catch (error) {
    console.error('Error viewing game session:', error);
    return null;
  }
};

/**
 * List all game types that have data
 */
export const listGameTypes = async () => {
  try {
    const data = await AsyncStorage.getItem('@GamingApp:gameData');
    
    if (data) {
      const allSessions = JSON.parse(data);
      const gameTypes = Object.keys(allSessions);
      
      console.log('=== Available Game Types ===');
      gameTypes.forEach(gameType => {
        const session = allSessions[gameType];
        console.log(`${gameType}: ${session.players.length} players, ${session.matchData.length} matches`);
      });
      
      return gameTypes;
    }
    
    console.log('No game data stored');
    return [];
  } catch (error) {
    console.error('Error listing game types:', error);
    return [];
  }
};

