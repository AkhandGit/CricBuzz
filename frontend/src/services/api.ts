import axios from 'axios';
import type { Match, Series, ApiResponse, TeamInfo, TeamDetails } from '../types';


const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const matchApi = {

  getCurrentMatches: async (): Promise<ApiResponse<Match[]>> => {
    const response = await api.get<ApiResponse<Match[]>>('/matches/current');
    return response.data;
  },

  getMatchDetails: async (matchId: string): Promise<ApiResponse<Match>> => {
    const response = await api.get<ApiResponse<Match>>(`/matches/${matchId}`);
    return response.data;
  },

  getMatchScorecard: async (matchId: string): Promise<ApiResponse<any>> => {
    const response = await api.get<ApiResponse<any>>(`/matches/${matchId}/scorecard`);
    return response.data;
  },
};

export const seriesApi = {

  getAllSeries: async (): Promise<ApiResponse<Series[]>> => {
    const response = await api.get<ApiResponse<Series[]>>('/series');
    return response.data;
  },

  getSeriesDetails: async (seriesId: string): Promise<ApiResponse<any>> => {
    const response = await api.get<ApiResponse<any>>(`/series/${seriesId}`);
    return response.data;
  },
};

export const teamApi = {

  getAllTeams: async (): Promise<ApiResponse<TeamInfo[]>> => {
    const response = await api.get<ApiResponse<TeamInfo[]>>('/teams');
    return response.data;
  },

  getTeamDetails: async (teamName: string): Promise<ApiResponse<TeamDetails>> => {
    const response = await api.get<ApiResponse<TeamDetails>>(`/teams/${teamName}`);
    return response.data;
  },
};

export const playerApi = {

  getPlayerInfo: async (playerId: string): Promise<ApiResponse<any>> => {
    const response = await api.get<ApiResponse<any>>(`/players/${playerId}`);
    return response.data;
  },
};

export default api;