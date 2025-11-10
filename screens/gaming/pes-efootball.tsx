import { StyleSheet, View, Text, ScrollView, useWindowDimensions } from 'react-native';
import PlayerManager from './components/PlayerManager';
import TeamWheel from './components/TeamWheel';
import CombinedTeamWheel from './components/CombinedTeamWheel';
import H2HStats from './components/H2HStats';
import MatchResultButtons from './components/MatchResultButtons';
import CurrentMatchTeams from './components/CurrentMatchTeams';
import { usePesPlay } from '../../hooks/usePesPlay';

/**
 * PesEFootballPage component displays PES/eFootball team randomization
 * Features player management and spinning wheel for fair team assignment
 */
function PesEFootballPage() {
  const windowWidth = useWindowDimensions().width;
  const isSmallScreen = windowWidth < 800;

  // Use custom reducer hook for state management
  const {
    players,
    currentTeams,
    wheelTeamA,
    wheelTeamB,
    h2hStats,
    currentMatchResult,
    matchHistory,
    setPlayers,
    handleTeamsGenerated,
    setWheelTeamA,
    setWheelTeamB,
    handleMatchResult,
    handleResetH2H,
  } = usePesPlay();

  // Calculate responsive sizes
  const spinWheelSize = isSmallScreen ? Math.min(windowWidth - 80, 350) : 400;
  const wheelSize = isSmallScreen ? Math.min(windowWidth - 80, 400) : 400;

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
        <CurrentMatchTeams
          teamAName={wheelTeamA}
          teamBName={wheelTeamB}
          currentTeams={currentTeams}
          currentMatchResult={currentMatchResult}
          isSmallScreen={isSmallScreen}
        />

        {/* H2H Statistics */}
        {(wheelTeamA || wheelTeamB) && (
          <>
            <H2HStats
              teamAName={wheelTeamA}
              teamBName={wheelTeamB}
              h2hStats={h2hStats}
              matchHistory={matchHistory}
              onReset={handleResetH2H}
            />

            {/* Match Result Buttons */}
            <MatchResultButtons
              teamAName={wheelTeamA}
              teamBName={wheelTeamB}
              currentMatchResult={currentMatchResult}
              onResultSelected={handleMatchResult}
              isSmallScreen={isSmallScreen}
            />
          </>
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
  sectionTitle: {
    color: '#fff',
    fontSize: 18,
    marginBottom: 12,
  },
  sectionTitleSmall: {
    fontSize: 16,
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
});

export default PesEFootballPage;

