import { Link } from "react-router";
import { Show, useAuth } from "@clerk/react-router";

/**
 * Mirrors assessment Step 2: only signed-in users should reach “vote” actions,
 * and you need `userId` to associate votes (here shown for the SPA; Rails uses the same id in Event Store).
 */
export function VoteGate() {
  const { isLoaded, userId } = useAuth();

  if (!isLoaded) {
    return <p>Checking session…</p>;
  }

  return (
    <section
      style={{
        marginTop: "1.5rem",
        padding: "1rem",
        border: "1px solid #e5e7eb",
        borderRadius: 8,
        maxWidth: 520,
      }}
    >
      <h2 style={{ margin: "0 0 0.5rem", fontSize: "1.1rem" }}>Voting (Step 2)</h2>
      <Show when="signed-out">
        <p style={{ margin: 0 }}>
          Sign in to vote.{" "}
          <Link to="/sign-in">Sign in</Link> or <Link to="/sign-up">sign up</Link>.
        </p>
      </Show>
      <Show when="signed-in">
        <p style={{ margin: 0 }}>
          You are signed in. Clerk user id: <code style={{ wordBreak: "break-all" }}>{userId}</code>
        </p>
        <p style={{ margin: "0.75rem 0 0", fontSize: "0.9rem", color: "#4b5563" }}>
          Open the Rails events page via the Vite proxy (same origin → Like/Dislike work without signing in again):{" "}
          <a href="/billetto">
            <code>/billetto</code>
          </a>
          . Run Rails with <code>RAILS_RELATIVE_URL_ROOT=/billetto</code> (see repo README).
        </p>
      </Show>
      <p style={{ margin: "0.75rem 0 0", fontSize: "0.85rem", color: "#6b7280" }}>
        Signing out here does <strong>not</strong> sign out Rails on <code>localhost:3000</code> (different origin).
        Sign out in Rails too, or use only <a href="/billetto">5173 + /billetto</a> for one shared session.
      </p>
    </section>
  );
}
