import { Button, StyleSheet, View, Modal, TextInput } from "react-native";

const AddPlayerModal = (
  { isModalVisible, setIsModalVisible, playerName, setPlayerName, addPlayer }: { isModalVisible: boolean, setIsModalVisible: (value: boolean) => void, playerName: string, setPlayerName: (value: string) => void, addPlayer: () => void }) => {
  return (
    <Modal style={styles.modalContainer} animationType='slide' transparent={true} visible={isModalVisible} onRequestClose={() => { }}>
      <View style={styles.addPlayerModalContainer}>
        <TextInput style={styles.modalInput} placeholder='Enter player name' value={playerName} onChangeText={(value) => setPlayerName(value)} />
        <View style={styles.modalButtonContainer}>
          <Button title='Submit' onPress={addPlayer} />
          <Button title='Cancel' onPress={() => { setPlayerName(''); setIsModalVisible(false) }} />
        </View>
      </View>
    </Modal>
  )
}

export default AddPlayerModal;

const styles = StyleSheet.create({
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
  }
});