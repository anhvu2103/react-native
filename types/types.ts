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
};

export type Player = {
    name: string;
    id: number;
    score: number[];
}
