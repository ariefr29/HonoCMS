# API Reference

## Authentication

### POST /auth/login
Login with email and password.

**Request (form-data):**
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `email` | string | ✅ | Valid email address |
| `password` | string | ✅ | Min 6 characters |

**Response:** Redirect to `/admin` on success, re-renders login page with error on failure.

---

### POST /auth/register
Create a new user account.

**Request (form-data):**
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `email` | string | ✅ | Valid email address |
| `password` | string | ✅ | Min 6 characters |
| `role` | string | ❌ | `ADMIN` or `USER` (default: `USER`) |

**Response:** Redirect to `/auth/login` on success.

---

### GET /auth/logout
Clear session and redirect to homepage.

---

## Public API

### GET /api/items
List all published items.

**Response:**
```json
{
  "data": [
    {
      "id": "...",
      "slug": "...",
      "type": "post",
      "title": "...",
      "content": "...",
      "metadata": {},
      "status": "published",
      "userId": 1,
      "createdAt": "2025-01-01T00:00:00",
      "updatedAt": "2025-01-01T00:00:00"
    }
  ]
}
```

---

### GET /api/items/:slug
Get a single published item by slug.

**Response:**
```json
{
  "data": { ... }
}
```

**Error (404):**
```json
{
  "error": "Item not found"
}
```

---

## Admin (Protected — Requires ADMIN role)

### GET /admin
Admin dashboard with stats overview.

### GET /admin/items
List all items (including drafts).

### GET /admin/items/new
New item creation form.

### POST /admin/items
Create a new item.

**Request (form-data):**
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `title` | string | ✅ | 1–255 chars |
| `type` | string | ❌ | Default: `post` |
| `content` | string | ❌ | Item content |
| `status` | string | ❌ | `draft` or `published` |

### GET /admin/items/:id/edit
Edit form for existing item.

### POST /admin/items/:id/edit
Update an existing item.

**Request (form-data):**
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `title` | string | ❌ | 1–255 chars |
| `type` | string | ❌ | Item type |
| `content` | string | ❌ | Item content |
| `status` | string | ❌ | `draft` or `published` |

### POST /admin/items/:id/delete
Delete an item by ID.
