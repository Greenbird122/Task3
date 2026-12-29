const express = require('express');
const router = express.Router();

const { createFarmer, listFarmerDeliveries } = require('../controllers/farmerController');

router.post('/', createFarmer);
router.get('/:farmerid/deliveries', listFarmerDeliveries);

module.exports = router;
