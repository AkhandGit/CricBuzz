import * as cricApiService from '../services/cricApiService.js';
import Match from '../models/Match.js';

const getAllTeams = async (req, res) => {
  try {

    let teamsData = [];
    
    try {
      const data = await cricApiService.getCurrentMatches();
      
      if (data && data.data && Array.isArray(data.data) && data.data.length > 0) {

        const teamsSet = new Set();
        
        data.data.forEach(match => {
          if (match.teamInfo) {
            match.teamInfo.forEach(team => {
              if (!teamsSet.has(team.shortname)) {
                teamsSet.add(team.shortname);
                teamsData.push({
                  name: team.name,
                  shortname: team.shortname,
                  img: team.img
                });
              }
            });
          }
        });
      }
    } catch (apiError) {
      console.error('API error, trying MongoDB:', apiError.message);
    }
    
    if (teamsData.length === 0) {
      const cachedMatches = await Match.find().limit(50);
      const teamsSet = new Set();
      
      cachedMatches.forEach(match => {
        if (match.teamInfo) {
          match.teamInfo.forEach(team => {
            if (!teamsSet.has(team.shortname)) {
              teamsSet.add(team.shortname);
              teamsData.push({
                name: team.name,
                shortname: team.shortname,
                img: team.img
              });
            }
          });
        }
      });
    }

    if (teamsData.length > 0) {
      return res.json({
        success: true,
        data: teamsData,
        source: teamsData.length > 0 ? 'extracted' : 'none',
        count: teamsData.length
      });
    }
    
    return res.json({
      success: true,
      data: [],
      source: 'none',
      message: 'No teams available. Check back when matches are live.',
      count: 0
    });
    
  } catch (error) {
    console.error('Error fetching teams:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch teams',
      error: error.message
    });
  }
};


const getTeamDetails = async (req, res) => {
  try {
    const { name } = req.params;
    
    
    const recentMatches = await Match.find({
      $or: [
        { teams: { $regex: name, $options: 'i' } },
        { 'teamInfo.shortname': { $regex: name, $options: 'i' } },
        { 'teamInfo.name': { $regex: name, $options: 'i' } }
      ]
    })
    .sort({ dateTimeGMT: -1 })
    .limit(10);

    
    let teamInfo = null;
    
    try {
      const currentData = await cricApiService.getCurrentMatches();
      
      if (currentData && currentData.data) {
        for (const match of currentData.data) {
          if (match.teamInfo) {
            const foundTeam = match.teamInfo.find(
              team => team.shortname.toLowerCase() === name.toLowerCase() ||
                      team.name.toLowerCase().includes(name.toLowerCase())
            );
            if (foundTeam) {
              teamInfo = foundTeam;
              break;
            }
          }
        }
      }
    } catch (apiError) {
      console.error('API error while fetching team info:', apiError.message);
    }
    
    
    if (!teamInfo && recentMatches.length > 0) {
      for (const match of recentMatches) {
        if (match.teamInfo) {
          const foundTeam = match.teamInfo.find(
            team => team.shortname.toLowerCase() === name.toLowerCase() ||
                    team.name.toLowerCase().includes(name.toLowerCase())
          );
          if (foundTeam) {
            teamInfo = foundTeam;
            break;
          }
        }
      }
    }

    
    if (teamInfo || recentMatches.length > 0) {
      return res.json({
        success: true,
        data: {
          teamInfo: teamInfo || { 
            name: name, 
            shortname: name,
            img: 'https://h.cricapi.com/img/icon512.png'
          },
          recentMatches: recentMatches
        },
        source: teamInfo ? 'api' : 'cache',
        count: recentMatches.length
      });
    }
    
    res.status(404).json({
      success: false,
      message: 'Team not found'
    });
  } catch (error) {
    console.error('Error fetching team details:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch team details',
      error: error.message
    });
  }
};

export {
  getAllTeams,
  getTeamDetails
};