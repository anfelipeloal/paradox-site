# PARADOX

The online store of PARADOX. *Parece chiste. Pero no lo es.*

- What we are building: [phase 1 spec](https://github.com/anfelipeloal/paradox-site/issues/1)
- The words we use: [GLOSSARY.md](GLOSSARY.md)
- Why it is built this way: [docs/adr](docs/adr)

## Run it locally

You need Node.js 22.12 or newer (24 recommended) and Docker running.

1. Install the dependencies:

   ```sh
   npm install
   ```

2. Create a file named `.env` in the project root with the address of the local database:

   ```sh
   DATABASE_URL="mysql://paradox:paradox@127.0.0.1:3316/paradox"
   ```

   This user and password only work in the local Docker container. Never commit `.env`.

3. Start MySQL, create the tables and load sample data:

   ```sh
   npm run db:up
   npm run db:deploy
   npm run db:seed
   ```

4. Start the store and open <http://localhost:3000>:

   ```sh
   npm run dev
   ```

## Settings

| Name | What it is |
|---|---|
| `DATABASE_URL` | Address of the MySQL database, starting with `mysql://` |

## Tests

Both need MySQL running (`npm run db:up`). They use their own databases, so your local data is safe.

| Command | What it checks |
|---|---|
| `npm test` | Business rules, through the store operations, on a real MySQL |
| `npm run test:browser` | That everything is connected, in a real browser |
| `npm run typecheck` | Types |

Before the first browser test, run `npx playwright install chromium`. Stop `npm run dev` before running browser tests, because they start their own copy of the store.

## How the code is organized

- `src/store`: the **store operations**. All business rules live here. Pages, admin screens and scheduled tasks call these operations and contain no rules of their own.
- `src/store/ports.ts`: the outside services the store needs (clock, email, images). These are the only things tests replace.
- `src/server`: connects the store to the real database and services.
- `src/app`: pages.
- `tests/store` and `tests/browser`: the two kinds of tests.

To add a business rule, write a failing test in `tests/store`, then the operation in `src/store`.

## Change the database

Edit `prisma/schema.prisma`, then run `npm run db:migrate` and commit the migration it creates.

## Change the accent color

Edit `--color-accent` in `src/app/globals.css`. It is defined only there.
