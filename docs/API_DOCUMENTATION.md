# API Documentation — بقالة MVP

Base URL: `https://api.baqqala.sa/v1`

All responses in JSON. Arabic content in UTF-8. RTL flag: `"rtl": true`.

---

## Authentication

### POST /auth/send-otp
Send OTP to phone number.
```json
Request: { "phone": "+966XXXXXXXXX" }
Response: { "success": true, "expires_in": 120 }
```

### POST /auth/verify-otp
Verify OTP and get token.
```json
Request: { "phone": "+966XXXXXXXXX", "otp": "1234" }
Response: {
  "token": "eyJ...",
  "user": { "id": "...", "phone": "...", "name": "...", "is_new": true }
}
```

### POST /store/auth/login
Store partner login.
```json
Request: { "phone": "...", "password": "..." }
Response: { "token": "...", "store": { ... } }
```

---

## Customer APIs

### GET /stores/nearby
Get stores near coordinates.
```
Query: ?lat=24.71&lng=46.67&radius=3 (km)
Auth: Bearer token
```
```json
Response: {
  "stores": [
    {
      "id": "...",
      "name": "بقالة الحي الغربي",
      "image": "...",
      "rating": 4.8,
      "review_count": 234,
      "distance": 0.3,
      "delivery_time": "10-15",
      "minimum_order": 20,
      "delivery_fee": 5,
      "is_open": true,
      "badge": "الأقرب",
      "badge_color": "#1B8A3C"
    }
  ]
}
```

### GET /stores/:id
Get store details.
```json
Response: {
  "store": { ...store object },
  "categories": [ { "id": "...", "name": "...", "icon": "..." } ]
}
```

### GET /stores/:id/products
Get products for a store.
```
Query: ?category_id=...&search=...
```
```json
Response: {
  "products": [
    {
      "id": "...",
      "name": "مياه نجوى 1.5 لتر",
      "price": 1.5,
      "original_price": null,
      "image": "...",
      "badge": "الأكثر طلبًا",
      "is_available": true,
      "unit": "حبة"
    }
  ]
}
```

### POST /orders
Place a new order.
```json
Request: {
  "store_id": "...",
  "items": [{ "product_id": "...", "quantity": 2 }],
  "address_id": "...",
  "payment_method": "cash",
  "notes": "..."
}
Response: {
  "order": { "id": "ORD-001", "status": "new", "total": 34.0, ... }
}
```

### GET /orders
Get user's orders.
```
Query: ?status=...&page=1&limit=20
```

### GET /orders/:id
Get order details with status.

### GET /orders/:id/status
Poll order status (for real-time tracking).
```json
Response: {
  "status": "delivering",
  "estimated_delivery": "5 دقائق",
  "updated_at": "..."
}
```

---

## Store APIs

### GET /store/orders
Get store's orders.
```
Query: ?status=new&page=1
Auth: Store Bearer token
```

### PATCH /store/orders/:id/status
Update order status.
```json
Request: { "status": "accepted", "notes": "..." }
Response: { "order": { ... } }
```

### GET /store/products
Get store's products.

### PATCH /store/products/:id
Update product (price, availability).
```json
Request: { "is_available": false, "price": 8.5 }
```

### POST /store/products
Add new product.
```json
Request: {
  "category_id": "...",
  "name": "...",
  "price": 5.0,
  "unit": "حبة",
  "image": "..."
}
```

---

## Webhooks / Push Notifications

### Customer receives:
- `order.accepted` — طلبك تم قبوله
- `order.preparing` — جاري تجهيز طلبك
- `order.delivering` — طلبك في الطريق إليك
- `order.completed` — تم تسليم طلبك
- `order.cancelled` — تم إلغاء طلبك

### Store receives:
- `order.new` — طلب جديد #ORD-XXX

---

## Status Codes
- `200` Success
- `201` Created
- `400` Bad Request (validation errors)
- `401` Unauthorized
- `403` Forbidden
- `404` Not Found
- `409` Conflict (e.g. store closed, product unavailable)
- `500` Server Error
