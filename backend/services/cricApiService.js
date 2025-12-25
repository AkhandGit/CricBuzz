// services/cricApiService.js
import axios from 'axios';

const getApiKey = () => process.env.CRICAPI_KEY;

const BASE_URL = process.env.CRICAPI_BASE_URL || 'https://api.cricapi.com/v1';

// Helper function to make API calls
const makeApiCall = async (endpoint, params = {}) => {
  try {
    const response = await axios.get(`${BASE_URL}${endpoint}`, {
      params: {
        apikey: getApiKey(),
        ...params
      }
    });
    return response.data;
  } catch (error) {
    console.error(`CricAPI Error (${endpoint}):`, error.message);
    throw new Error(`Failed to fetch data from CricAPI: ${error.message}`);
  }
};

// Get current matches (live, upcoming, recent)
const getCurrentMatches = async () => {
  return await makeApiCall('/currentMatches');
};

// Get match details by ID
const getMatchInfo = async (matchId) => {
  return await makeApiCall('/match_info', { id: matchId });
};

// Get match scorecard
const getMatchScorecard = async (matchId) => {
  return await makeApiCall('/match_scorecard', { id: matchId });
};

// Get series list
const getSeriesList = async () => {
  return await makeApiCall('/series');
};

// Get series info by ID
const getSeriesInfo = async (seriesId) => {
  return await makeApiCall('/series_info', { id: seriesId });
};

// Get player info
const getPlayerInfo = async (playerId) => {
  return await makeApiCall('/players_info', { id: playerId });
};

export {
  getCurrentMatches,
  getMatchInfo,
  getMatchScorecard,
  getSeriesList,
  getSeriesInfo,
  getPlayerInfo
};