# FTL - Backend API

REST API for the FTL room booking management system.

## Tech Stack

- **Runtime:** Node.js + TypeScript
- **Framework:** Express.js
- **ORM:** Prisma
- **Database:** PostgreSQL
- **API Docs:** Swagger (swagger-jsdoc + swagger-ui-express)

## Prerequisites

- Node.js 18+
- PostgreSQL running locally
- npm

## Setup

```bash
# Install dependencies
npm install

# Generate Prisma client
npx prisma generate

# Create the database (if not exists)
createdb ftl_booking

# Run migration
npx prisma migrate dev --name init

# Seed sample data
npx prisma db seed
```

## Run

```bash
npm run dev
```

Server starts on [http://localhost:3001](http://localhost:3001)

## API Documentation

Swagger UI available at [http://localhost:3001/api-docs](http://localhost:3001/api-docs)

## Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/units` | List all units |
| GET | `/api/rooms?unitId=` | List rooms (filterable by unit) |
| GET | `/api/rooms/:id` | Get room details |
| GET | `/api/bookings?page=&limit=` | List bookings (paginated) |
| POST | `/api/bookings` | Create a booking |
| PUT | `/api/bookings/:id` | Update a booking |
| DELETE | `/api/bookings/:id` | Delete a booking |

## Database

Default connection: `postgresql://postgres:postgres@localhost:5432/ftl_booking`

Configure via `.env`:

```
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/ftl_booking?schema=public"
PORT=3001
```

## Seed Data

The seed script creates:

- **3 Units:** UNIT KEUANGAN, UNIT SDM, UNIT UMUM
- **5 Rooms:** Ruang Prambanan (10), Ruang Borobudur (20), Ruang Prambanan (10), Ruang Komodo (15), Ruang Senayan (50)
