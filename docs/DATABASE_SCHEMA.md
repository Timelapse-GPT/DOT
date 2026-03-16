# Database Schema — بقالة MVP

## Collections / Tables

### users
```
id: string (UUID)
phone: string (unique, +966XXXXXXXXX)
name: string
created_at: timestamp
fcm_token: string (push notifications)
is_active: boolean
```

### addresses
```
id: string (UUID)
user_id: string (FK → users)
label: string ('المنزل' | 'العمل' | other)
icon: string (emoji)
full_address: string
district: string
city: string
lat: float
lng: float
is_default: boolean
created_at: timestamp
```

### stores
```
id: string (UUID)
name: string
phone: string
cover_image: string (URL)
logo_image: string (URL)
address: string
district: string
city: string
lat: float
lng: float
rating: float (avg)
review_count: integer
delivery_time_min: integer (minutes)
delivery_time_max: integer (minutes)
minimum_order: float
delivery_fee: float
is_open: boolean
working_hours: JSON { open: "HH:MM", close: "HH:MM" }
badge: string | null ('الأقرب' | 'الأسرع' | 'الأعلى تقييمًا')
badge_color: string (hex)
created_at: timestamp
is_active: boolean
```

### store_accounts
```
id: string (UUID)
store_id: string (FK → stores)
phone: string
password_hash: string
created_at: timestamp
last_login: timestamp
```

### categories
```
id: string (UUID)
name: string (Arabic)
icon: string (emoji)
color: string (hex)
sort_order: integer
is_active: boolean
```

### products
```
id: string (UUID)
store_id: string (FK → stores)
category_id: string (FK → categories)
name: string
description: string | null
price: float
original_price: float | null (for discounts)
image: string (URL)
unit: string ('حبة' | 'كيلو' | 'لتر' | etc.)
badge: string | null ('الأكثر طلبًا' | 'عرض' | 'محلي' | 'طازج')
badge_color: string | null
is_available: boolean
sort_order: integer
created_at: timestamp
updated_at: timestamp
```

### orders
```
id: string (UUID, format: ORD-XXXXXX)
user_id: string (FK → users)
store_id: string (FK → stores)
status: enum ('new' | 'accepted' | 'preparing' | 'ready' | 'delivering' | 'completed' | 'cancelled')
address_id: string (FK → addresses)
delivery_address_snapshot: string (full address at order time)
payment_method: enum ('cash' | 'apple_pay' | 'mada')
subtotal: float
delivery_fee: float
total: float
estimated_delivery: string | null
notes: string | null
created_at: timestamp
updated_at: timestamp
completed_at: timestamp | null
```

### order_items
```
id: string (UUID)
order_id: string (FK → orders)
product_id: string (FK → products)
product_name_snapshot: string (name at order time)
price_snapshot: float (price at order time)
quantity: integer
item_total: float
```

### order_status_history
```
id: string (UUID)
order_id: string (FK → orders)
status: enum (same as orders.status)
changed_by: string ('customer' | 'store' | 'system')
notes: string | null
created_at: timestamp
```

### ratings
```
id: string (UUID)
order_id: string (FK → orders)
user_id: string (FK → users)
store_id: string (FK → stores)
rating: integer (1-5)
comment: string | null
created_at: timestamp
```

---

## Relationships
- users → addresses (1:many)
- stores → products (1:many)
- categories → products (1:many)
- users → orders (1:many)
- stores → orders (1:many)
- orders → order_items (1:many)
- orders → order_status_history (1:many)
- products → order_items (1:many)

---

## Indexes (Performance)
- stores: (lat, lng) — for geolocation queries
- stores: (district, city, is_open) — for filtering
- products: (store_id, category_id, is_available)
- orders: (user_id, status, created_at)
- orders: (store_id, status, created_at)

---

## Notes
- All monetary values stored in SAR (Saudi Riyals)
- All timestamps in UTC, displayed in AST (Arabia Standard Time, UTC+3)
- Phone numbers stored in international format (+966XXXXXXXXX)
- Images stored as URLs (CDN-backed storage)
