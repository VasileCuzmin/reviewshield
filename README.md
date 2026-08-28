# ReviewShield

ReviewShield is an API for collecting and processing restaurant feedback. Its
PostgreSQL schema and Prisma Client are configured and ready for local use.

## Completed setup

- Prisma `7.10.0` and `@prisma/client` `7.10.0` are installed.
- The Prisma configuration is in `prisma.config.ts`.
- The database schema is in `apps/api/prisma/schema.prisma`.
- Prisma Client can be generated with `npm run db:generate`.
- The schema has been pushed successfully to the configured PostgreSQL database.

## Database schema

The schema creates these database objects:

| Object | Purpose |
| --- | --- |
| `Restaurant` | Restaurant details, including a unique slug and Google Maps URL. |
| `Review` | Feedback for a restaurant, including table number, rating, tags, comment, and status. |
| `ReviewAnalytics` | AI-generated categorization and actionable insight for a review. |
| `ReviewStatus` | Enum used by reviews: `ACTION_REQUIRED`, `IN_PROGRESS`, and `RESOLVED`. |

`Restaurant` has many reviews. Each `Review` may have one analytics record.

## Prerequisites

- Node.js and npm
- A running PostgreSQL server
- A database connection string in `DATABASE_URL`

Create a `.env` file in the repository root:

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/reviewshield?schema=public"
```

Replace `USER`, `PASSWORD`, and `reviewshield` with your PostgreSQL credentials
and database name. Do not commit `.env` because it contains credentials.

## Install dependencies

```powershell
npm install
```

## Generate Prisma Client

Generate the TypeScript Prisma Client after installing dependencies or changing
`apps/api/prisma/schema.prisma`:

```powershell
npm run db:generate
```

The generated client is available through `@prisma/client`.

## Create or update tables

Ensure PostgreSQL is running and `DATABASE_URL` points to the intended database,
then push the schema:

```powershell
npm run db:push
```

For local development, `db:push` creates missing tables and updates the database
to match the current Prisma schema. Run `npm run db:generate` afterward whenever
you modify the schema so the Prisma Client stays in sync.

## Open and inspect tables

Start Prisma Studio:

```powershell
npm run db:studio
```

Open the URL Prisma prints in the terminal, normally
`http://localhost:5555`. Prisma Studio provides a browser interface for viewing
and editing the `Restaurant`, `Review`, and `ReviewAnalytics` records.

## Start the API

With the database available, start the development server:

```powershell
npm run dev
```

The API listens on `http://localhost:4000` by default. Set `PORT` to use another
port.