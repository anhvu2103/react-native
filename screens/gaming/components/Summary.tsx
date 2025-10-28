import { View, Text, StyleSheet } from 'react-native';
import { Player, MatchScore } from '../../../types/types';
import { useMemo } from 'react';

/**
 * Summary component calculates and displays players' earnings
 * Based on score-based rules:
 * - Winner (lowest score, typically score 0) gets all money from other players as positive
 * - Each player's loss is based on their score: loss = score × -5
 *   - Score 2 -> -10, Score 7 -> -35, etc.
 * - Sum of all players should equal 0
 */
interface SummaryProps {
  players: Player[];
  matchData: MatchScore[];
}

interface PlayerEarning {
  playerId: number;
  playerName: string;
  totalEarning: number;
  matchEarnings: number[];
}

const Summary = ({ players, matchData }: SummaryProps) => {
  /**
   * Calculate earnings for each player based on their placements across all matches
   * @returns Array of player earnings with detailed breakdown
   */
  const calculateEarnings = (): PlayerEarning[] => {
    if (matchData.length === 0 || players.length === 0) {
      return [];
    }

    // Initialize earnings for each player
    const earnings: PlayerEarning[] = players.map(player => ({
      playerId: player.id,
      playerName: player.name,
      totalEarning: 0,
      matchEarnings: []
    }));

    // Process each match
    matchData.forEach(match => {
      const scores = match.slice(1) as number[];

      // Normalize scores to current players length to prevent out-of-range indexing
      const normalizedScores = Array.from({ length: players.length }, (_, i) => scores[i] ?? 0);
      
      // Winner is score 0 per current rule
      const winnerScore = 0;

      // Calculate earnings for this match based on actual scores
      const matchEarnings = new Array(players.length).fill(0);
      let totalLossAmount = 0;
      
      // Calculate earnings for each player based on their score
      normalizedScores.forEach((score, playerIndex) => {
        if (score === winnerScore) {
          // Winner will get the sum of all losses (calculated below)
          matchEarnings[playerIndex] = 0;
        } else {
          // Loss amount based on score: score * -5
          const lossAmount = score * -5;
          matchEarnings[playerIndex] = lossAmount;
          totalLossAmount += lossAmount; // Accumulate for winner (lossAmount is already negative)
          
          // Add to total earnings
          earnings[playerIndex].totalEarning += lossAmount;
          earnings[playerIndex].matchEarnings.push(lossAmount);
        }
      });

      // Winner gets the absolute sum of all losses as positive
      const winnerEarning = Math.abs(totalLossAmount);
      
      // Find all winners (in case of ties)
      normalizedScores.forEach((score, playerIndex) => {
        if (score === winnerScore) {
          matchEarnings[playerIndex] = winnerEarning;
          earnings[playerIndex].totalEarning += winnerEarning;
          earnings[playerIndex].matchEarnings.push(winnerEarning);
        }
      });
    });

    // Sort by total earning (descending)
    return earnings.sort((a, b) => b.totalEarning - a.totalEarning);
  };

  const playerEarnings = useMemo(() => calculateEarnings(), [players, matchData]);

  if (matchData.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.emptyText}>No matches recorded yet</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💰 Earnings Summary</Text>
      
      <View style={styles.table}>
        {/* Header */}
        <View style={styles.headerRow}>
          <View style={styles.rankColumn}>
            <Text style={styles.headerText}>Rank</Text>
          </View>
          <View style={styles.nameColumn}>
            <Text style={styles.headerText}>Player</Text>
          </View>
          <View style={styles.earningColumn}>
            <Text style={styles.headerText}>Total</Text>
          </View>
        </View>

        {/* Player Rows */}
        {playerEarnings.map((earning, index) => (
          <View 
            key={earning.playerId} 
            style={[
              styles.row,
              index === 0 && styles.winnerRow
            ]}
          >
            <View style={styles.rankColumn}>
              <Text style={[styles.rankText, index === 0 && styles.winnerText]}>
                {index + 1}
              </Text>
            </View>
            <View style={styles.nameColumn}>
              <Text style={[styles.playerText, index === 0 && styles.winnerText]}>
                {earning.playerName}
              </Text>
            </View>
            <View style={styles.earningColumn}>
              <Text 
                style={[
                  styles.earningText,
                  earning.totalEarning > 0 && styles.positiveEarning,
                  earning.totalEarning < 0 && styles.negativeEarning,
                  index === 0 && styles.winnerText,
                  earning.totalEarning === 0 && styles.zeroEarning
                ]}
              >
                {earning.totalEarning > 0 ? '+' : ''}{earning.totalEarning}
              </Text>
            </View>
          </View>
        ))}
      </View>

      {/* Breakdown by match */}
      {matchData.length > 0 && (
        <View style={styles.matchBreakdown}>
          <Text style={styles.breakdownTitle}>📊 Match Breakdown</Text>
          {playerEarnings.map((earning, index) => (
            <View key={earning.playerId} style={styles.playerBreakdown}>
              <Text style={styles.playerBreakdownName}>
                {index + 1}. {earning.playerName}: 
                <Text style={styles.matchDetails}>
                  {' '}{earning.matchEarnings.map((e, i) => `M${i + 1}: ${e > 0 ? '+' : ''}${e}`).join(', ')}
                </Text>
              </Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
};

export default Summary;

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    padding: 16,
    backgroundColor: '#001f2e',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#4cc9f0',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: '#ccc',
    textAlign: 'center',
    padding: 20,
  },
  table: {
    borderWidth: 1,
    borderColor: '#4cc9f0',
    borderRadius: 8,
    overflow: 'hidden',
  },
  headerRow: {
    flexDirection: 'row',
    backgroundColor: '#023047',
    borderBottomWidth: 2,
    borderBottomColor: '#4cc9f0',
    paddingVertical: 12,
  },
  row: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#4cc9f0',
    paddingVertical: 10,
  },
  winnerRow: {
    backgroundColor: 'rgba(255, 193, 7, 0.1)',
    borderLeftWidth: 3,
    borderLeftColor: '#ffc107',
  },
  rankColumn: {
    flex: 0.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameColumn: {
    flex: 2,
    paddingLeft: 8,
  },
  earningColumn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
  },
  rankText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ade8f4',
  },
  playerText: {
    fontSize: 14,
    color: '#fff',
  },
  earningText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  positiveEarning: {
    color: '#06d6a0',
  },
  negativeEarning: {
    color: '#f72585',
  },
  zeroEarning: {
    color: '#fff',
  },
  winnerText: {
    color: '#ffc107',
    fontWeight: 'bold',
  },
  matchBreakdown: {
    marginTop: 16,
    padding: 12,
    backgroundColor: '#023047',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#4cc9f0',
  },
  breakdownTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  playerBreakdown: {
    marginBottom: 6,
  },
  playerBreakdownName: {
    fontSize: 12,
    color: '#ade8f4',
    fontWeight: '500',
  },
  matchDetails: {
    fontSize: 11,
    color: '#ccc',
    fontWeight: 'normal',
  },
});