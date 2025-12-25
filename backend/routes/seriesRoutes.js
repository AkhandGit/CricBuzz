// routes/seriesRoutes.js
import express from 'express';
const router = express.Router();
import {
  getAllSeries,
  getSeriesDetails
} from '../controllers/seriesController.js';

// GET /api/series - Get all series
router.get('/', getAllSeries);

// GET /api/series/:id - Get specific series details
router.get('/:id', getSeriesDetails);

export default router;