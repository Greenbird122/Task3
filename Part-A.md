## (a) API endpoints

| Operation | Method | URL | Success status |
| --- | --- | --- | --- |
| 1. Add a new farmer | POST | /api/farmers | 201 |
| 2. Record a delivery | POST | /api/deliveries | 201 |
| 3. List one farmer's deliveries | GET | /api/farmers/:farmersid/deliveries | 200 |
| 4. Correct the litres on a delivery | PATCH |/api/deliveries/:id  | 200 |
| 5. Remove a delivery entered by mistake | DELETE | /api/deliveries/:id | 204 |

**Why PATCH for 4:** PATCH changes one field (the litres) on a delivery that already exists. PUT would mean sending the whole record again, but the clerk only corrects the litres.

**Why DELETE for 5:** The delivery must stop existing, and DELETE is the method that removes a record. The response has no body, so the status is 204.
