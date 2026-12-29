# MaziwaHub API

Base URL: `http://localhost:3000`

The API uses JSON. Send `Content-Type: application/json` when you have a body.

All routes except login need a token. Get the token from login, then send this header on every other call:

```
Authorization: Bearer <token>
```

A request with no token, or a bad token, gets `401`.

---

## 1. Log in

`POST /api/auth`

Body:

```json
{ "username": "clerk1", "password": "1234" }
```

Success `200`:

```json
{ "token": "eyJhbGciOiJIUzI1NiIs..." }
```

Errors:

| Code | When |
|---|---|
| `400` | Username or password is missing |

The token lasts 1 hour.

---

## 2. Add a new farmer

`POST /api/farmers`

Body:

```json
{
  "farmerNo": "F099",
  "farmerName": "Test Farmer",
  "phone": "0700000999"
}
```

`phone` is optional.

Success `201`:

```json
{ "farmerNo": "F099", "farmerName": "Test Farmer", "phone": "0700000999" }
```

Errors:

| Code | When |
|---|---|
| `400` | `farmerNo` or `farmerName` is missing |
| `401` | No token, or a bad token |
| `500` | Database error, for example the farmer number already exists |

---

## 3. Record a delivery

`POST /api/deliveries`

Body:

```json
{
  "deliveryId": "D006",
  "farmerNo": "F012",
  "centre": "Kimilili",
  "litres": 20
}
```

`date` is optional. If you leave it out, the API uses today.

Success `201`:

```json
{ "deliveryId": "D006", "date": "2026-12-29", "farmerNo": "F012", "centre": "Kimilili", "litres": 20 }
```

Errors:

| Code | When |
|---|---|
| `400` | `litres` is missing, or is not a number greater than 0 |
| `401` | No token, or a bad token |
| `500` | Database error |

---

## 4. List one farmer's deliveries

`GET /api/farmers/F012/deliveries?page=1&limit=5`

Query:

| Name | Default | Note |
|---|---|---|
| `page` | 1 | Page number, from 1 |
| `limit` | 5 | Rows per page, 1 to 50 |

Success `200`:

```json
{
  "data": [
    { "DeliveryID": "D004", "Date": "2026-10-02", "FarmerNo": "F012", "Centre": "Kimilili", "Litres": 22 }
  ],
  "page": 1,
  "limit": 5,
  "total": 3,
  "totalPages": 1
}
```

Errors:

| Code | When |
|---|---|
| `401` | No token, or a bad token |
| `500` | Database error |

---

## 5. Correct the litres on a delivery

`PATCH /api/deliveries/D001`

Body:

```json
{ "litres": 15 }
```

Success `200`:

```json
{ "deliveryId": "D001", "litres": 15 }
```

Errors:

| Code | When |
|---|---|
| `400` | `litres` is missing, or is not a number greater than 0 |
| `401` | No token, or a bad token |
| `404` | No delivery has that number |
| `500` | Database error |

---

## 6. Remove a delivery entered by mistake

`DELETE /api/deliveries/D006`

Success `204`: no body.

Errors:

| Code | When |
|---|---|
| `401` | No token, or a bad token |
| `404` | No delivery has that number |
| `500` | Database error |

---

## 7. List all deliveries

`GET /api/deliveries`

Success `200`, an array:

```json
[
  { "DeliveryID": "D001", "Date": "2026-10-01", "FarmerNo": "F012", "Centre": "Kimilili", "Litres": 25 }
]
```

Errors:

| Code | When |
|---|---|
| `401` | No token, or a bad token |
| `500` | Database error |

---

## 8. Farmer totals for October 2026

`GET /api/reports/farmer-totals`

Success `200`:

```json
[
  { "FarmerNo": "F012", "TotalLitres": 47, "TotalAmount": 2444 }
]
```

The dates are fixed in the code to 2026-10-01 to 2026-10-31.

Errors:

| Code | When |
|---|---|
| `401` | No token, or a bad token |
| `500` | Database error |

---

## CORS

The API sends these headers on every reply:

```
Access-Control-Allow-Origin: *
Access-Control-Allow-Headers: Content-Type, Authorization
Access-Control-Allow-Methods: GET, POST, PATCH, DELETE
```

A browser asks first with an `OPTIONS` request. The API answers `204`. Before this fix the API sent no such header. The browser then blocked the reply, because the portal ran on another port, and a page may only read a reply from its own port unless the server says it may.

---

## Quick test order in Postman

1. `POST /api/auth` and copy the token.
2. `POST /api/farmers` with a new number, expect `201`.
3. `POST /api/deliveries` with no `litres`, expect `400`.
4. Any route with no token, expect `401`.
5. `PATCH /api/deliveries/D099` with `{"litres":15}`, expect `404`.
6. Stop MySQL, then call any route above, expect `500`. Start MySQL again after.
