import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { GluestackUIProvider } from '@gluestack-ui/themed';
import { config } from '@gluestack-ui/config';
import HomePage from './screens/HomePage';
import ListPage from './screens/ListPage';
import AccountSettingsPage from './screens/AccountSettingsPage';
import GamingPage from './screens/gaming';
import PesEFootballPage from './screens/gaming/pes-efootball';
import CardPage from './screens/gaming/card';
import SolitairePage from './screens/gaming/card-games/solitaire';
import PokerPage from './screens/gaming/card-games/poker';
import BlackjackPage from './screens/gaming/card-games/blackjack';
import GoFishPage from './screens/gaming/card-games/go-fish';
import GinGummyPage from './screens/gaming/card-games/gingummy';
import BilliardPage from './screens/gaming/billiard';

/**
 * Root stack navigator that defines all screens in the app
 * Each screen is a separate page in the navigation hierarchy
 */
const Stack = createNativeStackNavigator();

/**
 * Main App component that sets up navigation
 * Uses React Navigation to manage screen transitions and navigation state
 */
export default function App() {
  return (
    <GluestackUIProvider config={config}>
      <NavigationContainer>
        <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#5e0acc',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomePage}
          options={{
            title: 'The Explorer',
            headerShown: true,
          }}
        />
        <Stack.Screen
          name="List"
          component={ListPage}
          options={{
            title: 'Planets List',
          }}
        />
        <Stack.Screen
          name="Gaming"
          component={GamingPage}
          options={{
            title: 'Gaming',
          }}
        />
        <Stack.Screen
          name="PesEFootball"
          component={PesEFootballPage}
          options={{
            title: 'PES/eFootball',
          }}
        />
        <Stack.Screen
          name="Card"
          component={CardPage}
          options={{
            title: 'Card Games',
          }}
        />
        <Stack.Screen
          name="Solitaire"
          component={SolitairePage}
          options={{
            title: 'Solitaire',
          }}
        />
        <Stack.Screen
          name="Poker"
          component={PokerPage}
          options={{
            title: 'Poker',
          }}
        />
        <Stack.Screen
          name="Blackjack"
          component={BlackjackPage}
          options={{
            title: 'Blackjack',
          }}
        />
        <Stack.Screen
          name="GoFish"
          component={GoFishPage}
          options={{
            title: 'Go Fish',
          }}
        />
        <Stack.Screen
          name="GinGummy"
          component={GinGummyPage}
          options={{
            title: 'Gin Gummy',
          }}
        />
        <Stack.Screen
          name="Billiard"
          component={BilliardPage}
          options={{
            title: 'Billiard',
          }}
        />
        <Stack.Screen
          name="Settings"
          component={AccountSettingsPage}
          options={{
            title: 'Account Settings',
          }}
        />
      </Stack.Navigator>
      </NavigationContainer>
    </GluestackUIProvider>
  );
}
