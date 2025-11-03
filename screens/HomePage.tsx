import { StyleSheet, View, Text, Button } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/types';

type HomePageProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};

/**
 * HomePage component displays the main landing page
 * Provides navigation to other sections of the app
 * 
 * @param navigation - React Navigation prop for navigation between screens
 */
function HomePage({ navigation }: HomePageProps) {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Welcome to The Explorer</Text>
        <Text style={styles.subtitle}>We help you in many ways</Text>
      </View>

      <View style={styles.buttonContainer}>
        {/* <View style={styles.button}>
          <Button
            title="Explore Planets"
            onPress={() => navigation.navigate('List')}
            color="#5e0acc"
          />
        </View>
        <View style={styles.button}>
          <Button
            title="Account Settings"
            onPress={() => navigation.navigate('Settings')}
            color="#1e085a"
          />
        </View> */}
        <View style={styles.button}>
          <Button
            title="Gaming"
            onPress={() => navigation.navigate('Gaming')}
            color="#1e085a"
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

export default HomePage;

