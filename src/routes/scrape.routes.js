const express = require('express');
const router = express.Router();
const scrapeController = require('../controllers/scrape.controller');

// GET /api/scrape?url=https://...
router.get('/scrape', scrapeController.scrapeUrl);

module.exports = router;
