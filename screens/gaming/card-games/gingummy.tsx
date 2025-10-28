import { StyleSheet, View, Text, Button, ScrollView } from 'react-native';
import { useState } from 'react';
import { Player, MatchScore } from '../../../types/types';
import AddPlayerModal from '../components/AddPlayer';
import TableCardGame from '../components/TableCardGame';
import Summary from '../components/Summary';

/**
 * GinGummyPage component displays the Gin Gummy card game
 * Vietnamese's traditional card game interface
 */
function GinGummyPage() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [playerName, setPlayerName] = useState<string>('');
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
  const [matchData, setMatchData] = useState<MatchScore[]>([]);

  const addPlayer = () => {
    if(playerName.trim().length === 0){
      alert('Please enter a player name');
      return;
    } else {
      if (players.some(player => player.name === playerName.trim())) {
        alert('Player already exists');
        return;
      }
      setPlayers([...players, { name: playerName.trim(), id: players.length + 1, score: [] }]);
      setPlayerName('');
      setIsModalVisible(false);
    }
  }

  const removeAllPlayers = () => {
    setPlayers([]);
  }

  return (
    <ScrollView style={styles.container}>

      <View style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>♠️ Gin Gummy</Text>
          <Text style={styles.subtitle}>Vietnamese's traditional card game</Text>
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.infoText}>💰 Winner take all for each match</Text>
          <Text style={styles.infoText}>👥 Players: {players.length}</Text>
          <View style={styles.gameArea}>
            <View style={styles.navButtonContainer}>
              <Button title='Add Member' disabled={players.length === 4} onPress={() => setIsModalVisible(true)} />
              <AddPlayerModal isModalVisible={isModalVisible} setIsModalVisible={setIsModalVisible} playerName={playerName} setPlayerName={setPlayerName} addPlayer={addPlayer} />
              <Button title='Remove all' onPress={removeAllPlayers} />
            </View>
            <View style={styles.tableContainer}>
              {players.length > 0 ? (
                <TableCardGame players={players} onMatchDataChange={setMatchData} />
              ) : <Text style={styles.infoText}>There is no player currently</Text>}
            </View>
            <View style={styles.trackerArea}>
              {players.length > 0 && (
                <Summary players={players} matchData={matchData} />
              )}
            </View>

          </View>
        </View>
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
    marginBottom: 40,
  },
  title: {
    fontSize: 36,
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
  infoContainer: {
    backgroundColor: '#023047',
    padding: 24,
    borderRadius: 12,
    gap: 12,
    borderWidth: 2,
    borderColor: '#4cc9f0',
  },
  infoText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '500',
  },
  gameArea: {
    marginTop: 20,
    padding: 40,
    backgroundColor: '#001f2e',
    borderRadius: 8,
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    borderWidth: 2,
    borderColor: '#4cc9f0',
    borderStyle: 'dashed',
  },
  navButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  addPlayerModalContainer: {
    width: '80%',
    marginLeft: 'auto',
    marginRight: 'auto',
    marginTop: 'auto',
    marginBottom: 'auto',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ade8f4',
    borderRadius: 16,
    padding: 40,
  },
  modalButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  modalInput: {
    height: 40,
    width: '70%',
    borderColor: '#aaa',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 30
  },
  modalContainer: {
    flex: 1,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tableContainer: {
    marginTop: 20,
    paddingVertical: 20,
    backgroundColor: '#001f2e',
    borderRadius: 8,
    fontSize: 18,
    color: '#fff',
  },
  trackerArea: {

  },

});

export default GinGummyPage;

