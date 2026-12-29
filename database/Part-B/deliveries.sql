CREATE TABLE deliveries (
    DeliveryID VARCHAR(10) PRIMARY KEY,
    Date       DATE NOT NULL,
    FarmerNo   VARCHAR(10) NOT NULL,
    Centre     VARCHAR(50) NOT NULL,
    Litres     DECIMAL(8,2) NOT NULL,
    FOREIGN KEY (FarmerNo) REFERENCES farmers(FarmerNo),
    FOREIGN KEY (Centre) REFERENCES centres(Centre)
);

ALTER TABLE deliveries
ADD CONSTRAINT chk_litres CHECK (Litres > 0);

INSERT INTO farmers (FarmerNo, FarmerName, Phone) VALUES
('F012', 'Wafula Simiyu', '0700999888'),
('F047', 'Naliaka Wekesa', '0700000222'),
('F088', 'Makokha Juma', '0700000333');

INSERT INTO centres (Centre, Rate) VALUES
('Kimilili', 52),
('Chwele', 50);

INSERT INTO deliveries (DeliveryID, Date, FarmerNo, Centre, Litres) VALUES
('D001', '2026-10-01', 'F012', 'Kimilili', 25),
('D002', '2026-10-01', 'F047', 'Kimilili', 18),
('D003', '2026-10-01', 'F012', 'Chwele', 10),
('D004', '2026-10-02', 'F012', 'Kimilili', 22),
('D005', '2026-10-02', 'F088', 'Chwele', 30);