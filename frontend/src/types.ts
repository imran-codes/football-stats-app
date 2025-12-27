export type Team = {
  id: string | number;
  name: string;
  league: string;
  country: string;
};

export type MatchStatInput = {
  playerId: string;
  matchId: string;
  goals?: number;
  assists?: number;
  minutesPlayed?: number;
};

export type MatchStat = MatchStatInput & {
  id: string;
  createdAt: string;
};

export type Match = {
  id: string;
  homeTeam: string;
  awayTeam: string;
  matchDate?: string | null;
  location?: string | null;
  homeScore?: number | null;
  awayScore?: number | null;
};

export type MatchInput = {
  homeTeam: string;
  awayTeam: string;
  matchDate?: string | null;
  location?: string | null;
  homeScore?: number | null;
  awayScore?: number | null;
};
