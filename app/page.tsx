import { getMockSession } from "../lib/session";

export default function Page() {
  const session = getMockSession();

  return (
    <main>
      <h1>Team Workspace</h1>
      <p>Signed in as {session.email}</p>
    </main>
  );
}

