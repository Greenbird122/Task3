## Task 3: REST API and Farmer Portal · 6 marks

Farmers will use a simple web page called the farmer portal to see their deliveries. The page talks to the MaziwaHub API.

**a)** Complete this table of API endpoints for MaziwaHub. For each operation, give the HTTP method, the URL and the status code returned on success. Explain why you chose the method for operations 4 and 5. **(2 marks)**

| Operation | Method | URL | Success status |
| --- | --- | --- | --- |
| 1. Add a new farmer | ? | ? | ? |
| 2. Record a delivery | ? | ? | ? |
| 3. List one farmer's deliveries | ? | ? | ? |
| 4. Correct the litres on a delivery | ? | ? | ? |
| 5. Remove a delivery entered by mistake | ? | ? | ? |

**b)** State the status code MaziwaHub should return in each situation below and explain your choice in one sentence. Then make sure your API really returns these codes, and show proof for at least three of them. **(2 marks)**

| Situation | Status code |
| --- | --- |
| A delivery is saved successfully | ? |
| A clerk leaves the litres box empty | ? |
| A user who has not logged in asks for deliveries | ? |
| A delivery number that does not exist is requested | ? |
| Something goes wrong on the server | ? |

**c)** Build the farmer portal page using HTML and JavaScript `fetch()`. It should show a farmer's deliveries in a table, 5 rows at a time, with Next and Previous buttons that use `?page=` and `?limit=` on the API. When you first open the page from a different port, the browser shows a CORS error. Take a screenshot of the error, explain in your own words why the browser blocked the request, and fix it on the server. **(2 marks)**

---