import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import SpinWheel from './SpinWheel';

type SourceMode = 'clubs' | 'nations' | 'mixed';

interface CombinedTeamWheelProps {
  initialMode?: SourceMode;
  onTeamSelected?: (label: string) => void;
  teamFor?: 'A' | 'B';
  size?: number;
}

/**
 * CombinedTeamWheel wraps SpinWheel to provide team selection functionality
 * with clubs/nations/mixed modes and team assignment (A or B).
 * The SpinWheel component handles mode selection and spinning internally.
 */
const CombinedTeamWheel = ({ initialMode = 'mixed', onTeamSelected, teamFor, size = 300 }: CombinedTeamWheelProps) => {
  const [lastPick, setLastPick] = useState<string | null>(null);
  const [lastPickSide, setLastPickSide] = useState<'A' | 'B' | null>(null);
  const [nextSide, setNextSide] = useState<'A' | 'B'>('A');

  const handleTeamSelected = (label: string) => {
    setLastPick(label);
    setLastPickSide(teamFor || nextSide);
    
    // Call the parent callback
    if (onTeamSelected) {
      onTeamSelected(label);
    }
    
    // Update next side if not fixed to a team
    if (!teamFor) {
      setNextSide(prev => (prev === 'A' ? 'B' : 'A'));
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {teamFor ? `🎡 Team ${teamFor} Wheel` : '🎡 Club & National Wheel'}
      </Text>

      {!teamFor && <Text style={styles.nextIndicator}>Next spin assigns: Team {nextSide}</Text>}

      <SpinWheel
        teamMode={true}
        initialMode={initialMode}
        includeAnyNation={true}
        size={size}
        teamFor={teamFor}
        onTeamSelected={handleTeamSelected}
      />

      {lastPick && (
        <View style={styles.resultBox}>
          <Text style={styles.resultLabel}>Selected (Team {teamFor || lastPickSide}):</Text>
          <Text style={styles.resultText}>{lastPick}</Text>
        </View>
      )}
    </View>
  );
};

export default CombinedTeamWheel;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#001f2e',
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: '#4cc9f0',
    marginTop: 20,
    marginBottom: 10,
    alignItems: 'center'
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 12
  },
  nextIndicator: {
    color: '#ade8f4',
    textAlign: 'center',
    marginBottom: 8,
    fontSize: 12
  },
  resultBox: {
    marginTop: 12,
    backgroundColor: '#023047',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#4cc9f0',
    padding: 12,
    width: '100%'
  },
  resultLabel: {
    color: '#ade8f4',
    marginBottom: 6,
    fontWeight: 'bold'
  },
  resultText: {
    color: '#fff',
    fontSize: 16,
    marginBottom: 6
  },
  poolSize: {
    color: '#ccc',
    fontSize: 12
  }
});


