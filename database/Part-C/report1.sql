USE `maziwa-hub-database`;

SELECT FarmerNo, SUM(Litres), SUM(Litres * Rate)
FROM deliveries
JOIN centres USING (Centre)
WHERE Date BETWEEN '2026-10-01' AND '2026-10-31'
GROUP BY FarmerNo;