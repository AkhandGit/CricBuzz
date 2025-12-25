// models/Match.js
import mongoose from 'mongoose';

const matchSchema = new mongoose.Schema({
  matchId: {
    type: String,
    required: true,
    unique: true
  },
  name: String,
  matchType: String,
  status: String,
  venue: String,
  date: Date,
  dateTimeGMT: Date,
  teams: [String],
  teamInfo: [{
    name: String,
    shortname: String,
    img: String
  }],
  score: [{
    r: Number,
    w: Number,
    o: Number,
    inning: String
  }],
  seriesId: String,
  seriesName: String,
  matchEnded: Boolean,
  matchStarted: Boolean,
  cachedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for faster queries
matchSchema.index({ matchId: 1 });
matchSchema.index({ status: 1 });
matchSchema.index({ dateTimeGMT: -1 });

export default mongoose.model('Match', matchSchema);