const pool = require('../data-access/db');

//GET /api/deliveries -list all deliveries (login required)
async function listDeliveries(req,res) {
    try {
        const [rows] = await pool.query(
            'SELECT DeliveryID, Date, FarmerNo, Centre, Litres FROM deliveries ORDER BY DeliveryID'
        );
        res.status(200).json(rows);
    } catch (err) {
        res.status(500).json({ error: 'Database error' });
    }
}


//POST /api/deliveries -record a delivery
async function createDelivery(req, res) {
  const { deliveryId, farmerNo, centre, litres } = req.body || {};
  const date = (req.body || {}).date || new Date().toISOString().slice(0, 10);

  if (typeof litres !== 'number' || litres <= 0) {
    return res.status(400).json({ error: 'Litres must be a number greater than 0' });
  }

  try {
    await pool.query(
      'INSERT INTO deliveries (DeliveryID, Date, FarmerNo, Centre, Litres) VALUES (?, ?, ?, ?, ?)',
      [deliveryId, date, farmerNo, centre, litres]
    );
    res.status(201).json({ deliveryId, date, farmerNo, centre, litres });
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
}


//PATCH /api/deliveries/:id -correct the litres on a delivery
async function updateDelivery(req, res) {
  const { litres } = req.body || {};

  if (typeof litres !== 'number' || litres <= 0) {
    return res.status(400).json({ error: 'Litres must be a number greater than 0' });
  }

  try {
    const [result] = await pool.query(
      'UPDATE deliveries SET Litres = ? WHERE DeliveryID = ?',
      [litres, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Delivery not found' });
    }

    res.status(200).json({ deliveryId: req.params.id, litres });
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
}


//DELETE /api/deliveries/:id -remove a delivery entered by mistake
async function deleteDelivery(req, res) {
  try {
    const [result] = await pool.query(
      'DELETE FROM deliveries WHERE DeliveryID = ?',
      [req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Delivery not found' });
    }

    res.status(204).end();
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
}

module.exports={listDeliveries,createDelivery,updateDelivery,deleteDelivery};
