// Team Information
export interface TeamInfo {
    name: string;
    shortname: string;
    img: string;
  }
  
  // Score Information
  export interface Score {
    r: number;        // Runs
    w: number;        // Wickets
    o: number;        // Overs
    inning: string;   // Inning name
  }
  
  // Match Interface
  export interface Match {
    _id?: string;
    matchId: string;
    name: string;
    matchType: 'test' | 'odi' | 't20' | string;
    status: string;
    venue: string;
    date: string;
    dateTimeGMT: string;
    teams: string[];
    teamInfo: TeamInfo[];
    score: Score[];
    seriesId?: string;
    seriesName?: string;
    matchEnded: boolean;
    matchStarted: boolean;
  }
  
  // Series Interface
  export interface Series {
    _id?: string;
    seriesId: string;
    name: string;
    startDate: string;
    endDate: string;
    odi: number;
    t20: number;
    test: number;
    squads: number;
    matches: number;
  }
  
  // API Response Interfaces
  export interface ApiResponse<T> {
    success: boolean;
    data: T;
    source?: string;
    message?: string;
    count?: number;
  }
  
  // Team Details Interface
  export interface TeamDetails {
    teamInfo: TeamInfo;
    recentMatches: Match[];
  }
  
  // Player Interface (optional - for future use)
  export interface Player {
    playerId: string;
    name: string;
    country: string;
    playerImg?: string;
    stats?: any;
  }