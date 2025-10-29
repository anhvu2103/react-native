import { View, Text, StyleSheet, Modal, ScrollView } from 'react-native';
import { Player, MatchScore } from '../../../types/types';

interface DataViewerProps {
  visible: boolean;
  onClose: () => void;
  players: Player[];
  matchData: MatchScore[];
}

/**
 * DataViewer component displays all stored game data
 * Shows players and match history in a readable format
 */
const DataViewer = ({ visible, onClose, players, matchData }: DataViewerProps) => {
  const totalMatches = matchData.length;
  const totalPlayers = players.length;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          <Text style={styles.title}>📊 Stored Game Data</Text>
          
          <ScrollView style={styles.scrollView}>
            {/* Summary */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Summary</Text>
              <Text style={styles.text}>Players: {totalPlayers}</Text>
              <Text style={styles.text}>Matches: {totalMatches}</Text>
            </View>

            {/* Players */}
            {totalPlayers > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Players</Text>
                {players.map((player, index) => (
                  <View key={player.id} style={styles.item}>
                    <Text style={styles.text}>
                      {index + 1}. {player.name} (ID: {player.id})
                    </Text>
                  </View>
                ))}
              </View>
            )}

            {/* Matches */}
            {totalMatches > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Match History</Text>
                {matchData.map((match, index) => (
                  <View key={index} style={styles.matchItem}>
                    <Text style={styles.matchLabel}>{match[0]}</Text>
                    <Text style={styles.matchScores}>
                      Scores: {match.slice(1).join(', ')}
                    </Text>
                  </View>
                ))}
              </View>
            )}

            {totalPlayers === 0 && totalMatches === 0 && (
              <Text style={styles.emptyText}>No data stored yet</Text>
            )}
          </ScrollView>

          <View style={styles.closeButtonContainer}>
            <Text style={styles.closeButton} onPress={onClose}>
              Close
            </Text>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default DataViewer;

const styles = StyleSheet.create({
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
    maxWidth: '90%',
    maxHeight: '80%',
    borderWidth: 2,
    borderColor: '#4cc9f0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  scrollView: {
    maxHeight: 400,
  },
  section: {
    marginBottom: 20,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#4cc9f0',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4cc9f0',
    marginBottom: 10,
  },
  text: {
    fontSize: 14,
    color: '#fff',
    marginBottom: 5,
  },
  item: {
    marginBottom: 5,
    paddingLeft: 10,
  },
  matchItem: {
    marginBottom: 10,
    padding: 10,
    backgroundColor: '#023047',
    borderRadius: 8,
  },
  matchLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffc107',
    marginBottom: 5,
  },
  matchScores: {
    fontSize: 12,
    color: '#ade8f4',
  },
  emptyText: {
    fontSize: 14,
    color: '#ccc',
    textAlign: 'center',
    fontStyle: 'italic',
    padding: 20,
  },
  closeButtonContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  closeButton: {
    fontSize: 18,
    color: '#4cc9f0',
    fontWeight: 'bold',
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#023047',
    borderRadius: 8,
  },
});

