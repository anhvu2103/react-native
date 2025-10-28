import { StyleSheet, View, Text, Button } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types/types';

type CardPageProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Card'>;
};

/**
 * CardPage component displays card game selection menu
 * Provides navigation to different card game types
 * 
 * @param navigation - React Navigation prop for screen transitions
 */
function CardPage({ navigation }: CardPageProps) {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Card Games</Text>
        <Text style={styles.subtitle}>Choose your favorite card game</Text>
      </View>

      <View style={styles.buttonContainer}>
        <View style={styles.button}>
          <Button
            title="🃏 Solitaire"
            onPress={() => navigation.navigate('Solitaire')}
            color="#0f5132"
          />
        </View>
        <View style={styles.button}>
          <Button
            title="♠️ Poker"
            onPress={() => navigation.navigate('Poker')}
            color="#023047"
          />
        </View>
        <View style={styles.button}>
          <Button
            title="🂡 Blackjack"
            onPress={() => navigation.navigate('Blackjack')}
            color="#000000"
          />
        </View>
        <View style={styles.button}>
          <Button
            title="♥️ Go Fish"
            onPress={() => navigation.navigate('GoFish')}
            color="#d63384"
          />
        </View>
        <View style={styles.button}>
          <Button
            title="Gin Gummy"
            onPress={() => navigation.navigate('GinGummy')}
            color="#d63384"
          />
        </View>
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
  buttonContainer: {
    width: '100%',
    gap: 16,
  },
  button: {
    width: '100%',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 8,
  }
});

export default CardPage;
