import React, { useState } from 'react';
import { View, Text, StyleSheet, Modal, TextInput, ScrollView, TouchableOpacity } from 'react-native';

interface Player {
  id: number;
  name: string;
  scores: number[];
}

interface TournamentRecord {
  playerName: string;
  scores: number[];
  total: number;
}

/**
 * TournamentComponent manages a billiard tournament with score tracking
 * Allows players to input scores across multiple rounds and calculates totals
 */
const TournamentComponent: React.FC = () => {
  const [players, setPlayers] = useState<Player[]>([]);
  const [playerName, setPlayerName] = useState('');
  const [currentRound, setCurrentRound] = useState(1);
  const [showResultsModal, setShowResultsModal] = useState(false);
  const [tournamentRecords, setTournamentRecords] = useState<TournamentRecord[]>([]);

  /**
   * Adds a new player to the tournament
   */
  const addPlayer = () => {
    if (playerName.trim()) {
      const newPlayer: Player = {
        id: Date.now(),
        name: playerName.trim(),
        scores: [],
      };
      setPlayers([...players, newPlayer]);
      setPlayerName('');
    }
  };

  /**
   * Removes a player from the tournament
   */
  const removePlayer = (playerId: number) => {
    setPlayers(players.filter((p) => p.id !== playerId));
  };

  /**
   * Updates the score for a specific player in the current round
   */
  const updateScore = (playerId: number, roundIndex: number, score: string) => {
    const numScore = score === '' ? 0 : parseInt(score, 10) || 0;
    setPlayers(
      players.map((player) => {
        if (player.id === playerId) {
          const newScores = [...player.scores];
          newScores[roundIndex] = numScore;
          return { ...player, scores: newScores };
        }
        return player;
      })
    );
  };

  /**
   * Adds a new round to the tournament
   */
  const addRound = () => {
    setPlayers(
      players.map((player) => ({
        ...player,
        scores: [...player.scores, 0],
      }))
    );
    setCurrentRound(currentRound + 1);
  };

  /**
   * Removes the last round from the tournament
   */
  const removeRound = () => {
    if (currentRound > 1) {
      setPlayers(
        players.map((player) => ({
          ...player,
          scores: player.scores.slice(0, -1),
        }))
      );
      setCurrentRound(currentRound - 1);
    }
  };

  /**
   * Calculates totals and shows results in a modal
   */
  const calculateResults = () => {
    const records: TournamentRecord[] = players.map((player) => {
      const total = player.scores.reduce((sum, score) => sum + score, 0);
      return {
        playerName: player.name,
        scores: [...player.scores],
        total,
      };
    });

    // Sort by total score (descending)
    records.sort((a, b) => b.total - a.total);
    setTournamentRecords(records);
    setShowResultsModal(true);
  };

  /**
   * Resets the tournament
   */
  const resetTournament = () => {
    setPlayers([]);
    setCurrentRound(1);
    setTournamentRecords([]);
  };

  const getTotalScore = (player: Player): number => {
    return player.scores.reduce((sum, score) => sum + score, 0);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎱 Tournament Score Tracker</Text>

      {/* Add Player Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Players</Text>
        <View style={styles.addPlayerContainer}>
          <TextInput
            style={styles.input}
            placeholder="Enter player name"
            value={playerName}
            onChangeText={setPlayerName}
            onSubmitEditing={addPlayer}
          />
          <View style={styles.buttonWrapper}>
            <TouchableOpacity onPress={addPlayer} style={styles.addButton}>
              <Text style={styles.addButtonText}>Add Player</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Player List */}
        <ScrollView style={styles.playerList}>
          {players.map((player) => (
            <View key={player.id} style={styles.playerRow}>
              <Text style={styles.playerName}>{player.name}</Text>
              <TouchableOpacity
                onPress={() => removePlayer(player.id)}
                style={styles.removeButton}
              >
                <Text style={styles.removeButtonText}>Remove</Text>
              </TouchableOpacity>
            </View>
          ))}
          {players.length === 0 && (
            <Text style={styles.emptyText}>No players added yet</Text>
          )}
        </ScrollView>
      </View>

      {/* Score Input Section */}
      {players.length > 0 && (
        <View style={styles.section}>
          <View style={styles.roundHeader}>
            <Text style={styles.sectionTitle}>Round {currentRound}</Text>
            <View style={styles.roundButtons}>
              <TouchableOpacity onPress={addRound} style={styles.roundButton}>
                <Text style={styles.roundButtonText}>Add Round</Text>
              </TouchableOpacity>
              {currentRound > 1 && (
                <TouchableOpacity onPress={removeRound} style={styles.roundButton}>
                  <Text style={styles.roundButtonText}>Remove Round</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>

          <ScrollView style={styles.scoreTable}>
            {players.map((player) => (
              <View key={player.id} style={styles.scoreRow}>
                <Text style={styles.scorePlayerName}>{player.name}</Text>
                <View style={styles.scoreInputs}>
                  {Array.from({ length: currentRound }).map((_, roundIndex) => (
                    <TextInput
                      key={roundIndex}
                      style={styles.scoreInput}
                      placeholder="0"
                      keyboardType="numeric"
                      value={
                        player.scores[roundIndex] !== undefined
                          ? player.scores[roundIndex].toString()
                          : ''
                      }
                      onChangeText={(text) => updateScore(player.id, roundIndex, text)}
                    />
                  ))}
                </View>
                <Text style={styles.totalScore}>Total: {getTotalScore(player)}</Text>
              </View>
            ))}
          </ScrollView>
        </View>
      )}

      {/* Action Buttons */}
      {players.length > 0 && (
        <View style={styles.actionButtons}>
          <TouchableOpacity onPress={calculateResults} style={styles.calculateButton}>
            <Text style={styles.actionButtonText}>Calculate Results</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={resetTournament} style={styles.resetButton}>
            <Text style={styles.actionButtonText}>Reset Tournament</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Results Modal */}
      <Modal
        visible={showResultsModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowResultsModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>🏆 Tournament Results</Text>
            
            <ScrollView style={styles.modalContent}>
              {tournamentRecords.map((record, index) => (
                <View key={index} style={styles.resultRow}>
                  <View style={styles.resultHeader}>
                    <Text style={styles.rankText}>#{index + 1}</Text>
                    <Text style={styles.resultPlayerName}>{record.playerName}</Text>
                    <Text style={styles.resultTotal}>Total: {record.total}</Text>
                  </View>
                  <View style={styles.resultScores}>
                    {record.scores.map((score, scoreIndex) => (
                      <Text key={scoreIndex} style={styles.resultScore}>
                        Round {scoreIndex + 1}: {score}
                      </Text>
                    ))}
                  </View>
                </View>
              ))}
            </ScrollView>

            <TouchableOpacity
              onPress={() => setShowResultsModal(false)}
              style={styles.closeButton}
            >
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2d5016',
    textAlign: 'center',
    marginBottom: 20,
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2d5016',
    marginBottom: 12,
  },
  addPlayerContainer: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
    marginRight: 10,
  },
  buttonWrapper: {
    marginLeft: 10,
  },
  addButton: {
    backgroundColor: '#2d5016',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  playerList: {
    maxHeight: 150,
  },
  playerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    marginBottom: 8,
  },
  playerName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  removeButton: {
    backgroundColor: '#dc3545',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  removeButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    fontStyle: 'italic',
    padding: 20,
  },
  roundHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  roundButtons: {
    flexDirection: 'row',
  },
  roundButton: {
    backgroundColor: '#2d5016',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    marginLeft: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  roundButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  scoreTable: {
    maxHeight: 400,
  },
  scoreRow: {
    padding: 12,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    marginBottom: 12,
  },
  scorePlayerName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2d5016',
    marginBottom: 8,
  },
  scoreInputs: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  scoreInput: {
    width: 80,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    padding: 8,
    fontSize: 14,
    textAlign: 'center',
    backgroundColor: '#fff',
    marginRight: 8,
    marginBottom: 8,
  },
  totalScore: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2d5016',
    marginTop: 8,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  calculateButton: {
    backgroundColor: '#2d5016',
    paddingHorizontal: 24,
    paddingVertical: 12,
    marginRight: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetButton: {
    backgroundColor: '#dc3545',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    width: '90%',
    maxHeight: '80%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2d5016',
    textAlign: 'center',
    marginBottom: 20,
  },
  modalContent: {
    maxHeight: 400,
  },
  resultRow: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#2d5016',
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  rankText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2d5016',
    marginRight: 12,
    width: 40,
  },
  resultPlayerName: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  resultTotal: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2d5016',
  },
  resultScores: {
    marginTop: 8,
    paddingLeft: 52,
  },
  resultScore: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  closeButton: {
    backgroundColor: '#2d5016',
    marginTop: 20,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default TournamentComponent;

