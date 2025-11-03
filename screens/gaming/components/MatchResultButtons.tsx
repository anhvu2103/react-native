import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Box, Button, ButtonText } from '@gluestack-ui/themed';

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
    <Box marginTop="$4">
      <Text style={styles.resultSectionTitle}>Select Match Result</Text>
      <View style={[styles.resultButtonsRow, isSmallScreen && styles.resultButtonsColumn]}>
        <Button
          size="md"
          bgColor={currentMatchResult === 'A' ? '$green600' : '$green500'}
          borderRadius="$md"
          flex={1}
          onPress={() => onResultSelected('A')}
        >
          <ButtonText fontWeight="$bold">
            Team A Wins
          </ButtonText>
        </Button>
        
        <Button
          size="md"
          bgColor="$gray600"
          borderRadius="$md"
          flex={1}
          marginHorizontal={isSmallScreen ? "$0" : "$2"}
          marginVertical={isSmallScreen ? "$1" : "$0"}
          onPress={() => onResultSelected('draw')}
        >
          <ButtonText fontWeight="$bold">Draw</ButtonText>
        </Button>
        
        <Button
          size="md"
          bgColor={currentMatchResult === 'B' ? '$pink600' : '$pink500'}
          borderRadius="$md"
          flex={1}
          onPress={() => onResultSelected('B')}
        >
          <ButtonText fontWeight="$bold">
            Team B Wins
          </ButtonText>
        </Button>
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
    </Box>
  );
};

const styles = StyleSheet.create({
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
  resultNote: {
    fontSize: 12,
    color: '#ade8f4',
    textAlign: 'center',
    marginTop: 8,
    fontStyle: 'italic',
  },
});

export default MatchResultButtons;

