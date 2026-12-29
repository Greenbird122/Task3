const express = require('express');
const router = express.Router();

const { listFarmerDeliveries } = require('../controllers/farmerController');

router.get('/:farmerid/deliveries', listFarmerDeliveries);

module.exports = router;