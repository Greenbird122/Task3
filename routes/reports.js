const express = require('express');
const router = express.Router();
const { farmerTotals } = require('../controllers/reportController');

router.get('/farmer-totals', farmerTotals);

module.exports = router;