const pool = require('../data-access/db');

async function farmerTotals(req, res) {
  try {
    const [rows] = await pool.execute(`
      SELECT
        d.FarmerNo             AS FarmerNo,
        SUM(d.Litres)          AS TotalLitres,
        SUM(d.Litres * c.Rate) AS TotalAmount
      FROM deliveries d
      JOIN centres c ON c.Centre = d.Centre
      WHERE d.Date BETWEEN ? AND ?
      GROUP BY d.FarmerNo
      ORDER BY d.FarmerNo
    `, ['2026-10-01', '2026-10-31']);

    res.status(200).json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}

module.exports = { farmerTotals };