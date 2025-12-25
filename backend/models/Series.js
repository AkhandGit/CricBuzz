// models/Series.js
import mongoose from 'mongoose';

const seriesSchema = new mongoose.Schema({
  seriesId: {
    type: String,
    required: true,
    unique: true
  },
  name: String,
  startDate: Date,
  endDate: Date,
  odi: Number,
  t20: Number,
  test: Number,
  squads: Number,
  matches: Number,
  cachedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

seriesSchema.index({ seriesId: 1 });

export default mongoose.model('Series', seriesSchema);