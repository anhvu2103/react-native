import { StyleSheet, View, Text, ScrollView, useWindowDimensions } from 'react-native';
import { useState } from 'react';
import PlayerManager from './components/PlayerManager';
import TeamWheel from './components/TeamWheel';
import TeamSelector from './components/TeamSelector';
import CombinedTeamWheel from './components/CombinedTeamWheel';
import SpinWheel from './components/SpinWheel';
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
                </View>
                {currentTeams?.teamA.map((player) => (
                  <Text key={player.id} style={styles.teamPlayerName}>
                    Player: {player.name} - Team: {wheelTeamA ?? '—'}
                  </Text>
                ))}
              </View>

              <View style={[styles.teamDisplay, styles.teamBDisplay]}>
                <View style={styles.teamHeader}>
                  <Text style={styles.teamDisplayTitle}>Team B</Text>
                </View>
                {currentTeams?.teamB.map((player) => (
                  <Text key={player.id} style={styles.teamPlayerName}>
                    Player: {player.name} - Team: {wheelTeamB ?? '—'}
                  </Text>
                ))}
              </View>
            </View>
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
});

export default PesEFootballPage;

