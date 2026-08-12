const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS & JSON middleware
app.use(cors());
app.use(express.json());

// Load static JSON dataset
const homeData = require('./data/homeData.json');

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'METATECH Express Backend Server Running' });
});

// REST API Endpoints required by assessment document
// GET /api/home
app.get('/api/home', (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: homeData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch home data',
      error: error.message
    });
  }
});

// GET /api/features
app.get('/api/features', (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: {
        pillars: homeData.strategicPillars,
        techSpectrum: homeData.techSpectrum,
        spotlightFeature: homeData.spotlightFeature
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch features data',
      error: error.message
    });
  }
});

// GET /api/testimonials (or partners)
app.get('/api/testimonials', (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: homeData.partners
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch partners/testimonials data',
      error: error.message
    });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 METATECH Backend Server running on http://localhost:${PORT}`);
});
