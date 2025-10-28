import { StyleSheet, View, Text } from 'react-native';

/**
 * BlackjackPage component displays the Blackjack card game
 * Classic blackjack game interface
 */
function BlackjackPage() {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>🂡 Blackjack</Text>
        <Text style={styles.subtitle}>21 or Bust</Text>
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>💵 Chips: $500</Text>
        <Text style={styles.infoText}>🃏 Dealer's Hand: ???</Text>
        <Text style={styles.infoText}>🃏 Your Hand: ??</Text>
        <Text style={styles.gameArea}>Game Area (Coming Soon)</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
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
    color: '#fec200',
    textAlign: 'center',
  },
  infoContainer: {
    backgroundColor: '#1a1a1a',
    padding: 24,
    borderRadius: 12,
    gap: 12,
    borderWidth: 2,
    borderColor: '#fec200',
  },
  infoText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '500',
  },
  gameArea: {
    marginTop: 20,
    padding: 40,
    backgroundColor: '#0a0a0a',
    borderRadius: 8,
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    borderWidth: 2,
    borderColor: '#fec200',
    borderStyle: 'dashed',
  }
});

export default BlackjackPage;

