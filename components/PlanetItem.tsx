import React, { useState } from 'react';
import { Text, StyleSheet, Pressable, Image, Modal, Button, View } from 'react-native';
import { Planet } from '../types/types';

interface PlanetItemProps {
  data: Planet;
  pos: number;
}

const PlanetItem = ({ data, pos }: PlanetItemProps) => {
  const [showDetails, setShowDetails] = useState(false);
  return (
    <Pressable onPress={() => setShowDetails(true)} style={styles.goalItemContainer}>
      <Image style={styles.iconImg} source={require('../assets/favicon.png')} />
      <Text style={styles.goalItem} numberOfLines={2}>Name: {data.name}</Text>

      <Modal visible={showDetails} animationType="slide">
        <View style={styles.modalContainer}>
          <Text style={styles.modalContent}>Gravity: {data.gravity}</Text>
          <Text style={styles.modalContent}>Population: {data.population}</Text>
          <Text style={styles.modalContent}>Diameter: {data.diameter}</Text>
          <Button title="Close" onPress={() => setShowDetails(false)} />
        </View>
      </Modal>
    </Pressable>
  );
}

export default PlanetItem;

const styles = StyleSheet.create({
  goalItemContainer: {
    borderRadius: 6,
    backgroundColor: '#5e0accff',
    alignItems: 'center',
    justifyContent: 'center',
    margin: 4,
    padding: 8,
    flex: 1,
    maxWidth: '32%',
  },
  goalItem: {
    color: 'white',
    textAlign: 'center',
    fontSize: 12,
  },
  iconImg: {
    marginTop: 4,
    width: 96,
    height: 96,
    marginBottom: 4
  },
  modalContainer: {
    width: '80%',
    marginLeft: 'auto',
    marginRight: 'auto',
    marginTop: 'auto',
    marginBottom: 'auto',
    justifyContent: 'center',
    alignItems: 'center'
  },
  modalContent: {
    backgroundColor: '#1e085a',
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#cccccc',
  }
});

