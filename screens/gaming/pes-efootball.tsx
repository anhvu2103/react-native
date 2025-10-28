import { StyleSheet, View, Text } from 'react-native';

/**
 * PesEFootballPage component displays PES/eFootball related content
 * Shows information about the game and available options
 */
function PesEFootballPage() {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>PES/eFootball</Text>
        <Text style={styles.subtitle}>FIFA World Cup Edition</Text>
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>⚽ Select your team</Text>
        <Text style={styles.infoText}>🎮 Choose game mode</Text>
        <Text style={styles.infoText}>🏆 Compete in tournaments</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    padding: 20,
    justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
    marginBottom: 60,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1e085a',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
    textAlign: 'center',
  },
  infoContainer: {
    backgroundColor: 'white',
    padding: 24,
    borderRadius: 12,
    gap: 16,
  },
  infoText: {
    fontSize: 18,
    color: '#333',
  }
});

export default PesEFootballPage;

