// routes/teamRoutes.js
import express from 'express';
const router = express.Router();
import {
  getAllTeams,
  getTeamDetails
} from '../controllers/teamController.js';

// GET /api/teams - Get all teams
router.get('/', getAllTeams);

// GET /api/teams/:name - Get specific team details
router.get('/:name', getTeamDetails);

export default router;