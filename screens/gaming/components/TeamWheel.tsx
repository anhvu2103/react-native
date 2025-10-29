import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Dimensions } from 'react-native';

interface Player {
  name: string;
  id: number;
}

interface TeamWheelProps {
  players: Player[];
  onTeamsGenerated: (teamA: Player[], teamB: Player[]) => void;
}

/**
 * TeamWheel component creates a spinning wheel to randomly assign players to Team A and Team B
 * Features a visual spinning animation and fair randomization
 */
const TeamWheel: React.FC<TeamWheelProps> = ({ players, onTeamsGenerated }) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [lastResult, setLastResult] = useState<{ teamA: Player[]; teamB: Player[] } | null>(null);
  const spinValue = useRef(new Animated.Value(0)).current;
  const { width } = Dimensions.get('window');

  /**
   * Randomly shuffle an array using Fisher-Yates algorithm
   * @param array - Array to shuffle
   * @returns Shuffled array
   */
  const shuffleArray = (array: Player[]): Player[] => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  /**
   * Generate random teams by shuffling players and splitting in half
   * @returns Object with teamA and teamB arrays
   */
  const generateRandomTeams = (): { teamA: Player[]; teamB: Player[] } => {
    const shuffledPlayers = shuffleArray(players);
    const midPoint = Math.ceil(shuffledPlayers.length / 2);
    
    return {
      teamA: shuffledPlayers.slice(0, midPoint),
      teamB: shuffledPlayers.slice(midPoint)
    };
  };

  /**
   * Handle wheel spin animation and team generation
   */
  const spinWheel = () => {
    if (isSpinning || players.length < 2) return;

    setIsSpinning(true);

    // Generate random number of spins (5-10 full rotations)
    const spins = 5 + Math.random() * 5;
    const randomTeams = generateRandomTeams();

    // Animate the spin
    Animated.timing(spinValue, {
      toValue: spins,
      duration: 2000,
      useNativeDriver: true,
    }).start(() => {
      setIsSpinning(false);
      setLastResult(randomTeams);
      onTeamsGenerated(randomTeams.teamA, randomTeams.teamB);
    });
  };

  /**
   * Get rotation transform for the wheel
   */
  const getRotationTransform = () => {
    return {
      transform: [{
        rotate: spinValue.interpolate({
          inputRange: [0, 1],
          outputRange: ['0deg', '360deg'],
        })
      }]
    };
  };

  if (players.length < 2) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>
          Need at least 2 players to create teams
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎯 Team Randomizer</Text>
      
      {/* Spinning Wheel */}
      <View style={styles.wheelContainer}>
        <Animated.View style={[styles.wheel, getRotationTransform()]}>
          <View style={styles.wheelInner}>
            <Text style={styles.wheelText}>SPIN!</Text>
          </View>
        </Animated.View>
        
        {/* Pointer */}
        <View style={styles.pointer} />
      </View>

      {/* Spin Button */}
      <TouchableOpacity
        style={[styles.spinButton, isSpinning && styles.spinButtonDisabled]}
        onPress={spinWheel}
        disabled={isSpinning}
      >
        <Text style={styles.spinButtonText}>
          {isSpinning ? 'Spinning...' : '🎲 Spin for Teams'}
        </Text>
      </TouchableOpacity>

      {/* Last Result Display */}
      {lastResult && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultTitle}>Last Result:</Text>
          
          <View style={styles.teamContainer}>
            <View style={[styles.teamBox, styles.teamA]}>
              <Text style={styles.teamTitle}>Team A</Text>
              {lastResult.teamA.map((player, index) => (
                <Text key={player.id} style={styles.playerName}>
                  {index + 1}. {player.name}
                </Text>
              ))}
            </View>
            
            <View style={[styles.teamBox, styles.teamB]}>
              <Text style={styles.teamTitle}>Team B</Text>
              {lastResult.teamB.map((player, index) => (
                <Text key={player.id} style={styles.playerName}>
                  {index + 1}. {player.name}
                </Text>
              ))}
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

export default TeamWheel;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  errorText: {
    fontSize: 16,
    color: '#f72585',
    textAlign: 'center',
    padding: 20,
  },
  wheelContainer: {
    position: 'relative',
    alignItems: 'center',
    marginBottom: 30,
  },
  wheel: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#4cc9f0',
    borderWidth: 8,
    borderColor: '#ffc107',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  wheelInner: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#023047',
    justifyContent: 'center',
    alignItems: 'center',
  },
  wheelText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffc107',
  },
  pointer: {
    position: 'absolute',
    top: -10,
    width: 0,
    height: 0,
    borderLeftWidth: 15,
    borderRightWidth: 15,
    borderBottomWidth: 30,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#f72585',
  },
  spinButton: {
    backgroundColor: '#06d6a0',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    marginBottom: 20,
  },
  spinButtonDisabled: {
    backgroundColor: '#666',
  },
  spinButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resultContainer: {
    width: '100%',
    marginTop: 20,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 15,
  },
  teamContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  teamBox: {
    flex: 1,
    padding: 15,
    borderRadius: 12,
    borderWidth: 2,
  },
  teamA: {
    backgroundColor: 'rgba(6, 214, 160, 0.2)',
    borderColor: '#06d6a0',
  },
  teamB: {
    backgroundColor: 'rgba(247, 37, 133, 0.2)',
    borderColor: '#f72585',
  },
  teamTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10,
  },
  playerName: {
    fontSize: 14,
    color: '#ade8f4',
    marginBottom: 5,
  },
});
