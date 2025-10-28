import { StyleSheet, View, Text } from 'react-native';

/**
 * SolitairePage component displays the Solitaire card game
 * Classic single-player card game interface
 */
function SolitairePage() {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>🃏 Solitaire</Text>
        <Text style={styles.subtitle}>Classic Klondike Solitaire</Text>
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>🎯 Goal: Move all cards to foundation piles</Text>
        <Text style={styles.infoText}>📊 Score: 0</Text>
        <Text style={styles.infoText}>⏱️ Time: 00:00</Text>
        <Text style={styles.gameArea}>Game Area (Coming Soon)</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f5132',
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
    color: '#d1ffeb',
    textAlign: 'center',
  },
  infoContainer: {
    backgroundColor: '#198754',
    padding: 24,
    borderRadius: 12,
    gap: 12,
  },
  infoText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '500',
  },
  gameArea: {
    marginTop: 20,
    padding: 40,
    backgroundColor: '#055f42',
    borderRadius: 8,
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    borderWidth: 2,
    borderColor: '#d1ffeb',
    borderStyle: 'dashed',
  }
});

export default SolitairePage;

