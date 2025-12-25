import * as cricApiService from '../services/cricApiService.js';
import mongoose from 'mongoose';

const playerSchema = new mongoose.Schema({
  playerId: {
    type: String,
    required: true,
    unique: true
  },
  name: String,
  country: String,
  playerImg: String,
  stats: mongoose.Schema.Types.Mixed,
  cachedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

const Player = mongoose.model('Player', playerSchema);

const getPlayerInfo = async (req, res) => {
  try {
    const { id } = req.params;
    
    
    const cachedPlayer = await Player.findOne({ 
      playerId: id,
      cachedAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) }
    });
    
    if (cachedPlayer) {
      return res.json({
        success: true,
        data: cachedPlayer,
        source: 'cache'
      });
    }

    try {
      const data = await cricApiService.getPlayerInfo(id);
      
      if (data && data.data) {
        
        await Player.findOneAndUpdate(
          { playerId: id },
          {
            playerId: id,
            name: data.data.name,
            country: data.data.country,
            playerImg: data.data.playerImg,
            stats: data.data.stats || data.data,
            cachedAt: new Date()
          },
          { upsert: true, new: true }
        );

        return res.json({
          success: true,
          data: data.data,
          source: 'api'
        });
      }
    } catch (apiError) {
      console.error('API error, trying cache:', apiError.message);
      const staleCache = await Player.findOne({ playerId: id });
      if (staleCache) {
        return res.json({
          success: true,
          data: staleCache,
          source: 'cache',
          message: 'API unavailable, showing cached data'
        });
      }
    }
    
    res.status(404).json({
      success: false,
      message: 'Player not found'
    });
  } catch (error) {
    console.error('Error fetching player info:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch player information',
      error: error.message
    });
  }
};

export {
  getPlayerInfo
};