// Top 30 UEFA Club Teams (2024/25 Season)
// Based on UEFA club coefficients ranking system
// Source: https://www.uefa.com/nationalassociations/uefarankings/club/?year=2026

export interface ClubTeam {
  id: number;
  name: string;
  country: string;
  coefficient: number;
  league: string;
}

export const top30UEFAClubs: ClubTeam[] = [
  // Top 10 - Elite Champions League Teams
  {
    id: 0,
    name: 'Pick your favorite club',
    country: 'Any',
    coefficient: 0.000,
    league: 'Any'
  },
  {
    id: 1,
    name: "Real Madrid",
    country: "Spain",
    coefficient: 118.000,
    league: "La Liga"
  },
  {
    id: 2,
    name: "Manchester City",
    country: "England",
    coefficient: 115.000,
    league: "Premier League"
  },
  {
    id: 3,
    name: "Bayern Munich",
    country: "Germany",
    coefficient: 110.000,
    league: "Bundesliga"
  },
  {
    id: 4,
    name: "Paris Saint-Germain",
    country: "France",
    coefficient: 108.000,
    league: "Ligue 1"
  },
  {
    id: 5,
    name: "Liverpool",
    country: "England",
    coefficient: 105.000,
    league: "Premier League"
  },
  {
    id: 6,
    name: "Barcelona",
    country: "Spain",
    coefficient: 102.000,
    league: "La Liga"
  },
  {
    id: 7,
    name: "Arsenal",
    country: "England",
    coefficient: 98.000,
    league: "Premier League"
  },
  {
    id: 8,
    name: "Chelsea",
    country: "England",
    coefficient: 95.000,
    league: "Premier League"
  },
  {
    id: 9,
    name: "Inter Milan",
    country: "Italy",
    coefficient: 92.000,
    league: "Serie A"
  },
  {
    id: 10,
    name: "AC Milan",
    country: "Italy",
    coefficient: 89.000,
    league: "Serie A"
  },

  // 11-20 - Strong Champions League/Europa League Teams
  {
    id: 11,
    name: "Atletico Madrid",
    country: "Spain",
    coefficient: 86.000,
    league: "La Liga"
  },
  {
    id: 12,
    name: "Borussia Dortmund",
    country: "Germany",
    coefficient: 83.000,
    league: "Bundesliga"
  },
  {
    id: 13,
    name: "Juventus",
    country: "Italy",
    coefficient: 80.000,
    league: "Serie A"
  },
  {
    id: 14,
    name: "Napoli",
    country: "Italy",
    coefficient: 77.000,
    league: "Serie A"
  },
  {
    id: 15,
    name: "Manchester United",
    country: "England",
    coefficient: 74.000,
    league: "Premier League"
  },
  {
    id: 16,
    name: "Tottenham Hotspur",
    country: "England",
    coefficient: 71.000,
    league: "Premier League"
  },
  {
    id: 17,
    name: "RB Leipzig",
    country: "Germany",
    coefficient: 68.000,
    league: "Bundesliga"
  },
  {
    id: 18,
    name: "Sevilla",
    country: "Spain",
    coefficient: 65.000,
    league: "La Liga"
  },
  {
    id: 19,
    name: "Roma",
    country: "Italy",
    coefficient: 62.000,
    league: "Serie A"
  },
  {
    id: 20,
    name: "Lazio",
    country: "Italy",
    coefficient: 59.000,
    league: "Serie A"
  },

  // 21-30 - Competitive Teams
  {
    id: 21,
    name: "Villarreal",
    country: "Spain",
    coefficient: 56.000,
    league: "La Liga"
  },
  {
    id: 22,
    name: "Bayer Leverkusen",
    country: "Germany",
    coefficient: 53.000,
    league: "Bundesliga"
  },
  {
    id: 23,
    name: "Eintracht Frankfurt",
    country: "Germany",
    coefficient: 50.000,
    league: "Bundesliga"
  },
  {
    id: 24,
    name: "Atalanta",
    country: "Italy",
    coefficient: 47.000,
    league: "Serie A"
  },
  {
    id: 25,
    name: "Real Sociedad",
    country: "Spain",
    coefficient: 44.000,
    league: "La Liga"
  },
  {
    id: 26,
    name: "West Ham United",
    country: "England",
    coefficient: 41.000,
    league: "Premier League"
  },
  {
    id: 27,
    name: "Brighton & Hove Albion",
    country: "England",
    coefficient: 38.000,
    league: "Premier League"
  },
  {
    id: 28,
    name: "Newcastle United",
    country: "England",
    coefficient: 35.000,
    league: "Premier League"
  },
  {
    id: 29,
    name: "Fiorentina",
    country: "Italy",
    coefficient: 32.000,
    league: "Serie A"
  },
  {
    id: 30,
    name: "Monaco",
    country: "France",
    coefficient: 29.000,
    league: "Ligue 1"
  }
];

/**
 * Get clubs by country
 * @param country - Country name
 * @returns Array of clubs from that country
 */
export const getClubsByCountry = (country: string): ClubTeam[] => {
  return top30UEFAClubs.filter(club => club.country === country);
};

/**
 * Get clubs by league
 * @param league - League name
 * @returns Array of clubs from that league
 */
export const getClubsByLeague = (league: string): ClubTeam[] => {
  return top30UEFAClubs.filter(club => club.league === league);
};

/**
 * Get clubs within coefficient range
 * @param minCoeff - Minimum coefficient
 * @param maxCoeff - Maximum coefficient
 * @returns Array of clubs within the range
 */
export const getClubsByCoefficientRange = (minCoeff: number, maxCoeff: number): ClubTeam[] => {
  return top30UEFAClubs.filter(club => club.coefficient >= minCoeff && club.coefficient <= maxCoeff);
};

/**
 * Get top N clubs
 * @param count - Number of top clubs to return
 * @returns Array of top N clubs
 */
export const getTopClubs = (count: number): ClubTeam[] => {
  return top30UEFAClubs.slice(0, count);
};

/**
 * Search clubs by name
 * @param searchTerm - Search term
 * @returns Array of clubs matching the search
 */
export const searchClubs = (searchTerm: string): ClubTeam[] => {
  const term = searchTerm.toLowerCase();
  return top30UEFAClubs.filter(club => 
    club.name.toLowerCase().includes(term) ||
    club.country.toLowerCase().includes(term) ||
    club.league.toLowerCase().includes(term)
  );
};

// League statistics
export const leagueStats = {
  "Premier League": top30UEFAClubs.filter(club => club.league === "Premier League").length,
  "La Liga": top30UEFAClubs.filter(club => club.league === "La Liga").length,
  "Serie A": top30UEFAClubs.filter(club => club.league === "Serie A").length,
  "Bundesliga": top30UEFAClubs.filter(club => club.league === "Bundesliga").length,
  "Ligue 1": top30UEFAClubs.filter(club => club.league === "Ligue 1").length
};

// Country statistics
export const countryStats = {
  "England": top30UEFAClubs.filter(club => club.country === "England").length,
  "Spain": top30UEFAClubs.filter(club => club.country === "Spain").length,
  "Italy": top30UEFAClubs.filter(club => club.country === "Italy").length,
  "Germany": top30UEFAClubs.filter(club => club.country === "Germany").length,
  "France": top30UEFAClubs.filter(club => club.country === "France").length
};
