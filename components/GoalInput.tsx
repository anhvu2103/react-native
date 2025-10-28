import { TextInput, StyleSheet, View, Button, Modal } from "react-native";
import { useState } from "react";

interface GoalInputProps {
  open: boolean;
  addGoalHandler: (goal: string) => void;
  close: () => void;
}

const GoalInput = (props: GoalInputProps) => {
  const [userGoalInput, setUserGoalInput] = useState<string>('');
  
  /**
   * Handles text input changes
   * @param text - The text entered by the user
   */
  const inputHandler = (text: string): void => {
    setUserGoalInput(text);
  };

  /**
   * Handles the add goal button press
   * Calls the parent component's addGoalHandler with the current input value
   * and resets the input field
   */
  const handleAddGoal = (): void => {
    props.addGoalHandler(userGoalInput);
    setUserGoalInput('');
  }

  return (
    <Modal visible={props.open} animationType="slide">
      <View >
        <View style={styles.inputContainer}>
           <TextInput
          value={userGoalInput}
          placeholder="Type here..."
          style={styles.textInput}
          onChangeText={inputHandler}
        />
        </View>
       
        <View style={styles.buttonContainer}>
          <View style={styles.button}>
            <Button title="Add Goal" onPress={handleAddGoal} /> 
          </View>
          <View style={styles.button}>
          <Button title="Cancel" onPress={props.close} />
          </View>
        </View>
      </View>
    </Modal>

  );
}

export default GoalInput;

const styles = StyleSheet.create({
  inputContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 8,
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#cccccc',
    paddingBottom: 8,
  },
  buttonContainer: {
    flexDirection: 'row',
    marginTop: 8,
    width: '100%',
    gap: 8,
    justifyContent: 'center'
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#cccccc',
    width: '70%',
    marginRight: 8,
    padding: 8,
  },
  button: {
    width: '30%',
  }
});

