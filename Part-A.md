## (a) API endpoints

| Operation | Method | URL | Success status |
| --- | --- | --- | --- |
| 1. Add a new farmer | POST | /api/farmers | 201 |
| 2. Record a delivery | POST | /api/deliveries | 201 |
| 3. List one farmer's deliveries | GET | /api/farmers/:farmersid/deliveries | 200 |
| 4. Correct the litres on a delivery | PATCH |/api/deliveries/:id  | 200 |
| 5. Remove a delivery entered by mistake | DELETE | /api/deliveries/:id | 204 |
