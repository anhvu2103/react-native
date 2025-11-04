import React from 'react';
import { StyleSheet, View, ScrollView } from 'react-native';
import TournamentComponent from './components/TournamentComponent';

/**
 * BilliardPage component displays the billiard game page
 * Features tournament score tracking functionality
 */
function BilliardPage() {
  return (
    <ScrollView style={styles.container}>
      <TournamentComponent />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});

export default BilliardPage;

