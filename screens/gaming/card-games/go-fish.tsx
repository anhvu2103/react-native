import { StyleSheet, View, Text } from 'react-native';

/**
 * GoFishPage component displays the Go Fish card game
 * Classic matching card game interface
 */
function GoFishPage() {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>♥️ Go Fish</Text>
        <Text style={styles.subtitle}>Matching Fun</Text>
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>🎯 Pairs: 0</Text>
        <Text style={styles.infoText}>🎴 Cards in hand: 7</Text>
        <Text style={styles.infoText}>🏆 High Score: 12</Text>
        <Text style={styles.gameArea}>Game Area (Coming Soon)</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#d63384',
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
    color: '#ffe0f0',
    textAlign: 'center',
  },
  infoContainer: {
    backgroundColor: '#e685b1',
    padding: 24,
    borderRadius: 12,
    gap: 12,
    borderWidth: 2,
    borderColor: '#fff',
  },
  infoText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '500',
  },
  gameArea: {
    marginTop: 20,
    padding: 40,
    backgroundColor: '#c14a7d',
    borderRadius: 8,
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    borderWidth: 2,
    borderColor: '#fff',
    borderStyle: 'dashed',
  }
});

export default GoFishPage;

