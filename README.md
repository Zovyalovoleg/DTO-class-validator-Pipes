# NestJS Shop API

A simple NestJS API for managing products and categories using TypeORM and PostgreSQL.

## Getting started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run locally:
   ```bash
   npm run start:dev
   ```

3. Run with Docker:
   ```bash
   docker compose up --build
   ```

## Endpoints

- `GET /categories`
- `GET /categories/:id`
- `POST /categories`
- `PATCH /categories/:id`
- `DELETE /categories/:id`
- `GET /products`
- `GET /products/:id`
- `POST /products`
- `PATCH /products/:id`
- `DELETE /products/:id`

## Database

The app connects to PostgreSQL using environment variables:

- `DB_HOST`
- `DB_PORT`
- `DB_USER`
- `DB_PASS`
- `DB_NAME`

The default Docker Compose setup uses:

- `DB_HOST=db`
- `DB_PORT=5432`
- `DB_USER=postgres`
- `DB_PASS=postgres`
- `DB_NAME=shop`
