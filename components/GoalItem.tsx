import React from 'react';
import { Text, StyleSheet, Pressable, Image } from 'react-native';

interface GoalItemProps {
  text: string;
  onDeleteItem: (pos: number) => void;
  pos: number;
}

const GoalItem = ({ text, onDeleteItem, pos }: GoalItemProps) => {
  return (
    <Pressable onPress={() => onDeleteItem(pos)} style={styles.goalItemContainer}>
      <Text style={styles.goalItem}>{text}</Text>
      <Image style={styles.iconImg} source={require('../assets/favicon.png')} height={12} width={12}/>
    </Pressable>
  );
}

export default GoalItem;

const styles = StyleSheet.create({
  goalItemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderRadius: 6,
    backgroundColor: '#5e0accff',
    alignItems: 'center',
    margin: 8,
    padding: 8,
  },
  goalItem: {
    width: '80%',
    color: 'white',
  },
  iconImg: {
    marginLeft: 8,
    marginRight: 8,
    width: 24,
    height: 24,
  }
});

