## Product API Backend (Node.js + Express + TypeScript)

This project is a production-ready backend API for managing **products**, built with **Node.js**, **Express**, and **TypeScript** using a clean, layered architecture (controllers, services, repositories, models, middleware).

### Features

- **Clean architecture & OOP**
  - Layered design: `routes` → `controllers` → `services` → `repositories` → `models`.
  - Centralized error types and error-handling middleware.
- **Full CRUD for products**
  - Create, read (single + list), update, delete.
- **Advanced querying**
  - **Search** by name/description.
  - **Filtering** by category, price range, and stock status.
  - **Sorting** by name, price, or created date.
  - **Pagination** with `page` and `limit`.
- **Validation**
  - Request validation using **Zod** for body and query parameters.
- **Authentication**
  - **JWT-based** authentication with a demo login endpoint.
  - Protected product routes via auth middleware.
- **Production-ready concerns**
  - Environment configuration with `dotenv`.
  - Security headers via `helmet`.
  - CORS via `cors`.
  - Request logging via `morgan`.

### Tech Stack

- Node.js
- Express (v5)
- TypeScript
- Zod (validation)
- JSON Web Tokens (JWT)

### Getting Started

#### 1. Install dependencies

```bash
cd /Users/anuragsingh/Desktop/workshop
npm install
```

#### 2. Configure environment

Create a `.env` file in the project root:

```bash
PORT=8000
JWT_SECRET=super-secure-secret
```

#### 3. Run in development

```bash
npm run dev
```

The server will start on `http://localhost:8000`.

#### 4. Build for production

```bash
npm run build
npm start
```

### API Overview

#### Health Check

- `GET /health`  
  - Returns `{ "status": "ok" }`.

#### Authentication

- `POST /api/auth/login`
  - **Body:**
    ```json
    {
      "email": "demo@example.com",
      "password": "password123"
    }
    ```
  - Returns a JWT token:
    ```json
    {
      "success": true,
      "token": "<JWT_TOKEN>",
      "user": {
        "id": "1",
        "email": "demo@example.com"
      }
    }
    ```
  - Use the token in the `Authorization` header for protected routes:
    - `Authorization: Bearer <JWT_TOKEN>`

#### Product Endpoints (all require JWT)

Base path: `/api/products`

- **Create product**
  - `POST /api/products`
  - **Headers:** `Authorization: Bearer <token>`
  - **Body example:**
    ```json
    {
      "name": "iPhone 16 Pro",
      "description": "Latest smartphone",
      "price": 1299.99,
      "category": "electronics",
      "inStock": true
    }
    ```

- **Get product by ID**
  - `GET /api/products/:id`

- **Update product**
  - `PUT /api/products/:id`
  - **Body:** any subset of create fields.

- **Delete product**
  - `DELETE /api/products/:id`

- **List products with search/filter/sort/pagination**
  - `GET /api/products`
  - **Query parameters (all optional):**
    - `search` – text search in name/description.
    - `category` – filter by category.
    - `minPrice` / `maxPrice` – numeric filters.
    - `inStock` – `true` or `false`.
    - `sortBy` – `name | price | createdAt`.
    - `sortOrder` – `asc | desc`.
    - `page` – page number (default `1`).
    - `limit` – items per page (default `10`).
  - **Example:**
    ```text
    GET /api/products?search=phone&category=electronics&minPrice=500&sortBy=price&sortOrder=asc&page=1&limit=20
    ```

### Project Structure

```text
src/
  app.ts                  # App bootstrap, middlewares, route registration
  server.ts               # Server startup
  controllers/            # Controllers (Auth, Product)
  services/               # Business logic services
  repositories/           # Data access (in-memory ProductRepository)
  models/                 # TypeScript domain models
  routes/                 # Express route registration (auth, products)
  middleware/             # Auth, validation, error handling
  errors/                 # HttpError and typed HTTP errors
  validation/             # Zod schemas for validation
```

### Git & GitHub

To commit and push this code to GitHub from your local machine:

```bash
cd /Users/anuragsingh/Desktop/workshop
git add .
git commit -m "Implement production-ready product API backend with auth, validation, and docs"
git push origin main
```

Make sure your GitHub remote (`origin`) is already configured (e.g. via `git remote -v`).

