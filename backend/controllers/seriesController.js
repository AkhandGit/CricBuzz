import * as cricApiService from '../services/cricApiService.js';
import Series from '../models/Series.js';

let lastSeriesFetchTime = 0;
const SERIES_CACHE_TTL = 5 * 60 * 1000;

const getAllSeries = async (req, res) => {
  try {

    const now = Date.now();

    let data = null;

    if (now - lastSeriesFetchTime > SERIES_CACHE_TTL) {
      data = await cricApiService.getSeriesList();
      lastSeriesFetchTime = now;
    }
    
    console.log('Series API Response:', JSON.stringify(data, null, 2));

    if (data?.data?.length > 0){

      await Promise.all(
        data.data.map(series =>
          Series.findOneAndUpdate(
            { seriesId: series.id },
            {
              seriesId: series.id,
              name: series.name,
              startDate: series.startDate,
              endDate: series.endDate,
              odi: series.odi,
              t20: series.t20,
              test: series.test,
              squads: series.squads,
              matches: series.matches
            },
            { upsert: true, new: true }
          )
        )
      );

      return res.json({
        success: true,
        data: data.data,
        source: 'api',
        count: data.data.length
      });
    }

    const cachedSeries = await Series.find()
      .sort({ startDate: -1 })
      .limit(20);
    
    if (cachedSeries.length > 0) {
      return res.json({
        success: true,
        data: cachedSeries,
        source: 'mongodb',
        message: 'Showing cached series from database',
        count: cachedSeries.length
      });
    }

    return res.json({
      success: true,
      data: [],
      source: 'none',
      message: 'No series available. Check back later.',
      count: 0
    });
    
  } catch (error) {
    console.error('Error fetching series:', error);

    try {
      const cachedSeries = await Series.find()
        .sort({ startDate: -1 })
        .limit(20);
      
      if (cachedSeries.length > 0) {
        return res.json({
          success: true,
          data: cachedSeries,
          source: 'mongodb',
          message: 'API unavailable. Showing cached series.',
          count: cachedSeries.length
        });
      }
    } catch (dbError) {
      console.error('MongoDB error:', dbError);
    }
    
    res.status(500).json({
      success: false,
      message: 'Failed to fetch series',
      error: error.message
    });
  }
};

const getSeriesDetails = async (req, res) => {
  try {
    const { id } = req.params;

    const cachedSeries = await Series.findOne({ seriesId: id });

    try {
      const data = await cricApiService.getSeriesInfo(id);
      
      if (data && data.data) {
        await Series.findOneAndUpdate(
          { seriesId: id },
          {
            seriesId: id,
            name: data.data.name,
            startDate: data.data.startDate,
            endDate: data.data.endDate,
            odi: data.data.odi,
            t20: data.data.t20,
            test: data.data.test,
            squads: data.data.squads,
            matches: data.data.matches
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

      if (cachedSeries) {
        return res.json({
          success: true,
          data: cachedSeries,
          source: 'cache',
          message: 'API unavailable, showing cached data'
        });
      }
    }

    if (cachedSeries) {
      return res.json({
        success: true,
        data: cachedSeries,
        source: 'cache'
      });
    }
    
    res.status(404).json({
      success: false,
      message: 'Series not found'
    });
  } catch (error) {
    console.error('Error fetching series details:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch series details',
      error: error.message
    });
  }
};

export {
  getAllSeries,
  getSeriesDetails
};