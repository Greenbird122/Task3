// controllers/farmerController.js
const pool = require('../data-access/db');

//POST /api/farmers -add a new farmer
async function createFarmer(req, res) {
  const { farmerNo, farmerName, phone } = req.body || {};

  if (!farmerNo || !farmerName) {
    return res.status(400).json({ error: 'farmerNo and farmerName are required' });
  }

  try {
    await pool.query(
      'INSERT INTO farmers (FarmerNo, FarmerName, Phone) VALUES (?, ?, ?)',
      [farmerNo, farmerName, phone || null]
    );
    res.status(201).json({ farmerNo, farmerName, phone: phone || null });
  } catch (err) {
    console.error('createFarmer failed:', err.code, err.message);
    res.status(500).json({ error: 'Database error' });
  }
}

async function listFarmerDeliveries(req, res) {
  const { farmerid } = req.params;

  const page   = Math.max(1, parseInt(req.query.page, 10)  || 1);
  const limit  = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 5));
  const offset = (page - 1) * limit;

  try {
    const [rows] = await pool.query(
      `SELECT DeliveryID, Date, FarmerNo, Centre, Litres
         FROM deliveries
        WHERE FarmerNo = ?
     ORDER BY Date DESC, DeliveryID DESC
        LIMIT ? OFFSET ?`,
      [farmerid, limit, offset]
    );

    const [[{ total }]] = await pool.query(
      'SELECT COUNT(*) AS total FROM deliveries WHERE FarmerNo = ?',
      [farmerid]
    );

    res.status(200).json({
      data: rows,
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit) || 1,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}

module.exports = { createFarmer, listFarmerDeliveries };