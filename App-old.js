import { useState } from 'react';
import { StyleSheet, View, Button, FlatList } from 'react-native';
import GoalItem from './components/GoalItem';
import GoalInput from './components/GoalInput';

export default function App() {
  const [modalIsVisible, setModalIsVisible] = useState(false);
  const [goals, setGoals] = useState([]);

  const addGoalHandler = (goal) => {
    setGoals((currentGoals) => [...currentGoals, goal]);
  };

  const startAddGoalHandler = () => {
    setModalIsVisible(true);
  }

  const deleteGoalHandler = (index) => {
    setGoals((currentGoals) => {
      return currentGoals.filter((goal, i) => i !== index);
    });
  };

  return (
    <View style={styles.appContainer}>
      <View style={{ marginBottom: 16 }}>
        <Button title='Add New Goal' onPress={startAddGoalHandler} />
      </View>
      <GoalInput
        open={modalIsVisible}
        close={() => setModalIsVisible(false)}
        addGoalHandler={addGoalHandler}
      />

      <View style={styles.listContainer}>
        {goals.length > 0 && (
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Button title="Clear Goals" onPress={() => setGoals([])} />
          </View>
        )}

        <View style={styles.content}>
          <FlatList
            alwaysBounceVertical={false}
            data={goals}
            keyExtractor={(_, index) => index.toString()}
            renderItem={({ item, index }) => <GoalItem text={item} onDeleteItem={deleteGoalHandler.bind(this, index)} pos={index} />}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 16,
    backgroundColor: '#1e085a',
  },
  listContainer: {
    flex: 5,
  },
  content: {
    flex: 1,
    width: '100%',
    // backgroundColor: '#ffffff',
  },
});