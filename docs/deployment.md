# Deployment on Hostinger

Every push to `main` is built and published by Hostinger. The build does this, in order, and stops at the first failure:

1. Generates the database client.
2. Builds the store.
3. Applies pending database migrations.
4. Runs the seeders that are new or changed (see "Seeders" in the README).

Migrations and seeders go last so that code that does not build never changes the database. A seeder that fails changes nothing and fails the build, and it runs again on the next deploy.

The build uses webpack instead of Turbopack, the Next.js default. Turbopack processes CSS in a separate process over a local network connection, which the Hostinger build environment refuses (`connect ECONNREFUSED 127.0.0.1`). The `turbopackPluginRuntimeStrategy: "workerThreads"` setting that the error suggests does not help on Node.js 24.13.1 or newer, where Next.js ignores it. `pnpm dev` still uses Turbopack.

## First deployment

### 1. Create an empty database

In hPanel, open **Websites → paradoxreal.com → Databases → Add database → Create a new database**. Creating it does not affect WordPress. **Never reuse the WordPress database.**

Use a long password with **only letters and numbers**, because other characters must be encoded in the address. Keep it in a password manager: hPanel shows it only once.

Write down the full database name and user, which start with `u` and numbers. The address is:

```
mysql://USER:PASSWORD@127.0.0.1:3306/DATABASE
```

Use `127.0.0.1`, not `localhost`.

### 2. Free the subdomain

Hostinger needs `new.paradoxreal.com` to be free. Remove the placeholder website that shows "Próximamente".

**Check the name twice: remove only `new.paradoxreal.com`, never `paradoxreal.com`, which is the current store.**

### 3. Create the app

1. **Websites → Add Website → Push your code, we host it → Connect with GitHub**.
2. Give access only to the `paradox-site` repository, select it, and use `new.paradoxreal.com` as the domain.
3. Review the settings:

   | Setting | Value |
   |---|---|
   | Framework preset | Next.js |
   | Branch | `main` |
   | Node.js version | 24 |
   | Runtime | Node.js |
   | Package manager | pnpm |
   | Build command | `build` |
   | Output directory | `.next` |

4. Add the environment variables:

   | Name | Value |
   |---|---|
   | `DATABASE_URL` | The address from step 1 |
   | `SCHEDULED_TASKS_SECRET` | A random secret, created with the command below |

   ```sh
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

5. Click **Deploy**.

### 4. Turn off pull request previews

On the website dashboard, open **More actions (⋮) → Turn off pull request previews**. Do this right after the first deployment.

Hostinger builds every pull request by default, and its documentation does not say whether those builds receive the production settings. This repository is public, so a stranger's pull request could otherwise run code with access to the production database.

### 5. Load the first phrases

In **Databases → phpMyAdmin**, select the new database and run this in the SQL tab:

```sql
INSERT INTO BrandStatement (position, text) VALUES
  (0, 'No es solo ropa. Son ideas que se llevan puestas.'),
  (1, 'Nos tomamos en serio las ideas, no a nosotros.'),
  (2, 'La realidad tiene un sentido del humor extraño.');
```

### 6. Create the scheduled task

In **Advanced → Cron Jobs**, replace the command with this one, using the secret from step 3, and run it every hour. Schedules use UTC, which is 5 hours ahead of Colombia.

```sh
curl -fsS -X POST -H "Authorization: Bearer SECRET" https://new.paradoxreal.com/api/scheduled-tasks
```

### 7. Check it

- `https://new.paradoxreal.com` shows the brand page, with a phrase under "La idea de hoy".
- The output of the scheduled task is `{"ok":true}`.
- `https://paradoxreal.com` still shows the current store.

## When something fails

- **The build fails:** open **Deployments** and select the failed one to read its log.
- **The new version has a problem:** use **Deployments → Roll back**. This restores the code but **not the database**, which is another reason why a migration must never break the previous version.
- **A migration fails halfway:** do not keep redeploying. Prisma blocks further migrations until the failed one is [resolved](https://www.prisma.io/docs/orm/prisma-migrate/workflows/patching-and-hotfixing).
