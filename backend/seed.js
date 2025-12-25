// seed.js - Database seeding script for development
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Match from './models/Match.js';
import Series from './models/Series.js';

dotenv.config();

// Sample matches data
const sampleMatches = [
  {
    matchId: "seed-match-1",
    name: "India vs Australia, 1st Test",
    matchType: "test",
    status: "Match in progress - Day 2",
    venue: "Melbourne Cricket Ground, Melbourne",
    date: "2024-12-26",
    dateTimeGMT: new Date("2024-12-26T00:00:00.000Z"),
    teams: ["India", "Australia"],
    teamInfo: [
      {
        name: "India",
        shortname: "IND",
        img: "https://h.cricapi.com/img/icon512.png"
      },
      {
        name: "Australia",
        shortname: "AUS",
        img: "https://h.cricapi.com/img/icon512.png"
      }
    ],
    score: [
      {
        r: 245,
        w: 8,
        o: 90,
        inning: "India Inning 1"
      },
      {
        r: 187,
        w: 10,
        o: 75.4,
        inning: "Australia Inning 1"
      }
    ],
    seriesId: "seed-series-1",
    seriesName: "Border-Gavaskar Trophy 2024",
    matchEnded: false,
    matchStarted: true
  },
  {
    matchId: "seed-match-2",
    name: "England vs South Africa, 2nd ODI",
    matchType: "odi",
    status: "England won by 5 wickets",
    venue: "The Oval, London",
    date: "2024-12-20",
    dateTimeGMT: new Date("2024-12-20T10:00:00.000Z"),
    teams: ["England", "South Africa"],
    teamInfo: [
      {
        name: "England",
        shortname: "ENG",
        img: "https://h.cricapi.com/img/icon512.png"
      },
      {
        name: "South Africa",
        shortname: "RSA",
        img: "https://h.cricapi.com/img/icon512.png"
      }
    ],
    score: [
      {
        r: 276,
        w: 8,
        o: 50,
        inning: "South Africa Inning 1"
      },
      {
        r: 280,
        w: 5,
        o: 47.3,
        inning: "England Inning 1"
      }
    ],
    seriesId: "seed-series-2",
    seriesName: "England vs South Africa ODI Series",
    matchEnded: true,
    matchStarted: true
  },
  {
    matchId: "seed-match-3",
    name: "Pakistan vs New Zealand, 1st T20",
    matchType: "t20",
    status: "Match starts at 7:00 PM IST",
    venue: "National Stadium, Karachi",
    date: "2024-12-23",
    dateTimeGMT: new Date("2024-12-23T14:00:00.000Z"),
    teams: ["Pakistan", "New Zealand"],
    teamInfo: [
      {
        name: "Pakistan",
        shortname: "PAK",
        img: "https://h.cricapi.com/img/icon512.png"
      },
      {
        name: "New Zealand",
        shortname: "NZ",
        img: "https://h.cricapi.com/img/icon512.png"
      }
    ],
    score: [],
    seriesId: "seed-series-3",
    seriesName: "Pakistan vs New Zealand T20 Series",
    matchEnded: false,
    matchStarted: false
  },
  {
    matchId: "seed-match-4",
    name: "Sri Lanka vs Bangladesh, 3rd T20",
    matchType: "t20",
    status: "Sri Lanka won by 45 runs",
    venue: "R.Premadasa Stadium, Colombo",
    date: "2024-12-19",
    dateTimeGMT: new Date("2024-12-19T14:30:00.000Z"),
    teams: ["Sri Lanka", "Bangladesh"],
    teamInfo: [
      {
        name: "Sri Lanka",
        shortname: "SL",
        img: "https://h.cricapi.com/img/icon512.png"
      },
      {
        name: "Bangladesh",
        shortname: "BAN",
        img: "https://h.cricapi.com/img/icon512.png"
      }
    ],
    score: [
      {
        r: 195,
        w: 6,
        o: 20,
        inning: "Sri Lanka Inning 1"
      },
      {
        r: 150,
        w: 10,
        o: 18.4,
        inning: "Bangladesh Inning 1"
      }
    ],
    seriesId: "seed-series-4",
    seriesName: "Sri Lanka vs Bangladesh T20 Series",
    matchEnded: true,
    matchStarted: true
  },
  {
    matchId: "seed-match-5",
    name: "West Indies vs Ireland, 2nd ODI",
    matchType: "odi",
    status: "West Indies won by 8 wickets",
    venue: "Sabina Park, Kingston",
    date: "2024-12-18",
    dateTimeGMT: new Date("2024-12-18T15:00:00.000Z"),
    teams: ["West Indies", "Ireland"],
    teamInfo: [
      {
        name: "West Indies",
        shortname: "WI",
        img: "https://h.cricapi.com/img/icon512.png"
      },
      {
        name: "Ireland",
        shortname: "IRE",
        img: "https://h.cricapi.com/img/icon512.png"
      }
    ],
    score: [
      {
        r: 234,
        w: 9,
        o: 50,
        inning: "Ireland Inning 1"
      },
      {
        r: 238,
        w: 2,
        o: 43.2,
        inning: "West Indies Inning 1"
      }
    ],
    seriesId: "seed-series-5",
    seriesName: "West Indies vs Ireland ODI Series",
    matchEnded: true,
    matchStarted: true
  },
  {
    matchId: "seed-match-6",
    name: "Afghanistan vs Zimbabwe, 1st Test",
    matchType: "test",
    status: "Match starts tomorrow",
    venue: "Sheikh Zayed Stadium, Abu Dhabi",
    date: "2024-12-24",
    dateTimeGMT: new Date("2024-12-24T06:00:00.000Z"),
    teams: ["Afghanistan", "Zimbabwe"],
    teamInfo: [
      {
        name: "Afghanistan",
        shortname: "AFG",
        img: "https://h.cricapi.com/img/icon512.png"
      },
      {
        name: "Zimbabwe",
        shortname: "ZIM",
        img: "https://h.cricapi.com/img/icon512.png"
      }
    ],
    score: [],
    seriesId: "seed-series-6",
    seriesName: "Afghanistan vs Zimbabwe Test Series",
    matchEnded: false,
    matchStarted: false
  }
];

// Sample series data
const sampleSeries = [
  {
    seriesId: "seed-series-1",
    name: "Border-Gavaskar Trophy 2024",
    startDate: new Date("2024-12-22"),
    endDate: new Date("2025-01-07"),
    odi: 0,
    t20: 0,
    test: 5,
    squads: 2,
    matches: 5
  },
  {
    seriesId: "seed-series-2",
    name: "England vs South Africa ODI Series",
    startDate: new Date("2024-12-18"),
    endDate: new Date("2024-12-28"),
    odi: 3,
    t20: 0,
    test: 0,
    squads: 2,
    matches: 3
  },
  {
    seriesId: "seed-series-3",
    name: "Pakistan vs New Zealand T20 Series",
    startDate: new Date("2024-12-22"),
    endDate: new Date("2024-12-30"),
    odi: 0,
    t20: 5,
    test: 0,
    squads: 2,
    matches: 5
  },
  {
    seriesId: "seed-series-4",
    name: "Sri Lanka vs Bangladesh T20 Series",
    startDate: new Date("2024-12-17"),
    endDate: new Date("2024-12-22"),
    odi: 0,
    t20: 3,
    test: 0,
    squads: 2,
    matches: 3
  },
  {
    seriesId: "seed-series-5",
    name: "West Indies vs Ireland ODI Series",
    startDate: new Date("2024-12-16"),
    endDate: new Date("2024-12-23"),
    odi: 3,
    t20: 0,
    test: 0,
    squads: 2,
    matches: 3
  },
  {
    seriesId: "seed-series-6",
    name: "Afghanistan vs Zimbabwe Test Series",
    startDate: new Date("2024-12-24"),
    endDate: new Date("2025-01-05"),
    odi: 0,
    t20: 0,
    test: 2,
    squads: 2,
    matches: 2
  }
];

// Main seeding function
const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...');
    
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing seed data (optional - keeps real API data)
    await Match.deleteMany({ matchId: { $regex: '^seed-' } });
    await Series.deleteMany({ seriesId: { $regex: '^seed-' } });
    console.log('🗑️  Cleared old seed data');

    // Insert matches
    const insertedMatches = await Match.insertMany(sampleMatches);
    console.log(`✅ Inserted ${insertedMatches.length} sample matches`);

    // Insert series
    const insertedSeries = await Series.insertMany(sampleSeries);
    console.log(`✅ Inserted ${insertedSeries.length} sample series`);

    console.log('\nDatabase seeding completed successfully!');
    console.log('\nSummary:');
    console.log(`   - Matches: ${insertedMatches.length}`);
    console.log(`   - Series: ${insertedSeries.length}`);
    console.log('\n💡 You can now test your API endpoints:');
    console.log('   - http://localhost:5000/api/matches/current');
    console.log('   - http://localhost:5000/api/series');
    console.log('   - http://localhost:5000/api/teams');
    console.log('\n🗑️  To remove seed data later, run: node clearSeed.js\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seeding
seedDatabase();