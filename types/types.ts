export interface Planet {
    name: string;
    rotation_period: string;
    orbital_period: string;
    diameter: string;
    climate: string;
    gravity: string;
    terrain: string;
    surface_water: string;
    population: string;
    residents: string[];
    films: string[];
    created: string;
    edited: string;
    url: string;
}

export interface PlanetsResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: Planet[];
}

/**
 * Navigation parameter types for stack navigator
 * Defines the structure of navigation params for each screen
 */
export type RootStackParamList = {
    Home: undefined;
    List: undefined;
    Settings: undefined;
    Gaming: undefined;
    PesEFootball: undefined;
    Card: undefined;
    Solitaire: undefined;
    Poker: undefined;
    Blackjack: undefined;
    GoFish: undefined;
    GinGummy: undefined;
    Billiard: undefined;
};

/**
 * Match score row structure
 * First element is the match label (e.g., "Match 1")
 * Subsequent elements are scores for each player
 */
export type MatchScore = [string, ...number[]];

/**
 * Player interface for card games
 * Tracks player information and their scores across multiple matches
 */
export type Player = {
    name: string;
    id: number;
    score: number[];
}
