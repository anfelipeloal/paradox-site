# PARADOX

The online store of PARADOX. *Parece chiste. Pero no lo es.*

- What we are building: [phase 1 spec](https://github.com/anfelipeloal/paradox-site/issues/1)
- The words we use: [GLOSSARY.md](GLOSSARY.md)
- Why it is built this way: [docs/adr](docs/adr)

## Run it locally

You need Node.js 22.13 or newer (24 recommended), [pnpm](https://pnpm.io/installation) and Docker running.

1. Install the dependencies:

   ```sh
   pnpm install
   ```

2. Create a file named `.env` in the project root with the address of the local database:

   ```sh
   DATABASE_URL="mysql://paradox:paradox@127.0.0.1:3316/paradox"
   ```

   This user and password only work in the local Docker container. Never commit `.env`.

3. Start MySQL, create the tables and load sample data:

   ```sh
   pnpm db:up
   pnpm db:deploy
   pnpm db:seed
   ```

4. Start the store and open <http://localhost:3000>:

   ```sh
   pnpm dev
   ```

## Settings

| Name | What it is |
|---|---|
| `DATABASE_URL` | Address of the MySQL database, starting with `mysql://` |
| `SCHEDULED_TASKS_SECRET` | Secret that the Hostinger scheduled task sends. Only needed in production |

## Tests

Both need MySQL running (`pnpm db:up`). They use their own databases, so your local data is safe.

| Command | What it checks |
|---|---|
| `pnpm test` | Business rules, through the store operations, on a real MySQL |
| `pnpm test:browser` | That everything is connected, in a real browser |
| `pnpm typecheck` | Types |

Before the first browser test, run `pnpm exec playwright install chromium`. Stop `pnpm dev` before running browser tests, because they start their own copy of the store.

## How the code is organized

- `src/store`: the **store operations**. All business rules live here. Pages, admin screens and scheduled tasks call these operations and contain no rules of their own.
- `src/store/ports.ts`: the outside services the store needs (clock, email, images). These are the only things tests replace.
- `src/server`: connects the store to the real database and services.
- `src/app`: pages.
- `tests/store` and `tests/browser`: the two kinds of tests. `tests/seeders` checks the seeder runner.

To add a business rule, write a failing test in `tests/store`, then the operation in `src/store`.

## Change the database

Edit `prisma/schema.prisma`, then run `pnpm db:migrate` and commit the migration it creates.

`pnpm build` applies pending migrations at the end, so pushing to `main` also updates the production database. While a deploy finishes, the previous version of the store runs on the new tables. Because of that, a migration must never break the version before it: to rename or remove a column, first deploy code that no longer uses it, and remove it in a later deploy.

## Seeders

Seeders load data into the database: Brand Statements, and until launch, a sample catalog. They live in `prisma/seeders` and work like migrations. `pnpm db:seed` runs every seeder that is new or whose file changed, in file name order, and records it in the `Seeder` table. If nothing changed, it does nothing. `pnpm build` runs it after the migrations, so every deploy brings the data in line with the seeders.

To add one, create `prisma/seeders/NNN-name.ts`, numbered after the last one, that exports a function by default:

```ts
import type { Seeder } from "../run-seeders";

const seed: Seeder = async (db) => {
  // Upsert by a unique field, so running it again updates instead of duplicating.
};

export default seed;
```

- Each seeder decides its own rules: what it upserts, and what it deletes, if anything. Write them at the top of the file.
- Running a seeder again overwrites edits made in the admin to the records it writes.
- A seeder and its record are saved in one transaction: if it fails, nothing is saved and the run stops.
- Only the seeder's own file is compared. If it uses data from another file and that data changes, edit a comment in the seeder so it runs again.
- Deleting a seeder file does not delete its data. The run warns that it is missing. To remove data, write a seeder that removes it.

Before launch, delete the sample seeders and build the production database from zero.

## Deploy

See [docs/deployment.md](docs/deployment.md).

## Change the accent color

Edit `--color-accent` in `src/app/globals.css`. It is defined only there.
