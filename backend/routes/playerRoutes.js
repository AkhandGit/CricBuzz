// routes/playerRoutes.js
import express from 'express';
const router = express.Router();
import {
  getPlayerInfo
} from '../controllers/playerController.js';

// GET /api/players/:id - Get player information
router.get('/:id', getPlayerInfo);

export default router;