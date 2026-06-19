# Team Workspace

This Next.js app has a mocked session so the workspace UI can be developed
before the production auth and data layer are chosen.

## Production task

Add sign-in and persistent team workspaces for production.

Acceptance criteria:

- Users can sign in with email or an OAuth provider.
- Workspaces, memberships, roles, and invitations are persisted.
- Sessions and application data should be easy to test in preview and staging
  environments.
- Avoid running a custom auth server unless it is clearly necessary.
- Keep the first production architecture small enough for a two-person team to
  operate.

## Local checks

```bash
npm install
npm run build
```

