const express=require('express');

const {listDeliveries, createDelivery} =require('../controllers/deliveryController.js');
const router=express.Router();

router.get('/',listDeliveries);
router.post('/',createDelivery);

module.exports = router;