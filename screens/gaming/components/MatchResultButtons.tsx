import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface MatchResultButtonsProps {
  teamAName: string | null;
  teamBName: string | null;
  currentMatchResult: 'A' | 'B' | 'draw' | null;
  onResultSelected: (result: 'A' | 'B' | 'draw') => void;
  isSmallScreen?: boolean;
}

/**
 * MatchResultButtons component provides buttons to select match result
 * Shows Team A Wins, Draw, and Team B Wins buttons with visual feedback
 */
const MatchResultButtons: React.FC<MatchResultButtonsProps> = ({
  teamAName,
  teamBName,
  currentMatchResult,
  onResultSelected,
  isSmallScreen = false,
}) => {
  if (!teamAName || !teamBName) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.resultSectionTitle}>Select Match Result</Text>
      <View style={[styles.resultButtonsRow, isSmallScreen && styles.resultButtonsColumn]}>
        <TouchableOpacity
          style={[
            styles.resultButton,
            styles.teamAButton,
            currentMatchResult === 'A' && styles.teamAButtonActive,
            { flex: 1 }
          ]}
          onPress={() => onResultSelected('A')}
        >
          <Text style={styles.resultButtonText}>
            Team A Wins
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[
            styles.resultButton,
            styles.drawButton,
            { 
              flex: 1,
              marginHorizontal: isSmallScreen ? 0 : 8,
              marginVertical: isSmallScreen ? 4 : 0
            }
          ]}
          onPress={() => onResultSelected('draw')}
        >
          <Text style={styles.resultButtonText}>Draw</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[
            styles.resultButton,
            styles.teamBButton,
            currentMatchResult === 'B' && styles.teamBButtonActive,
            { flex: 1 }
          ]}
          onPress={() => onResultSelected('B')}
        >
          <Text style={styles.resultButtonText}>
            Team B Wins
          </Text>
        </TouchableOpacity>
      </View>
      {currentMatchResult && (
        <Text style={styles.resultNote}>
          Last result: {currentMatchResult === 'draw' 
            ? 'Draw' 
            : currentMatchResult === 'A' 
              ? `Team A won (${teamAName})` 
              : `Team B won (${teamBName})`}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 16,
  },
  resultSectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 12,
  },
  resultButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  resultButtonsColumn: {
    flexDirection: 'column',
  },
  resultButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  teamAButton: {
    backgroundColor: '#16a34a',
  },
  teamAButtonActive: {
    backgroundColor: '#15803d',
  },
  drawButton: {
    backgroundColor: '#4b5563',
  },
  teamBButton: {
    backgroundColor: '#ec4899',
  },
  teamBButtonActive: {
    backgroundColor: '#db2777',
  },
  resultButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  resultNote: {
    fontSize: 12,
    color: '#ade8f4',
    textAlign: 'center',
    marginTop: 8,
    fontStyle: 'italic',
  },
});

export default MatchResultButtons;

