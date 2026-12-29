USE `maziwa-hub-database`;

SELECT Centre, COUNT(*)
FROM deliveries
GROUP BY Centre;