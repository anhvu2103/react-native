// @ts-nocheck
import React, { useMemo, useState, useCallback } from 'react';
import { View, Alert } from 'react-native';
import { Box, Button, ButtonText, Text } from '@gluestack-ui/themed';
import Svg, { G, Path, Text as SvgText } from 'react-native-svg';
import Animated, { useSharedValue, useAnimatedStyle, withDecay, withTiming, runOnJS } from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { top30UEFAClubs } from '../../../data/top30UEFAClubs';
import { top10UefaAssociations } from '../../../data/top10UEFANationalAssociations';

type SourceMode = 'clubs' | 'nations' | 'mixed';

interface SpinWheelProps {
    /** Labels to render as wheel segments - optional if using teamMode */
    items?: string[];
    /** Called after the wheel settles on a segment */
    onSelect?: (label: string, index: number) => void;
    /** Called when team is selected (used with teamMode) */
    onTeamSelected?: (label: string) => void;
    /** Circle size in pixels */
    size?: number;
    /** Enable team mode (clubs/nations/mixed) */
    teamMode?: boolean;
    /** Initial mode for team selection */
    initialMode?: SourceMode;
    /** Whether to include "Any" nation option */
    includeAnyNation?: boolean;
    /** Team assignment (A or B) */
    teamFor?: 'A' | 'B';
}

/**
 * SpinWheel renders a performant spinning wheel using Reanimated + Gesture Handler.
 * - Fling gesture spins with inertia (withDecay)
 * - Programmatic spin via button
 * - Snaps to nearest segment and emits the selected label
 * - Supports team mode with clubs/nations/mixed selection
 */
const SpinWheel: React.FC<SpinWheelProps> = ({
    items,
    onSelect,
    onTeamSelected,
    size = 320,
    teamMode = false,
    initialMode = 'mixed',
    includeAnyNation = true,
    teamFor,
}) => {
    const [mode, setMode] = useState<SourceMode>(initialMode);
    const [shuffledItems, setShuffledItems] = useState<string[]>([]);
    const [shuffleKey, setShuffleKey] = useState(0); // Key to force re-shuffle

    // Generate team entries if teamMode is enabled - clean names without emojis
    const teamEntries = useMemo(() => {
        if (!teamMode) return [];
        const clubNames = top30UEFAClubs.map(c => c.name);
        const nationNamesRaw = top10UefaAssociations
            .filter(a => includeAnyNation || (a.name !== 'Any' && a.name !== 'Pick your favorite national team'))
            .map(a => a.name === 'Any' || a.name === 'Pick your favorite national team' ? 'Any Association' : a.name);
        const nationNames = nationNamesRaw;

        if (mode === 'clubs') return clubNames;
        if (mode === 'nations') return nationNames;
        return [...clubNames, ...nationNames];
    }, [teamMode, mode, includeAnyNation]);

    // Shuffle function using Fisher-Yates algorithm
    const shuffleArray = useCallback((array: string[]): string[] => {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }, []);

    // Initialize rotation early so it can be used in useEffect
    const rotation = useSharedValue(0);

    // Initialize or reshuffle items when source changes
    React.useEffect(() => {
        const sourceItems = teamMode ? teamEntries : (items || []);
        if (sourceItems.length > 0) {
            setShuffledItems(shuffleArray(sourceItems));
            // Reset rotation when items change
            rotation.value = 0;
        }
    }, [teamMode, teamEntries, items, shuffleKey, shuffleArray, rotation]);

    // Use shuffled items for the wheel
    const wheelItems = shuffledItems.length > 0 ? shuffledItems : (teamMode ? teamEntries : (items || []));

    const radius = size / 2;
    const segmentAngle = 360 / Math.max(1, wheelItems.length);

    // Helper function to convert degrees to radians
    const toRad = (deg: number) => (deg * Math.PI) / 180;

    // Generate distinct colors for segments
    const getSegmentColor = (index: number, total: number): string => {
        const hue = (index * 360) / total;
        const saturation = 60 + (index % 3) * 10; // Vary saturation
        const lightness = 45 + (index % 4) * 8; // Vary lightness
        return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
    };

    const segments = useMemo(() => {
        const r = radius;
        const centerRadius = 50; // Inner radius for center button
        return wheelItems.map((label, i) => {
            const start = toRad(i * segmentAngle - 90);
            const end = toRad((i + 1) * segmentAngle - 90);
            // Outer edge points
            const x1 = r + r * Math.cos(start);
            const y1 = r + r * Math.sin(start);
            const x2 = r + r * Math.cos(end);
            const y2 = r + r * Math.sin(end);
            // Inner edge points (for center button space)
            const x1Inner = r + centerRadius * Math.cos(start);
            const y1Inner = r + centerRadius * Math.sin(start);
            const x2Inner = r + centerRadius * Math.cos(end);
            const y2Inner = r + centerRadius * Math.sin(end);
            const largeArc = segmentAngle > 180 ? 1 : 0;
            // Create path from inner to outer arc
            const d = `M ${x1Inner} ${y1Inner} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} L ${x2Inner} ${y2Inner} A ${centerRadius} ${centerRadius} 0 ${largeArc} 0 ${x1Inner} ${y1Inner} Z`;
            const labelAngle = (i + 0.5) * segmentAngle;
            const textRadius = r * 0.75; // Position text at 75% of radius
            return { d, label, labelAngle, textRadius, color: getSegmentColor(i, wheelItems.length) };
        });
    }, [wheelItems, radius, segmentAngle]);

    /**
     * Show alert with selected team name
     * This function is wrapped in useCallback to maintain a stable reference for runOnJS
     */
    const showSelectedTeamAlert = useCallback((teamName: string) => {
        console.log('Showing alert for team:', teamName);
        Alert.alert(
            'Team Selected! 🎉',
            `The selected team is:\n\n${teamName}`,
            [{ text: 'OK', style: 'default' }]
        );
    }, []);

    const computeIndex = (degValue: number) => {
        'worklet';
        // Pointer is fixed at the bottom (90 degrees from center)
        // Segments start at -90 degrees (top)
        // Segment i center angle (before rotation): (i + 0.5) * segmentAngle - 90
        // After rotation by degValue: (i + 0.5) * segmentAngle - 90 + degValue
        // For pointer at 90: (i + 0.5) * segmentAngle - 90 + degValue = 90
        // Solving: (i + 0.5) * segmentAngle = 180 - degValue
        // i = (180 - degValue) / segmentAngle - 0.5

        // Normalize rotation to 0-360
        const normalizedRotation = ((degValue % 360) + 360) % 360;

        // Calculate the segment center angle that should be at pointer (90 degrees) after rotation
        // segmentCenterBeforeRotation + rotation = 90
        // segmentCenterBeforeRotation = 90 - rotation
        // But segments are measured from -90, so: segmentCenterBeforeRotation = (i + 0.5) * segmentAngle - 90
        // Therefore: (i + 0.5) * segmentAngle - 90 = 90 - rotation
        // (i + 0.5) * segmentAngle = 180 - rotation
        // i = (180 - rotation) / segmentAngle - 0.5

        const idxFloat = (180 - normalizedRotation) / segmentAngle - 0.5;
        let idx = Math.round(idxFloat);

        // Handle wrap-around
        while (idx < 0) idx += wheelItems.length;
        while (idx >= wheelItems.length) idx -= wheelItems.length;

        return idx;
    };

    const finishAndSnap = () => {
        'worklet';
        const idx = computeIndex(rotation.value);
        const targetAngle = ((180 - rotation.value) % 360 + 360) % 360;
        console.log('Finish and snap - rotation:', rotation.value, 'targetAngle:', targetAngle, 'computed index:', idx);
        console.log('Segment angle:', segmentAngle, 'Total segments:', wheelItems.length);

        if (wheelItems.length > 0 && idx >= 0 && idx < wheelItems.length) {
            const selectedLabel = wheelItems[idx];
            console.log('Selected label:', selectedLabel, 'at index:', idx);

            // Show alert with selected team name - using runOnJS to bridge from worklet to JS thread
            runOnJS(showSelectedTeamAlert)(selectedLabel);

            if (teamMode && onTeamSelected) {
                runOnJS(onTeamSelected)(selectedLabel);
            } else if (onSelect) {
                runOnJS(onSelect)(selectedLabel, idx);
            }

            // Snap to nearest segment after showing alert
            const snapRotation = Math.round(rotation.value / segmentAngle) * segmentAngle;
            rotation.value = withTiming(snapRotation, { duration: 300 });
        }
    };

    // Use a Pan gesture so we can accept any flick direction and use velocity
    const pan = Gesture.Pan()
        .onEnd(e => {
            const speed = Math.min(6000, Math.hypot(e.velocityX, e.velocityY));
            const direction = e.velocityX >= 0 ? 1 : -1;
            const vel = direction * speed;
            rotation.value = withDecay(
                {
                    velocity: vel,
                    clamp: [-1e12, 1e12],
                    deceleration: 0.998
                },
                (finished) => {
                    'worklet';
                    if (finished) {
                        finishAndSnap();
                    }
                }
            );
        });

    const spin = () => {
        const extra = 1440 + Math.random() * 720; // 4–6 extra spins
        rotation.value = withTiming(
            rotation.value + extra,
            { duration: 2200 },
            (finished) => {
                'worklet';
                if (finished) {
                    finishAndSnap();
                }
            }
        );
    };

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ rotate: `${rotation.value}deg` }]
    }));

    if (wheelItems.length === 0) {
        return (
            <Box alignItems="center" justifyContent="center" padding="$5">
                <Text color="#cccccc" fontSize="$md">
                    {teamMode ? 'No teams available' : 'Add some items to spin'}
                </Text>
            </Box>
        );
    }

    /**
     * Handle shuffle button press - randomizes the team order
     */
    const handleShuffle = useCallback(() => {
        const sourceItems = teamMode ? teamEntries : (items || []);
        if (sourceItems.length > 0) {
            setShuffledItems(shuffleArray(sourceItems));
            setShuffleKey(prev => prev + 1);
            // Reset rotation when shuffling
            rotation.value = 0;
        }
    }, [teamMode, teamEntries, items, shuffleArray, rotation]);

    return (
        <Box alignItems="center" position="relative">
            {/* Shuffle Button - Top Left Corner */}

            {teamMode && (
                <Box flexDirection="row" gap="$2" marginBottom="$4">
                    <Button
                        size="sm"
                        variant={mode === 'clubs' ? 'solid' : 'outline'}
                        onPress={() => setMode('clubs')}
                        bgColor={mode === 'clubs' ? '$blue400' : 'transparent'}
                        borderColor="$blue400"
                    >
                        <ButtonText fontSize="$xs">Clubs</ButtonText>
                    </Button>
                    <Button
                        size="sm"
                        variant={mode === 'nations' ? 'solid' : 'outline'}
                        onPress={() => setMode('nations')}
                        bgColor={mode === 'nations' ? '$blue400' : 'transparent'}
                        borderColor="$blue400"
                    >
                        <ButtonText fontSize="$xs">Nations</ButtonText>
                    </Button>
                    <Button
                        size="sm"
                        variant={mode === 'mixed' ? 'solid' : 'outline'}
                        onPress={() => setMode('mixed')}
                        bgColor={mode === 'mixed' ? '$blue400' : 'transparent'}
                        borderColor="$blue400"
                    >
                        <ButtonText fontSize="$xs">Mixed</ButtonText>
                    </Button>
                    <Button
                        // position="absolute"
                        // top={-40}
                        // left={0}
                        size="sm"
                        // borderRadius="$md"
                        bgColor="$purple500"
                        onPress={handleShuffle}
                        // zIndex={10}
                    >
                        <ButtonText fontSize="$xs" fontWeight="$bold">
                            🔀 Shuffle
                        </ButtonText>
                    </Button>
                </Box>
            )}
            {/* Wheel container with relative positioning */}
            <View style={{ position: 'relative', width: size, height: size, marginBottom: 20 }}>
                {/* Pointer at the top */}
                <View
                    style={{
                        position: 'absolute',
                        bottom: -20,
                        left: radius - 14,
                        width: 0,
                        height: 0,
                        borderLeftWidth: 14,
                        borderRightWidth: 14,
                        borderBottomWidth: 28,
                        borderLeftColor: 'transparent',
                        borderRightColor: 'transparent',
                        borderBottomColor: '#fff',
                        zIndex: 10,
                    }}
                />
                <GestureDetector gesture={pan}>
                    <Animated.View style={[{ width: size, height: size, position: 'absolute' }, animatedStyle]}>
                        <Svg width={size} height={size}>
                            <G>
                                {segments.map((s, i) => {
                                    const labelAngleRad = toRad(s.labelAngle - 90);
                                    const textX = radius + s.textRadius * Math.cos(labelAngleRad);
                                    const textY = radius + s.textRadius * Math.sin(labelAngleRad);
                                    const fontSize = Math.max(9, Math.min(13, size / wheelItems.length * 0.8));
                                    return (
                                        <G key={`${s.label}-${i}`}>
                                            <Path d={s.d} fill={s.color} stroke="#000" strokeWidth={1} />
                                            <SvgText
                                                x={textX}
                                                y={textY}
                                                fill="#fff"
                                                fontSize={fontSize}
                                                textAnchor="middle"
                                                dominantBaseline="middle"
                                                fontWeight="bold"
                                                transform={`rotate(${s.labelAngle - 90}, ${textX}, ${textY})`}
                                            >
                                                {s.label.length > 18 ? s.label.substring(0, 18) + '...' : s.label}
                                            </SvgText>
                                        </G>
                                    );
                                })}
                            </G>
                        </Svg>
                    </Animated.View>
                </GestureDetector>

                {/* Central Spin Button */}
                <View
                    style={{
                        position: 'absolute',
                        left: radius - 40,
                        top: radius - 40,
                        width: 80,
                        height: 80,
                        borderRadius: 40,
                        backgroundColor: '#000',
                        justifyContent: 'center',
                        alignItems: 'center',
                        zIndex: 5,
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: 0.3,
                        shadowRadius: 4,
                        elevation: 5,
                    }}
                >
                    <Button
                        onPress={spin}
                        width="100%"
                        height="100%"
                        borderRadius={40}
                        bgColor="transparent"
                        padding={0}
                    >
                        <ButtonText color="#fff" fontWeight="bold" fontSize={16}>
                            Spin
                        </ButtonText>
                    </Button>
                </View>
            </View>
        </Box>
    );
};

export default SpinWheel;


