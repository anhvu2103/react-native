import { useReducer, useCallback } from 'react';
import { Alert } from 'react-native';
import { MatchRecord } from '../screens/gaming/components/H2HStats';
import { ClubTeam } from '../data/top30UEFAClubs';

/**
 * Player interface for PES/eFootball game
 */
export interface Player {
  name: string;
  id: number;
}

/**
 * State interface for PES/eFootball game
 * Manages players, teams, match results, and statistics
 */
interface PesPlayState {
  players: Player[];
  currentTeams: { teamA: Player[]; teamB: Player[] } | null;
  selectedClubTeam: ClubTeam | null;
  wheelTeamA: string | null;
  wheelTeamB: string | null;
  h2hStats: {
    teamAWins: number;
    teamBWins: number;
    draws: number;
  };
  currentMatchResult: 'A' | 'B' | 'draw' | null;
  matchHistory: MatchRecord[];
}

/**
 * Action types for PES/eFootball game reducer
 */
type PesPlayAction =
  | { type: 'SET_PLAYERS'; payload: Player[] }
  | { type: 'SET_TEAMS_GENERATED'; payload: { teamA: Player[]; teamB: Player[] } }
  | { type: 'SET_SELECTED_CLUB_TEAM'; payload: ClubTeam | null }
  | { type: 'SET_WHEEL_TEAM_A'; payload: string | null }
  | { type: 'SET_WHEEL_TEAM_B'; payload: string | null }
  | { type: 'SET_MATCH_RESULT'; payload: 'A' | 'B' | 'draw' }
  | { type: 'RESET_H2H' };

/**
 * Initial state for PES/eFootball game
 */
const initialState: PesPlayState = {
  players: [],
  currentTeams: null,
  selectedClubTeam: null,
  wheelTeamA: null,
  wheelTeamB: null,
  h2hStats: {
    teamAWins: 0,
    teamBWins: 0,
    draws: 0,
  },
  currentMatchResult: null,
  matchHistory: [],
};

/**
 * Reducer function for PES/eFootball game state management
 * Handles all state updates based on action types
 * @param state - Current state
 * @param action - Action to perform
 * @returns Updated state
 */
function pesPlayReducer(state: PesPlayState, action: PesPlayAction): PesPlayState {
  switch (action.type) {
    case 'SET_PLAYERS':
      return {
        ...state,
        players: action.payload,
      };
    case 'SET_TEAMS_GENERATED':
      return {
        ...state,
        currentTeams: action.payload,
        currentMatchResult: null, // Reset match result when teams change
      };
    case 'SET_SELECTED_CLUB_TEAM':
      return {
        ...state,
        selectedClubTeam: action.payload,
      };
    case 'SET_WHEEL_TEAM_A':
      return {
        ...state,
        wheelTeamA: action.payload,
      };
    case 'SET_WHEEL_TEAM_B':
      return {
        ...state,
        wheelTeamB: action.payload,
      };
    case 'SET_MATCH_RESULT':
      const updatedH2hStats = { ...state.h2hStats };
      if (action.payload === 'A') {
        updatedH2hStats.teamAWins += 1;
      } else if (action.payload === 'B') {
        updatedH2hStats.teamBWins += 1;
      } else {
        updatedH2hStats.draws += 1;
      }

      const matchRecord: MatchRecord = {
        id: Date.now(),
        teamAName: state.wheelTeamA || '',
        teamBName: state.wheelTeamB || '',
        result: action.payload,
        timestamp: Date.now(),
      };

      return {
        ...state,
        currentMatchResult: action.payload,
        h2hStats: updatedH2hStats,
        matchHistory: [matchRecord, ...state.matchHistory],
      };
    case 'RESET_H2H':
      return {
        ...state,
        h2hStats: {
          teamAWins: 0,
          teamBWins: 0,
          draws: 0,
        },
        currentMatchResult: null,
        matchHistory: [],
      };
    default:
      return state;
  }
}

/**
 * Custom hook for managing PES/eFootball game state and logic
 * Provides state management and handler functions for the game
 * @returns State and handler functions for PES/eFootball game
 */
export function usePesPlay() {
  const [state, dispatch] = useReducer(pesPlayReducer, initialState);

  /**
   * Handle team generation from the spinning wheel
   * @param teamA - Players assigned to Team A
   * @param teamB - Players assigned to Team B
   */
  const handleTeamsGenerated = useCallback((teamA: Player[], teamB: Player[]) => {
    dispatch({ type: 'SET_TEAMS_GENERATED', payload: { teamA, teamB } });
  }, []);

  /**
   * Handle winning team selection
   * Validates that both teams are selected before recording result
   * @param winner - 'A', 'B', or 'draw'
   */
  const handleMatchResult = useCallback((winner: 'A' | 'B' | 'draw') => {
    if (!state.wheelTeamA || !state.wheelTeamB) {
      Alert.alert('Error', 'Please select teams for both Team A and Team B first.');
      return;
    }

    dispatch({ type: 'SET_MATCH_RESULT', payload: winner });

    const winnerName = winner === 'A' ? state.wheelTeamA : winner === 'B' ? state.wheelTeamB : 'Draw';
    Alert.alert(
      'Match Result Recorded! 🎉',
      `${winner === 'draw' ? 'The match ended in a draw!' : `${winnerName} won the match!`}`
    );
  }, [state.wheelTeamA, state.wheelTeamB]);

  /**
   * Handle reset H2H statistics
   */
  const handleResetH2H = useCallback(() => {
    dispatch({ type: 'RESET_H2H' });
  }, []);

  /**
   * Set players list
   * @param players - Array of players
   */
  const setPlayers = useCallback((players: Player[]) => {
    dispatch({ type: 'SET_PLAYERS', payload: players });
  }, []);

  /**
   * Set selected club team
   * @param clubTeam - Selected club team or null
   */
  const setSelectedClubTeam = useCallback((clubTeam: ClubTeam | null) => {
    dispatch({ type: 'SET_SELECTED_CLUB_TEAM', payload: clubTeam });
  }, []);

  /**
   * Set wheel team A
   * @param teamName - Team name or null
   */
  const setWheelTeamA = useCallback((teamName: string | null) => {
    dispatch({ type: 'SET_WHEEL_TEAM_A', payload: teamName });
  }, []);

  /**
   * Set wheel team B
   * @param teamName - Team name or null
   */
  const setWheelTeamB = useCallback((teamName: string | null) => {
    dispatch({ type: 'SET_WHEEL_TEAM_B', payload: teamName });
  }, []);

  return {
    // State
    players: state.players,
    currentTeams: state.currentTeams,
    selectedClubTeam: state.selectedClubTeam,
    wheelTeamA: state.wheelTeamA,
    wheelTeamB: state.wheelTeamB,
    h2hStats: state.h2hStats,
    currentMatchResult: state.currentMatchResult,
    matchHistory: state.matchHistory,
    // Handlers
    setPlayers,
    handleTeamsGenerated,
    setSelectedClubTeam,
    setWheelTeamA,
    setWheelTeamB,
    handleMatchResult,
    handleResetH2H,
  };
}

