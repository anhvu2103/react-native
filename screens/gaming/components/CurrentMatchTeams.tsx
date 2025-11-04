import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface Player {
  name: string;
  id: number;
}

interface CurrentMatchTeamsProps {
  teamAName: string | null;
  teamBName: string | null;
  currentTeams: { teamA: Player[]; teamB: Player[] } | null;
  currentMatchResult: 'A' | 'B' | 'draw' | null;
  isSmallScreen?: boolean;
}

/**
 * CurrentMatchTeams component displays the current match setup
 * Shows Team A and Team B with their selected clubs and assigned players
 */
const CurrentMatchTeams: React.FC<CurrentMatchTeamsProps> = ({
  teamAName,
  teamBName,
  currentTeams,
  currentMatchResult,
  isSmallScreen = false,
}) => {
  if (!teamAName && !teamBName && !currentTeams) {
    return null;
  }

  return (
    <View style={styles.teamsContainer}>
      <Text style={styles.teamsTitle}>🏆 Current Match Teams</Text>

      <View style={[styles.teamsRow, isSmallScreen && styles.teamsRowColumn]}>
        <View style={[
          styles.teamDisplay, 
          styles.teamADisplay,
          isSmallScreen && styles.teamDisplayColumn
        ]}>
          <View style={styles.teamHeader}>
            <Text style={styles.teamDisplayTitle}>Team A</Text>
            {currentMatchResult === 'A' && <Text style={styles.winnerBadge}>✓ Winner</Text>}
          </View>
          <Text style={styles.teamName}>{teamAName ?? 'Not selected'}</Text>
          {currentTeams?.teamA.map((player) => (
            <Text key={player.id} style={styles.teamPlayerName}>
              • {player.name}
            </Text>
          ))}
          {(!currentTeams?.teamA || currentTeams.teamA.length === 0) && (
            <Text style={styles.teamPlayerName}>No players assigned</Text>
          )}
        </View>

        <View style={[
          styles.teamDisplay, 
          styles.teamBDisplay,
          isSmallScreen && styles.teamDisplayColumn
        ]}>
          <View style={styles.teamHeader}>
            <Text style={styles.teamDisplayTitle}>Team B</Text>
            {currentMatchResult === 'B' && <Text style={styles.winnerBadge}>✓ Winner</Text>}
          </View>
          <Text style={styles.teamName}>{teamBName ?? 'Not selected'}</Text>
          {currentTeams?.teamB.map((player) => (
            <Text key={player.id} style={styles.teamPlayerName}>
              • {player.name}
            </Text>
          ))}
          {(!currentTeams?.teamB || currentTeams.teamB.length === 0) && (
            <Text style={styles.teamPlayerName}>No players assigned</Text>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  teamsContainer: {
    backgroundColor: '#001f2e',
    borderRadius: 12,
    padding: 16,
    marginTop: 20,
    borderWidth: 2,
    borderColor: '#4cc9f0',
  },
  teamsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 15,
  },
  teamsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  teamsRowColumn: {
    flexDirection: 'column',
  },
  teamDisplayColumn: {
    marginHorizontal: 0,
    marginVertical: 5,
  },
  teamDisplay: {
    flex: 1,
    padding: 15,
    borderRadius: 12,
    borderWidth: 2,
    minWidth: 0,
    marginHorizontal: 5,
  },
  teamADisplay: {
    backgroundColor: 'rgba(6, 214, 160, 0.2)',
    borderColor: '#06d6a0',
  },
  teamBDisplay: {
    backgroundColor: 'rgba(247, 37, 133, 0.2)',
    borderColor: '#f72585',
  },
  teamHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  teamDisplayTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  winnerBadge: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#06d6a0',
    backgroundColor: 'rgba(6, 214, 160, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  teamName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
    textAlign: 'center',
    paddingVertical: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 6,
  },
  teamPlayerName: {
    fontSize: 14,
    color: '#ade8f4',
    marginBottom: 5,
  },
});

export default CurrentMatchTeams;

