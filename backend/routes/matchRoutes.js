// routes/matchRoutes.js
import express from 'express';
const router = express.Router();
import {
  getCurrentMatches,
  getMatchDetails,
  getMatchScorecard
} from '../controllers/matchController.js';

// GET /api/matches/current - Get live, upcoming, and recent matches
router.get('/current', getCurrentMatches);

// GET /api/matches/:id - Get specific match details
router.get('/:id', getMatchDetails);

// GET /api/matches/:id/scorecard - Get match scorecard
router.get('/:id/scorecard', getMatchScorecard);

export default router;