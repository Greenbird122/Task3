const express=require('express');

const {listDeliveries, createDelivery, updateDelivery, deleteDelivery} =require('../controllers/deliveryController.js');
const router=express.Router();

router.get('/',listDeliveries);
router.post('/',createDelivery);
router.patch('/:id',updateDelivery);
router.delete('/:id',deleteDelivery);

module.exports = router;
