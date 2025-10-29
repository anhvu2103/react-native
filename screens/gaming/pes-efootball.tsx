import { StyleSheet, View, Text, ScrollView } from 'react-native';
import { useState } from 'react';
import PlayerManager from './components/PlayerManager';
import TeamWheel from './components/TeamWheel';
import TeamSelector from './components/TeamSelector';
import CombinedTeamWheel from './components/CombinedTeamWheel';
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
  const [players, setPlayers] = useState<Player[]>([]);
  const [currentTeams, setCurrentTeams] = useState<{ teamA: Player[]; teamB: Player[] } | null>(null);
  const [selectedClubTeam, setSelectedClubTeam] = useState<ClubTeam | null>(null);
  const [wheelTeamA, setWheelTeamA] = useState<string | null>(null);
  const [wheelTeamB, setWheelTeamB] = useState<string | null>(null);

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
        <View style={styles.wheelsContainer}>
          <View style={styles.wheelColumn}>
            <CombinedTeamWheel
              initialMode="mixed"
              onTeamSelected={(label) => setWheelTeamA(label)}
              teamFor="A"
            />
          </View>
          
          <View style={styles.wheelColumn}>
            <CombinedTeamWheel
              initialMode="mixed"
              onTeamSelected={(label) => setWheelTeamB(label)}
              teamFor="B"
            />
          </View>
        </View>

        {/* Current Teams Display */}
        {(currentTeams || wheelTeamA || wheelTeamB) && (
          <View style={styles.teamsContainer}>
            <Text style={styles.teamsTitle}>🏆 Current Match Teams</Text>

            <View style={styles.teamsRow}>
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
  wheelColumn: {
    flex: 1,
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
  teamDisplay: {
    flex: 1,
    padding: 15,
    borderRadius: 12,
    borderWidth: 2,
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

