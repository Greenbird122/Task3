## (ii) Split the data into three tables: `farmers`, `centres` and `deliveries`
**farmers** (primary key: FarmerNo)

| FarmerNo | FarmerName | Phone |
|---|---|---|
| F012 | Wafula Simiyu | 0700999888 |
| F047 | Naliaka Wekesa | 0700000222 |
| F088 | Makokha Juma | 0700000333 |


**centres** (primary key: Centre)

| Centre | Rate |
|---|---|
| Kimilili | 52 |
| Chwele | 50 |


**deliveries** (primary key: DeliveryID; foreign keys: FarmerNo, Centre)

| DeliveryID | Date | FarmerNo | Centre | Litres |
|---|---|---|---|---|
| D001 | 2026-10-01 | F012 | Kimilili | 25 |
| D002 | 2026-10-01 | F047 | Kimilili | 18 |
| D003 | 2026-10-01 | F012 | Chwele | 10 |
| D004 | 2026-10-02 | F012 | Kimilili | 22 |
| D005 | 2026-10-02 | F088 | Chwele | 30 |