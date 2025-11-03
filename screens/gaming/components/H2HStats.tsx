import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Box, Button, ButtonText } from '@gluestack-ui/themed';
import ConfirmModal from './ConfirmModal';

interface H2HStatsData {
  teamAWins: number;
  teamBWins: number;
  draws: number;
}

export interface MatchRecord {
  id: number;
  teamAName: string;
  teamBName: string;
  result: 'A' | 'B' | 'draw';
  timestamp: number;
}

interface H2HStatsProps {
  teamAName: string | null;
  teamBName: string | null;
  h2hStats: H2HStatsData;
  matchHistory: MatchRecord[];
  onReset: () => void;
}

/**
 * H2HStats component displays head-to-head statistics between Team A and Team B
 * Includes match history, team performance, and reset functionality
 */
const H2HStats: React.FC<H2HStatsProps> = ({
  teamAName,
  teamBName,
  h2hStats,
  matchHistory,
  onReset,
}) => {
  const [showMatchHistory, setShowMatchHistory] = useState(false);
  const [resetModalVisible, setResetModalVisible] = useState(false);

  /**
   * Calculate team win/loss statistics from match history
   */
  const getTeamStats = () => {
    const teamStats: Record<string, { wins: number; losses: number; draws: number }> = {};
    
    matchHistory.forEach((match) => {
      // Initialize if not exists
      if (!teamStats[match.teamAName]) {
        teamStats[match.teamAName] = { wins: 0, losses: 0, draws: 0 };
      }
      if (!teamStats[match.teamBName]) {
        teamStats[match.teamBName] = { wins: 0, losses: 0, draws: 0 };
      }

      if (match.result === 'A') {
        teamStats[match.teamAName].wins += 1;
        teamStats[match.teamBName].losses += 1;
      } else if (match.result === 'B') {
        teamStats[match.teamBName].wins += 1;
        teamStats[match.teamAName].losses += 1;
      } else {
        teamStats[match.teamAName].draws += 1;
        teamStats[match.teamBName].draws += 1;
      }
    });

    return teamStats;
  };

  if (!teamAName || !teamBName) {
    return null;
  }

  return (
    <>
      <Box marginTop="$4" padding="$3" backgroundColor="$blue900" borderRadius="$md">
        <Text style={styles.h2hTitle}>📊 Head-to-Head Statistics</Text>
        <Text style={styles.h2hSubtitle}>Team A vs Team B</Text>
        <View style={styles.h2hStatsRow}>
          <View style={styles.h2hStatItem}>
            <Text style={styles.h2hStatLabel}>Team A</Text>
            <Text style={[styles.h2hStatValue, styles.teamAStat]}>
              {h2hStats.teamAWins}
            </Text>
            <Text style={styles.h2hTeamName}>{teamAName}</Text>
          </View>
          <View style={styles.h2hStatItem}>
            <Text style={styles.h2hStatLabel}>Draws</Text>
            <Text style={[styles.h2hStatValue, styles.drawStat]}>
              {h2hStats.draws}
            </Text>
          </View>
          <View style={styles.h2hStatItem}>
            <Text style={styles.h2hStatLabel}>Team B</Text>
            <Text style={[styles.h2hStatValue, styles.teamBStat]}>
              {h2hStats.teamBWins}
            </Text>
            <Text style={styles.h2hTeamName}>{teamBName}</Text>
          </View>
        </View>
        
        {/* Team Performance Stats */}
        {/* {matchHistory.length > 0 && (
          <Box marginTop="$4" paddingTop="$3" borderTopWidth={1} borderTopColor="$blue800">
            <Text style={styles.teamPerformanceTitle}>🏆 Team Performance</Text>
            {Object.entries(getTeamStats())
              .sort((a, b) => (b[1].wins - b[1].losses) - (a[1].wins - a[1].losses))
              .slice(0, 5) // Show top 5 teams
              .map(([teamName, stats]) => (
                <View key={teamName} style={styles.teamPerformanceRow}>
                  <Text style={styles.teamPerformanceName} numberOfLines={1}>
                    {teamName}
                  </Text>
                  <View style={styles.teamPerformanceStats}>
                    <Text style={[styles.teamPerformanceStat, styles.winStat]}>
                      W: {stats.wins}
                    </Text>
                    <Text style={[styles.teamPerformanceStat, styles.lossStat, { marginLeft: 8 }]}>
                      L: {stats.losses}
                    </Text>
                    {stats.draws > 0 && (
                      <Text style={[styles.teamPerformanceStat, styles.drawStatSmall, { marginLeft: 8 }]}>
                        D: {stats.draws}
                      </Text>
                    )}
                  </View>
                </View>
              ))}
          </Box>
        )} */}

        {/* Toggle Match History */}
        {matchHistory.length > 0 && (
          <Button
            size="sm"
            variant="outline"
            bgColor="transparent"
            borderColor="$blue400"
            marginTop="$3"
            onPress={() => setShowMatchHistory(!showMatchHistory)}
          >
            <ButtonText color="$blue300" fontSize="$xs">
              {showMatchHistory ? 'Hide' : 'Show'} Match History ({matchHistory.length})
            </ButtonText>
          </Button>
        )}

        {(h2hStats.teamAWins > 0 || h2hStats.teamBWins > 0 || h2hStats.draws > 0) && (
          <Button
            size="sm"
            variant="outline"
            bgColor="transparent"
            borderColor="$red500"
            marginTop="$2"
            onPress={() => setResetModalVisible(true)}
          >
            <ButtonText color="$red400" fontSize="$xs">
              Reset H2H Stats
            </ButtonText>
          </Button>
        )}
      </Box>

      {/* Match History List */}
      {showMatchHistory && matchHistory.length > 0 && (
        <Box marginTop="$4" padding="$3" backgroundColor="$blue900" borderRadius="$md">
          <Text style={styles.h2hTitle}>📜 Match History</Text>
          <ScrollView style={styles.matchHistoryScroll} nestedScrollEnabled>
            {matchHistory.map((match) => (
              <View key={match.id} style={styles.matchHistoryItem}>
                <View style={styles.matchHistoryTeams}>
                  <View style={styles.matchHistoryTeamContainer}>
                    <Text style={styles.matchHistoryTeamLabel}>
                      Team A
                    </Text>
                    <Text 
                      style={[
                        styles.matchHistoryTeam,
                        match.result === 'A' && styles.matchHistoryWinner
                      ]}
                      numberOfLines={1}
                    >
                      {match.teamAName}
                    </Text>
                  </View>
                  <Text style={styles.matchHistoryVs}>vs</Text>
                  <View style={styles.matchHistoryTeamContainer}>
                    <Text style={styles.matchHistoryTeamLabel}>
                      Team B
                    </Text>
                    <Text 
                      style={[
                        styles.matchHistoryTeam,
                        match.result === 'B' && styles.matchHistoryWinner
                      ]}
                      numberOfLines={1}
                    >
                      {match.teamBName}
                    </Text>
                  </View>
                </View>
                <Text style={[
                  styles.matchHistoryResult,
                  match.result === 'A' && styles.teamAStat,
                  match.result === 'B' && styles.teamBStat,
                  match.result === 'draw' && styles.drawStat,
                ]}>
                  {match.result === 'A' ? `Team A won (${match.teamAName})` :
                   match.result === 'B' ? `Team B won (${match.teamBName})` : 'Draw'}
                </Text>
              </View>
            ))}
          </ScrollView>
        </Box>
      )}

      {/* Reset Confirmation Modal */}
      <ConfirmModal
        visible={resetModalVisible}
        title="Reset H2H Stats"
        message="Are you sure you want to reset all head-to-head statistics?"
        confirmText="Reset"
        cancelText="Cancel"
        confirmButtonColor="#f72585"
        cancelButtonColor="#4cc9f0"
        onConfirm={() => {
          onReset();
          setResetModalVisible(false);
        }}
        onCancel={() => setResetModalVisible(false)}
      />
    </>
  );
};

const styles = StyleSheet.create({
  h2hTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 6,
  },
  h2hSubtitle: {
    fontSize: 12,
    color: '#ade8f4',
    textAlign: 'center',
    marginBottom: 12,
    fontStyle: 'italic',
  },
  h2hTeamName: {
    fontSize: 10,
    color: '#ade8f4',
    textAlign: 'center',
    marginTop: 4,
    opacity: 0.8,
  },
  h2hStatsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  h2hStatItem: {
    alignItems: 'center',
    flex: 1,
  },
  h2hStatLabel: {
    fontSize: 12,
    color: '#ade8f4',
    marginBottom: 6,
    textAlign: 'center',
  },
  h2hStatValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  teamAStat: {
    color: '#06d6a0',
  },
  teamBStat: {
    color: '#f72585',
  },
  drawStat: {
    color: '#ffc107',
  },
  teamPerformanceTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
    textAlign: 'center',
  },
  teamPerformanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 8,
    backgroundColor: 'rgba(76, 201, 240, 0.1)',
    borderRadius: 6,
    marginBottom: 6,
  },
  teamPerformanceName: {
    fontSize: 13,
    color: '#ade8f4',
    flex: 1,
    marginRight: 8,
  },
  teamPerformanceStats: {
    flexDirection: 'row',
  },
  teamPerformanceStat: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  winStat: {
    color: '#06d6a0',
  },
  lossStat: {
    color: '#f72585',
  },
  drawStatSmall: {
    color: '#ffc107',
  },
  matchHistoryScroll: {
    maxHeight: 200,
  },
  matchHistoryItem: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(76, 201, 240, 0.1)',
    borderRadius: 8,
    marginBottom: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#4cc9f0',
  },
  matchHistoryTeams: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  matchHistoryTeamContainer: {
    flex: 1,
    alignItems: 'center',
    minWidth: 100,
  },
  matchHistoryTeamLabel: {
    fontSize: 10,
    color: '#ccc',
    marginBottom: 2,
    fontWeight: 'bold',
  },
  matchHistoryTeam: {
    fontSize: 13,
    color: '#ade8f4',
    textAlign: 'center',
  },
  matchHistoryWinner: {
    color: '#06d6a0',
    fontWeight: 'bold',
  },
  matchHistoryVs: {
    fontSize: 11,
    color: '#ccc',
    marginHorizontal: 8,
  },
  matchHistoryResult: {
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'right',
  },
});

export default H2HStats;

