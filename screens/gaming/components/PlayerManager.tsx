import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Modal } from 'react-native';

interface Player {
  name: string;
  id: number;
}

interface PlayerManagerProps {
  players: Player[];
  onPlayersChange: (players: Player[]) => void;
}

/**
 * PlayerManager component handles adding/removing players for team games
 * Provides interface for managing player list before team randomization
 */
const PlayerManager: React.FC<PlayerManagerProps> = ({ players, onPlayersChange }) => {
  const [playerName, setPlayerName] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);

  /**
   * Add a new player to the list
   */
  const addPlayer = () => {
    if (playerName.trim().length === 0) {
      alert('Please enter a player name');
      return;
    }

    if (players.some(player => player.name.toLowerCase() === playerName.trim().toLowerCase())) {
      alert('Player already exists');
      return;
    }

    const newPlayer: Player = {
      name: playerName.trim(),
      id: players.length + 1
    };

    onPlayersChange([...players, newPlayer]);
    setPlayerName('');
    setIsModalVisible(false);
  };

  /**
   * Remove a player from the list
   * @param playerId - ID of player to remove
   */
  const removePlayer = (playerId: number) => {
    onPlayersChange(players.filter(player => player.id !== playerId));
  };

  /**
   * Clear all players
   */
  const clearAllPlayers = () => {
    onPlayersChange([]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>👥 Players ({players.length})</Text>
      
      {/* Player List */}
      <ScrollView style={styles.playerList} showsVerticalScrollIndicator={false}>
        {players.map((player, index) => (
          <View key={player.id} style={styles.playerItem}>
            <Text style={styles.playerNumber}>{index + 1}.</Text>
            <Text style={styles.playerName}>{player.name}</Text>
            <TouchableOpacity
              style={styles.removeButton}
              onPress={() => removePlayer(player.id)}
            >
              <Text style={styles.removeButtonText}>✕</Text>
            </TouchableOpacity>
          </View>
        ))}
        
        {players.length === 0 && (
          <Text style={styles.emptyText}>No players added yet</Text>
        )}
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setIsModalVisible(true)}
        >
          <Text style={styles.buttonText}>+ Add Player</Text>
        </TouchableOpacity>
        
        {players.length > 0 && (
          <TouchableOpacity
            style={styles.clearButton}
            onPress={clearAllPlayers}
          >
            <Text style={styles.buttonText}>Clear All</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Add Player Modal */}
      <Modal
        visible={isModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setIsModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Add Player</Text>
            
            <TextInput
              style={styles.input}
              placeholder="Enter player name"
              value={playerName}
              onChangeText={setPlayerName}
              autoFocus={true}
            />
            
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => {
                  setPlayerName('');
                  setIsModalVisible(false);
                }}
              >
                <Text style={styles.modalButtonText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.modalButton, styles.addButton]}
                onPress={addPlayer}
              >
                <Text style={styles.modalButtonText}>Add</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default PlayerManager;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#001f2e',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#4cc9f0',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
    textAlign: 'center',
  },
  playerList: {
    maxHeight: 200,
    marginBottom: 15,
  },
  playerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#023047',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#4cc9f0',
  },
  playerNumber: {
    fontSize: 14,
    color: '#4cc9f0',
    fontWeight: 'bold',
    marginRight: 10,
    minWidth: 20,
  },
  playerName: {
    flex: 1,
    fontSize: 16,
    color: '#fff',
  },
  removeButton: {
    backgroundColor: '#f72585',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  emptyText: {
    fontSize: 14,
    color: '#ccc',
    textAlign: 'center',
    fontStyle: 'italic',
    padding: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  addButton: {
    flex: 1,
    backgroundColor: '#06d6a0',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  clearButton: {
    flex: 1,
    backgroundColor: '#f72585',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: '#001f2e',
    borderRadius: 20,
    padding: 20,
    minWidth: 300,
    maxWidth: '80%',
    borderWidth: 2,
    borderColor: '#4cc9f0',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#023047',
    borderWidth: 1,
    borderColor: '#4cc9f0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#fff',
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#666',
  },
  modalButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
