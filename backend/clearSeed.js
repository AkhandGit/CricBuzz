// clearSeed.js - Remove seed data from database
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Match from './models/Match.js';
import Series from './models/Series.js';

dotenv.config();

const clearSeedData = async () => {
  try {
    console.log('Starting seed data removal...');
    
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Delete only seed data (keeps real API data)
    const deletedMatches = await Match.deleteMany({ matchId: { $regex: '^seed-' } });
    const deletedSeries = await Series.deleteMany({ seriesId: { $regex: '^seed-' } });

    console.log('\nSeed data removal completed!');
    console.log('\nSummary:');
    console.log(`   - Matches removed: ${deletedMatches.deletedCount}`);
    console.log(`   - Series removed: ${deletedSeries.deletedCount}`);
    console.log('\nReal API data (if any) has been preserved.\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error clearing seed data:', error);
    process.exit(1);
  }
};

// Run the clear function
clearSeedData();