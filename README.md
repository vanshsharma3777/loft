# LearnStack

## Authentication and PostgreSQL

On Windows, `npm run dev` starts the existing embedded cluster in `.local-postgres/data` if the configured database at `127.0.0.1:55483` is offline. It does not create a database or manage hosted servers. For local Google sign-in, open `http://localhost:3000` to match the configured callback.

Use Node 22.13+ or Node 24 and npm. Install with `npm ci --legacy-peer-deps` for this project's React canary. Use PostgreSQL with a dedicated application database. The database serves guest exercises and share links as well as signed-in users.

1. On a fresh checkout, copy `.env.example` to `.env.local`. Keep existing local settings if already configured. Never commit credentials.
2. Set `DATABASE_URL` and a private, randomly generated `BETTER_AUTH_SECRET` of at least 32 bytes. Set `BETTER_AUTH_URL` to your app origin.
3. Set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` for a Google Web application. Register the exact callback `http://localhost:3000/api/auth/callback/google` for local development. Use the corresponding HTTPS origin in production.
4. Run `npm run db:migrate`. Run `npm run db:import` once if moving an existing `.data.json` database. Start the app with `npm run dev` at [localhost:3000](http://localhost:3000).
5. After schema changes, use `npm run db:generate`, review the SQL under `drizzle/`, then apply it with `npm run db:migrate`.

The import checks each row inside a transaction. Repeating it with unchanged input is safe. Keep the original file as a private backup. Share links keep their IDs. Old exercise attempts use a separate legacy namespace. The old profiles lack authenticated identities and language information, so their completions and review schedules are retained in `legacy_profile` without linking them to Google accounts. The running app never reads the backup.

### Deploy to Vercel

1. Import the Next.js project. Use Node 24 and the install command `npm ci --legacy-peer-deps`.
2. Set server-side environment variables in Vercel. Use a pooled PostgreSQL `DATABASE_URL`, a random `BETTER_AUTH_SECRET` of at least 32 bytes shared across instances, the production HTTPS origin as `BETTER_AUTH_URL`, and `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`. Keep preview databases separate. Never prefix secrets with `NEXT_PUBLIC_`.
3. In Google Cloud, add `https://your-domain.example/api/auth/callback/google` as an authorized redirect URI for the Web client. Replace the example origin with the exact production origin.
4. Before promoting the deployment, run `npm run db:migrate` once from a trusted release environment with the production database URL (use a direct connection for migrations if required). Deploy, then check Google sign-in and a sample run.

Code and standard input are sent to the keyless [Judge0 CE preview](https://ce.judge0.com/). Do not submit secrets. No API key is required. This shared service may throttle requests. Check its `/languages` endpoint before updating the compiler IDs in `lib/run.ts`.

Each Run or submission counts toward a rolling minute limit of 10 per guest IP or 30 per account. A combined submission can run five tests. Challenge actions have a separate budget at the same thresholds. Vercel supplies [x-vercel-forwarded-for](https://vercel.com/docs/headers/request-headers#x-vercel-forwarded-for). Keep Vercel system environment variables enabled. Outside Vercel, set `TRUSTED_IP_HEADER` only behind a proxy that replaces that header and prevents direct access. Otherwise guests share a fallback bucket.

### Local Windows database used for this workspace

This workspace uses a private PostgreSQL 18 cluster in the ignored `.local-postgres` directory. It listens only on loopback. It does not install a service. After a restart, run these commands in PowerShell from the project root if the server is stopped.

```powershell
$pg = ".local-postgres/node_modules/@embedded-postgres/windows-x64/native/bin/pg_ctl.exe"
& $pg -D .local-postgres/data status
& $pg -D .local-postgres/data -l .local-postgres/pg.log -o "-h 127.0.0.1 -p 55483" -w start
```

Keep the cluster, its credential files, and the environment files private. The application connects as a separate non-admin database role.

### Integration references

- [Better Auth for Next.js](https://better-auth.com/docs/integrations/next)
- [Better Auth Google provider](https://better-auth.com/docs/authentication/google)
- [Better Auth Drizzle adapter](https://better-auth.com/docs/adapters/drizzle)
- [Drizzle Kit migrations](https://orm.drizzle.team/docs/drizzle-kit-migrate)

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
