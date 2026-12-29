const {deliveries, nextId} = require('../data-access/db');

//GET /api/deliveries -list all deliveries (login required)
function listDeliveries(req,res) {
    res.status(200).json(deliveries);
}


//POST /api/deliveries -record a delivery
function createDelivery(req, res) {
  const { farmerId, litres } = req.body || {};

  if (typeof litres !== 'number' || litres <= 0) {
    return res.status(400).json({ error: 'Litres must be a number greater than 0' });
  }

  const delivery = { id: nextId(), farmerId, litres };
  deliveries.push(delivery);
  res.status(201).json(delivery);
}

module.exports={listDeliveries,createDelivery};