import { StyleSheet, View, Text } from 'react-native';

/**
 * PokerPage component displays the Poker card game
 * Texas Hold'em poker game interface
 */
function PokerPage() {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>♠️ Poker</Text>
        <Text style={styles.subtitle}>Texas Hold'em</Text>
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>🎰 Buy-in: $1000</Text>
        <Text style={styles.infoText}>💰 Pot: $0</Text>
        <Text style={styles.infoText}>👥 Players: 4</Text>
        <Text style={styles.gameArea}>Game Area (Coming Soon)</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#023047',
    padding: 20,
  },
  content: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#ade8f4',
    textAlign: 'center',
  },
  infoContainer: {
    backgroundColor: '#023047',
    padding: 24,
    borderRadius: 12,
    gap: 12,
    borderWidth: 2,
    borderColor: '#4cc9f0',
  },
  infoText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '500',
  },
  gameArea: {
    marginTop: 20,
    padding: 40,
    backgroundColor: '#001f2e',
    borderRadius: 8,
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    borderWidth: 2,
    borderColor: '#4cc9f0',
    borderStyle: 'dashed',
  }
});

export default PokerPage;

