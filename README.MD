
# Auth API

## Step 1: Setup Project

npm init -y 

```text
api/
│
├── src/
│   ├── app.js
│   └── server.js
│
├── package.json
└── .env
```

### What is an API?

API (Application Programming Interface) is a set of rules and protocols that allows two different applications to communicate with each other.

### Types of APIs

#### 1. REST API
- REST stands for Representational State Transfer.
- Uses HTTP/HTTPS protocols.
- Uses HTTP methods to perform operations.
- Usually exchanges data in JSON format.

**HTTP Methods:**

| Method | Purpose |
|---|---|
| GET | Fetch data |
| POST | Create data |
| PUT | Completely update data |
| PATCH | Partially update data |
| DELETE | Delete data |

**Example:**
```http
GET    /api/users
POST   /api/users
GET    /api/users/1
PUT    /api/users/1
PATCH  /api/users/1
DELETE /api/users/1
```

#### 2. SOAP API
- SOAP stands for Simple Object Access Protocol.
- Uses XML for message exchange.
- Follows strict communication standards.
- Commonly used in enterprise applications.

#### 3. GraphQL API
- A query language for APIs.
- Developed by Facebook (Meta).
- Allows clients to request only the required data.
- Commonly uses a single endpoint.

**Example:**
```graphql
query {
  users {
    name
    email
  }
}
```

### REST vs SOAP vs GraphQL

| Feature | REST | SOAP | GraphQL |
|---|---|---|---|
| Type | Architectural Style | Protocol | Query Language |
| Data Format | Usually JSON | XML | Usually JSON |
| Endpoint | Multiple | Usually service endpoint | Usually Single |
| Flexibility | Resource-based | Operation-based | Client-defined |

---
