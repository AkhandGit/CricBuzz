import * as cricApiService from '../services/cricApiService.js';
import Match from '../models/Match.js';

const getCurrentMatches = async (req, res) => {
  try {
    
    const data = await cricApiService.getCurrentMatches();
    
    console.log('CricAPI Response:', JSON.stringify(data, null, 2));
    
    
    if (data && data.data && Array.isArray(data.data) && data.data.length > 0) {
      
      
      for (const match of data.data) {
        await Match.findOneAndUpdate(
          { matchId: match.id },
          {
            matchId: match.id,
            name: match.name,
            matchType: match.matchType,
            status: match.status,
            venue: match.venue,
            date: match.date,
            dateTimeGMT: match.dateTimeGMT,
            teams: match.teams,
            teamInfo: match.teamInfo,
            score: match.score,
            seriesId: match.series_id,
            seriesName: match.seriesName,
            matchEnded: match.matchEnded,
            matchStarted: match.matchStarted
          },
          { upsert: true, new: true }
        );
      }

      return res.json({
        success: true,
        data: data.data,
        source: 'api',
        count: data.data.length
      });
    }
    const cachedMatches = await Match.find()
      .sort({ dateTimeGMT: -1 })
      .limit(20);
    
    if (cachedMatches.length > 0) {
      return res.json({
        success: true,
        data: cachedMatches,
        source: 'mongodb',
        message: 'Showing cached matches from database',
        count: cachedMatches.length
      });
    }
    return res.json({
      success: true,
      data: [],
      source: 'none',
      message: 'No matches available. Check back when matches are live.',
      count: 0
    });
    
  } catch (error) {
    console.error('Error fetching current matches:', error);

    try {
      const cachedMatches = await Match.find()
        .sort({ dateTimeGMT: -1 })
        .limit(20);
      
      if (cachedMatches.length > 0) {
        return res.json({
          success: true,
          data: cachedMatches,
          source: 'mongodb',
          message: 'API unavailable. Showing cached matches.',
          count: cachedMatches.length
        });
      }
    } catch (dbError) {
      console.error('MongoDB error:', dbError);
    }
    
    res.status(500).json({
      success: false,
      message: 'Failed to fetch matches',
      error: error.message
    });
  }
};

const getMatchDetails = async (req, res) => {
  try {
    const { id } = req.params;

    // 1️⃣ Always check cache first
    const cachedMatch = await Match.findOne({ matchId: id });

    // 2️⃣ Try API (for live updates)
    try {
      const data = await cricApiService.getMatchInfo(id);

      if (data && data.data) {
        const updatedMatch = await Match.findOneAndUpdate(
          { matchId: id },
          {
            matchId: id,
            name: data.data.name,
            matchType: data.data.matchType,
            status: data.data.status,
            venue: data.data.venue,
            date: data.data.date,
            dateTimeGMT: data.data.dateTimeGMT,
            teams: data.data.teams,
            teamInfo: data.data.teamInfo,
            score: data.data.score,
            seriesId: data.data.series_id,
            seriesName: data.data.seriesName,
            matchEnded: data.data.matchEnded,
            matchStarted: data.data.matchStarted
          },
          { upsert: true, new: true }
        );

        return res.json({
          success: true,
          data: updatedMatch,
          source: 'api'
        });
      }
    } catch (apiError) {
      console.error('CricAPI failed, using cache:', apiError.message);
    }

    // 3️⃣ Fallback to cache (CRITICAL FIX)
    if (cachedMatch) {
      return res.json({
        success: true,
        data: cachedMatch,
        source: 'cache'
      });
    }

    // 4️⃣ Truly not found
    return res.status(404).json({
      success: false,
      message: 'Match not found'
    });

  } catch (error) {
    console.error('Error fetching match details:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch match details',
      error: error.message
    });
  }
};

const getMatchScorecard = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await cricApiService.getMatchScorecard(id);
    
    if (data && data.data) {
      res.json({
        success: true,
        data: data.data
      });
    } else {
      res.status(404).json({
        success: false,
        message: 'Scorecard not found'
      });
    }
  } catch (error) {
    console.error('Error fetching scorecard:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch scorecard',
      error: error.message
    });
  }
};

export {
  getCurrentMatches,
  getMatchDetails,
  getMatchScorecard
};