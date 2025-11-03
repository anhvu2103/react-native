import { StyleSheet, View, Text, ScrollView, useWindowDimensions, Alert } from 'react-native';
import { useState } from 'react';
import { Box, Button, ButtonText } from '@gluestack-ui/themed';
import PlayerManager from './components/PlayerManager';
import TeamWheel from './components/TeamWheel';
import TeamSelector from './components/TeamSelector';
import CombinedTeamWheel from './components/CombinedTeamWheel';
import SpinWheel from './components/SpinWheel';
import H2HStats, { MatchRecord } from './components/H2HStats';
import { ClubTeam } from '../../data/top30UEFAClubs';

interface Player {
  name: string;
  id: number;
}

/**
 * PesEFootballPage component displays PES/eFootball team randomization
 * Features player management and spinning wheel for fair team assignment
 */
function PesEFootballPage() {
  const windowWidth = useWindowDimensions().width;
  const isSmallScreen = windowWidth < 800;
  
  const [players, setPlayers] = useState<Player[]>([]);
  const [currentTeams, setCurrentTeams] = useState<{ teamA: Player[]; teamB: Player[] } | null>(null);
  const [selectedClubTeam, setSelectedClubTeam] = useState<ClubTeam | null>(null);
  const [wheelTeamA, setWheelTeamA] = useState<string | null>(null);
  const [wheelTeamB, setWheelTeamB] = useState<string | null>(null);
  
  // H2H (Head-to-Head) tracking state
  const [h2hStats, setH2hStats] = useState<{
    teamAWins: number;
    teamBWins: number;
    draws: number;
  }>({
    teamAWins: 0,
    teamBWins: 0,
    draws: 0,
  });
  const [currentMatchResult, setCurrentMatchResult] = useState<'A' | 'B' | 'draw' | null>(null);
  
  // Match history to track which teams won/lost
  const [matchHistory, setMatchHistory] = useState<MatchRecord[]>([]);
  
  // Calculate responsive sizes
  const spinWheelSize = isSmallScreen ? Math.min(windowWidth - 80, 350) : 400;
  const wheelSize = isSmallScreen ? Math.min(windowWidth - 80, 400) : 400;

  /**
   * Handle team generation from the spinning wheel
   * @param teamA - Players assigned to Team A
   * @param teamB - Players assigned to Team B
   */
  const handleTeamsGenerated = (teamA: Player[], teamB: Player[]) => {
    setCurrentTeams({ teamA, teamB });
    setCurrentMatchResult(null); // Reset match result when teams change
  };

  /**
   * Handle winning team selection
   * @param winner - 'A', 'B', or 'draw'
   */
  const handleMatchResult = (winner: 'A' | 'B' | 'draw') => {
    if (!wheelTeamA || !wheelTeamB) {
      Alert.alert('Error', 'Please select teams for both Team A and Team B first.');
      return;
    }

    setCurrentMatchResult(winner);
    setH2hStats((prev) => {
      const updated = { ...prev };
      if (winner === 'A') {
        updated.teamAWins += 1;
      } else if (winner === 'B') {
        updated.teamBWins += 1;
      } else {
        updated.draws += 1;
      }
      return updated;
    });

    // Record match in history with team names
    const matchRecord: MatchRecord = {
      id: Date.now(),
      teamAName: wheelTeamA,
      teamBName: wheelTeamB,
      result: winner,
      timestamp: Date.now(),
    };
    setMatchHistory((prev) => [matchRecord, ...prev]);

    const winnerName = winner === 'A' ? wheelTeamA : winner === 'B' ? wheelTeamB : 'Draw';
    Alert.alert(
      'Match Result Recorded! 🎉',
      `${winner === 'draw' ? 'The match ended in a draw!' : `${winnerName} won the match!`}`
    );
  };


  /**
   * Handle reset H2H statistics
   */
  const handleResetH2H = () => {
    setH2hStats({ teamAWins: 0, teamBWins: 0, draws: 0 });
    setCurrentMatchResult(null);
    setMatchHistory([]);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>⚽ PES/eFootball</Text>
        <Text style={styles.subtitle}>Team Randomizer</Text>
      </View>
      
      {/* SpinWheel with Team Mode */}
      {/* <View style={{ marginTop: 30, alignItems: 'center' }}>
        <Text style={[styles.sectionTitle, isSmallScreen && styles.sectionTitleSmall]}>
          Team Selection Wheel
        </Text>
        <SpinWheel
          teamMode={true}
          initialMode="mixed"
          includeAnyNation={true}
          size={spinWheelSize}
          onTeamSelected={(label) => {
            alert('Team selected: ' + label);
            // You can set the selected team to state here if needed
          }}
        />
      </View> */}

      <View style={styles.gameContainer}>
        {/* UEFA Club Team Selection */}
        {/* <TeamSelector 
          onTeamSelected={setSelectedClubTeam}
          selectedTeam={selectedClubTeam}
        /> */}

        {/* Player Management */}
        <PlayerManager 
          players={players} 
          onPlayersChange={setPlayers} 
        />

        {/* Team Randomization Wheel */}
        <TeamWheel 
          players={players}
          onTeamsGenerated={handleTeamsGenerated}
        />

        {/* Combined Clubs/Nations Random Wheels - Side by Side */}
        <View style={[styles.wheelsContainer, isSmallScreen && styles.wheelsContainerColumn]}>
          <View style={[styles.wheelColumn, isSmallScreen && styles.wheelColumnFull]}>
            <CombinedTeamWheel
              initialMode="mixed"
              onTeamSelected={(label) => setWheelTeamA(label)}
              teamFor="A"
              size={wheelSize}
            />
          </View>
          
          <View style={[styles.wheelColumn, isSmallScreen && styles.wheelColumnFull]}>
            <CombinedTeamWheel
              initialMode="mixed"
              onTeamSelected={(label) => setWheelTeamB(label)}
              teamFor="B"
              size={wheelSize}
            />
          </View>
        </View>

        {/* Current Teams Display */}
        {(currentTeams || wheelTeamA || wheelTeamB) && (
          <View style={styles.teamsContainer}>
            <Text style={styles.teamsTitle}>🏆 Current Match Teams</Text>

            <View style={[styles.teamsRow, isSmallScreen && styles.teamsRowColumn]}>
              <View style={[styles.teamDisplay, styles.teamADisplay]}>
                <View style={styles.teamHeader}>
                  <Text style={styles.teamDisplayTitle}>Team A</Text>
                  {currentMatchResult === 'A' && <Text style={styles.winnerBadge}>✓ Winner</Text>}
                </View>
                <Text style={styles.teamName}>{wheelTeamA ?? 'Not selected'}</Text>
                {currentTeams?.teamA.map((player) => (
                  <Text key={player.id} style={styles.teamPlayerName}>
                    • {player.name}
                  </Text>
                ))}
                {(!currentTeams?.teamA || currentTeams.teamA.length === 0) && (
                  <Text style={styles.teamPlayerName}>No players assigned</Text>
                )}
              </View>

              <View style={[styles.teamDisplay, styles.teamBDisplay]}>
                <View style={styles.teamHeader}>
                  <Text style={styles.teamDisplayTitle}>Team B</Text>
                  {currentMatchResult === 'B' && <Text style={styles.winnerBadge}>✓ Winner</Text>}
                </View>
                <Text style={styles.teamName}>{wheelTeamB ?? 'Not selected'}</Text>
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

            {/* H2H Statistics */}
            <H2HStats
              teamAName={wheelTeamA}
              teamBName={wheelTeamB}
              h2hStats={h2hStats}
              matchHistory={matchHistory}
              onReset={handleResetH2H}
            />

            {/* Match Result Buttons */}
            {(wheelTeamA && wheelTeamB) && (
              <Box marginTop="$4">
                <Text style={styles.resultSectionTitle}>Select Match Result</Text>
                <View style={[styles.resultButtonsRow, isSmallScreen && styles.resultButtonsColumn]}>
                  <Button
                    size="md"
                    bgColor={currentMatchResult === 'A' ? '$green600' : '$green500'}
                    borderRadius="$md"
                    flex={1}
                    onPress={() => handleMatchResult('A')}
                  >
                    <ButtonText fontWeight="$bold">
                      Team A Wins
                    </ButtonText>
                  </Button>
                  
                  <Button
                    size="md"
                    bgColor="$gray600"
                    borderRadius="$md"
                    flex={1}
                    marginHorizontal={isSmallScreen ? "$0" : "$2"}
                    marginVertical={isSmallScreen ? "$1" : "$0"}
                    onPress={() => handleMatchResult('draw')}
                  >
                    <ButtonText fontWeight="$bold">Draw</ButtonText>
                  </Button>
                  
                  <Button
                    size="md"
                    bgColor={currentMatchResult === 'B' ? '$pink600' : '$pink500'}
                    borderRadius="$md"
                    flex={1}
                    onPress={() => handleMatchResult('B')}
                  >
                    <ButtonText fontWeight="$bold">
                      Team B Wins
                    </ButtonText>
                  </Button>
                </View>
                {currentMatchResult && (
                  <Text style={styles.resultNote}>
                    Last result: {currentMatchResult === 'draw' 
                      ? 'Draw' 
                      : currentMatchResult === 'A' 
                        ? `${wheelTeamA} won` 
                        : `${wheelTeamB} won`}
                  </Text>
                )}
              </Box>
            )}
          </View>
        )}
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#023047',
    padding: 20,
  },
  content: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#ade8f4',
    textAlign: 'center',
  },
  gameContainer: {
    flex: 1,
  },
  wheelsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  wheelsContainerColumn: {
    flexDirection: 'column',
    justifyContent: 'flex-start'
  },
  wheelColumn: {
    flex: 1,
  },
  wheelColumnFull: {
    flex: 1,
    width: '100%',
  },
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
    gap: 10,
  },
  teamsRowColumn: {
    flexDirection: 'column',
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 18,
    marginBottom: 12,
  },
  sectionTitleSmall: {
    fontSize: 16,
  },
  teamDisplay: {
    flex: 1,
    padding: 15,
    borderRadius: 12,
    borderWidth: 2,
    minWidth: 0, // Allows flex items to shrink below content size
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
  teamPlayerName: {
    fontSize: 14,
    color: '#ade8f4',
    marginBottom: 5,
  },
  teamClubLabel: {
    fontSize: 14,
    color: '#fff',
    marginBottom: 8,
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
  winnerBadge: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#06d6a0',
    backgroundColor: 'rgba(6, 214, 160, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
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
  resultSectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 12,
  },
  resultButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  resultButtonsColumn: {
    flexDirection: 'column',
  },
  resultNote: {
    fontSize: 12,
    color: '#ade8f4',
    textAlign: 'center',
    marginTop: 8,
    fontStyle: 'italic',
  },
});

export default PesEFootballPage;

