import React, { useMemo, useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Switch } from 'react-native';
import { top30UEFAClubs } from '../../../data/top30UEFAClubs';
import { top10UefaAssociations } from '../../../data/top10UEFANationalAssociations';

type SourceMode = 'clubs' | 'nations' | 'mixed';

interface CombinedTeamWheelProps {
  initialMode?: SourceMode;
  onTeamSelected?: (label: string) => void;
  teamFor?: 'A' | 'B';
}

/**
 * CombinedTeamWheel spins to randomly select either a club or a national association
 * depending on the selected mode (clubs / nations / mixed).
 */
const CombinedTeamWheel = ({ initialMode = 'mixed', onTeamSelected, teamFor }: CombinedTeamWheelProps) => {
  const [mode, setMode] = useState<SourceMode>(initialMode);
  const [lastPick, setLastPick] = useState<string | null>(null);
  const [lastPickSide, setLastPickSide] = useState<'A' | 'B' | null>(null);
  const [nextSide, setNextSide] = useState<'A' | 'B'>('A');
  const [isSpinning, setIsSpinning] = useState(false);
  const [includeAnyNation, setIncludeAnyNation] = useState(true);
  const spinValue = useRef(new Animated.Value(0)).current;

  const entries = useMemo(() => {
    const clubNames = top30UEFAClubs.map(c => `🏟️ ${c.name} (${c.league})`);
    const nationNamesRaw = top10UefaAssociations.map(a => (a.name === 'Any' ? '🌍 Any Association' : `🌐 ${a.name}`));
    const nationNames = includeAnyNation ? nationNamesRaw : nationNamesRaw.filter(n => !n.includes('Any'));

    if (mode === 'clubs') return clubNames;
    if (mode === 'nations') return nationNames;
    return [...clubNames, ...nationNames];
  }, [mode, includeAnyNation]);

  const spin = () => {
    if (isSpinning || entries.length === 0) return;
    setIsSpinning(true);

    const spins = 5 + Math.random() * 5;
    Animated.timing(spinValue, {
      toValue: spins,
      duration: 2000,
      useNativeDriver: true
    }).start(() => {
      setIsSpinning(false);
      // Pick random entry
      const pick = entries[Math.floor(Math.random() * entries.length)];
      setLastPick(pick);
      setLastPickSide(teamFor || nextSide);
      onTeamSelected && onTeamSelected(pick);
      if (!teamFor) {
        setNextSide(prev => (prev === 'A' ? 'B' : 'A'));
      }
      // reset spin value to avoid overflow
      spinValue.setValue(0);
    });
  };

  const rotation = spinValue.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {teamFor ? `🎡 Team ${teamFor} Wheel` : '🎡 Club & National Wheel'}
      </Text>

      {!teamFor && <Text style={styles.nextIndicator}>Next spin assigns: Team {nextSide}</Text>}

      <View style={styles.modeRow}>
        <TouchableOpacity
          onPress={() => setMode('clubs')}
          style={[styles.modeBtn, mode === 'clubs' && styles.modeBtnActive]}
        >
          <Text style={styles.modeText}>Clubs</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setMode('nations')}
          style={[styles.modeBtn, mode === 'nations' && styles.modeBtnActive]}
        >
          <Text style={styles.modeText}>Nations</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setMode('mixed')}
          style={[styles.modeBtn, mode === 'mixed' && styles.modeBtnActive]}
        >
          <Text style={styles.modeText}>Mixed</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.optionRow}>
        <Text style={styles.optionLabel}>Include Any (Nation)</Text>
        <Switch value={includeAnyNation} onValueChange={setIncludeAnyNation} />
      </View>

      <View style={styles.wheelContainer}>
        <Animated.View style={[styles.wheel, { transform: [{ rotate: rotation }] }]}>
          <View style={styles.wheelInner}>
            <Text style={styles.wheelText}>SPIN</Text>
          </View>
        </Animated.View>
        <View style={styles.pointer} />
      </View>

      <TouchableOpacity style={[styles.spinBtn, isSpinning && styles.spinBtnDisabled]} onPress={spin} disabled={isSpinning || entries.length === 0}>
        <Text style={styles.spinText}>{isSpinning ? 'Spinning...' : '🎲 Spin'}</Text>
      </TouchableOpacity>

      {lastPick && (
        <View style={styles.resultBox}>
          <Text style={styles.resultLabel}>Selected (Team {teamFor || lastPickSide}):</Text>
          <Text style={styles.resultText}>{lastPick}</Text>
          <Text style={styles.poolSize}>Pool size: {entries.length}</Text>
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
    marginBottom: 10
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
  modeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12
  },
  modeBtn: {
    flex: 1,
    marginHorizontal: 4,
    backgroundColor: '#023047',
    borderWidth: 1,
    borderColor: '#4cc9f0',
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center'
  },
  modeBtnActive: {
    backgroundColor: 'rgba(76, 201, 240, 0.2)',
    borderColor: '#ffc107'
  },
  modeText: {
    color: '#fff',
    fontWeight: 'bold'
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12
  },
  optionLabel: {
    color: '#ade8f4',
    fontSize: 14
  },
  wheelContainer: {
    alignItems: 'center',
    marginVertical: 10
  },
  wheel: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '#4cc9f0',
    borderWidth: 8,
    borderColor: '#ffc107',
    justifyContent: 'center',
    alignItems: 'center'
  },
  wheelInner: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#023047',
    justifyContent: 'center',
    alignItems: 'center'
  },
  wheelText: {
    color: '#ffc107',
    fontWeight: 'bold',
    fontSize: 18
  },
  pointer: {
    position: 'absolute',
    top: -10,
    width: 0,
    height: 0,
    borderLeftWidth: 12,
    borderRightWidth: 12,
    borderBottomWidth: 24,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#f72585'
  },
  spinBtn: {
    backgroundColor: '#06d6a0',
    borderRadius: 8,
    alignItems: 'center',
    paddingVertical: 10,
    marginTop: 8
  },
  spinBtnDisabled: {
    backgroundColor: '#666'
  },
  spinText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16
  },
  resultBox: {
    marginTop: 12,
    backgroundColor: '#023047',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#4cc9f0',
    padding: 12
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
  },
  respinButton: {
    backgroundColor: '#ffc107',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginTop: 10,
    alignItems: 'center'
  },
  respinButtonText: {
    color: '#023047',
    fontWeight: 'bold',
    fontSize: 14
  }
});


