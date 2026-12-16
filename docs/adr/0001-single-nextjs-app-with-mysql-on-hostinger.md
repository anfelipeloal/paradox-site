# Single Next.js app with MySQL on Hostinger

The store, the admin and the API are one Next.js app on the Hostinger Business plan PARADOX already pays for, using the MySQL database included in that plan through Prisma. We chose this over an external PostgreSQL (Neon) because it adds no cost or extra provider and keeps the database next to the app, and a store this size does not need what PostgreSQL adds.

## Considered Options

- **Hostinger app with Neon PostgreSQL**: more capable database and free branches for testing, but the free plan suspends when idle and stops when its monthly quota runs out.
- **Vercel Hobby**: rejected because its terms only allow non-commercial use.

## Consequences

- Docker is for local development only; production runs on Hostinger's managed Node.js hosting.
- The schema must stay within what MySQL supports, so PostgreSQL-only features are not available.
