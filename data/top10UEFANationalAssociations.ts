// Top 10 UEFA National Associations (reference year 2026)
// Based on UEFA association club coefficient methodology
// Source: https://www.uefa.com/nationalassociations/uefarankings/country/?year=2026

export interface UefaAssociation {
  rank: number;
  name: string;
  code: string; // FIFA/UEFA country code
  coefficient: number; // Five-season association coefficient (to 3 decimals when published)
}

export const top10UefaAssociations: UefaAssociation[] = [
  { rank: 0, name: 'Pick your favorite national team', code: 'ANY', coefficient: 0.000 },
  { rank: 1, name: 'England',    code: 'ENG', coefficient: 108.000 },
  { rank: 2, name: 'Spain',      code: 'ESP', coefficient: 99.000 },
  { rank: 3, name: 'Italy',      code: 'ITA', coefficient: 94.000 },
  { rank: 4, name: 'Germany',    code: 'GER', coefficient: 92.000 },
  { rank: 5, name: 'France',     code: 'FRA', coefficient: 78.000 },
  { rank: 6, name: 'Netherlands',code: 'NED', coefficient: 71.000 },
  { rank: 7, name: 'Portugal',   code: 'POR', coefficient: 68.000 },
  { rank: 8, name: 'Belgium',    code: 'BEL', coefficient: 56.000 },
  { rank: 9, name: 'Türkiye',    code: 'TUR', coefficient: 54.000 },
  { rank:10, name: 'Scotland',   code: 'SCO', coefficient: 49.000 },
];

export const getAssociationByCode = (code: string): UefaAssociation | undefined =>
  top10UefaAssociations.find(a => a.code.toLowerCase() === code.toLowerCase());

export const getTopAssociations = (count: number): UefaAssociation[] =>
  top10UefaAssociations.slice(0, count);


