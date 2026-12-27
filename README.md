# LearnStack

## Authentication and PostgreSQL

Use Node 22.13+ or Node 24 and npm. Install with `npm ci --legacy-peer-deps` for this project's React canary. Use PostgreSQL with a dedicated application database. The database serves guest exercises and share links as well as signed-in users.

1. On a fresh checkout, copy `.env.example` to `.env.local`. Keep existing local settings if already configured. Never commit credentials.
2. Set `DATABASE_URL` and a private, randomly generated `BETTER_AUTH_SECRET` of at least 32 bytes. Set `BETTER_AUTH_URL` to your app origin.
3. Set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` for a Google Web application. Register the exact callback `http://localhost:3000/api/auth/callback/google` for local development. Use the corresponding HTTPS origin in production.
4. Run `npm run db:migrate`. Run `npm run db:import` once if moving an existing `.data.json` database. Start the app with `npm run dev` at [localhost:3000](http://localhost:3000).
5. After schema changes, use `npm run db:generate`, review the SQL under `drizzle/`, then apply it with `npm run db:migrate`.

The import checks each row inside a transaction. Repeating it with unchanged input is safe. Keep the original file as a private backup. Share links keep their IDs. Old exercise attempts use a separate legacy namespace. The old profiles lack authenticated identities and language information, so their completions and review schedules are retained in `legacy_profile` without linking them to Google accounts. The running app never reads the backup.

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
