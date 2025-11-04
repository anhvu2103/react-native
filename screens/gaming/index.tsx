import { StyleSheet, View, Text, Button } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types/types';

type GamingPageProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Gaming'>;
};

/**
 * GamingPage component displays the gaming landing page
 * Provides navigation to different gaming sections
 * 
 * @param navigation - React Navigation prop for navigation between screens
 */
function GamingPage({ navigation }: GamingPageProps) {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Welcome to the Game Explorer</Text>
        <Text style={styles.subtitle}>You can choose the game you want to play</Text>
      </View>

      <View style={styles.buttonContainer}>
        <View style={styles.button}>
          <Button
            title="PES/eFootball"
            onPress={() => navigation.navigate('PesEFootball')}
            color="#5e0acc"
          />
        </View>
        <View style={styles.button}>
          <Button
            title="Card Games"
            onPress={() => navigation.navigate('Card')}
            color="#1e085a"
          />
        </View>
        <View style={styles.button}>
          <Button
            title="Billiard"
            onPress={() => navigation.navigate('Billiard')}
            color="#2d5016"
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
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  content: {
    alignItems: 'center',
    marginBottom: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1e085a',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    gap: 20,
  },
  button: {
    width: '100%',
    borderRadius: 8,
    overflow: 'hidden',
  }
});

export default GamingPage;

