## (b) Status codes for each situation

| Situation | Status code | Why, in one sentence |
|---|---|---|
| A delivery is saved successfully | `201 Created` | The request worked **and** a new record was made |
| A clerk leaves the litres box empty | `400 Bad Request` | The request itself is wrong (litres is missing), and no farmer or record is at fault, so the client must fix the body before trying again. |
| A user who has not logged in asks for deliveries | `401 Unauthorized` | The user has not proved who they are, so the server asks for a valid token. |
| A delivery number that does not exist is requested | `404 Not Found` | The URL is correct but there is no delivery e.g (D099), so the client asked for something that does not exist. |
| Something goes wrong on the server | `500 Internal Server Error` | The request was fine; the fault is in the server (for example MySQL is down)|
