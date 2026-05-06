import "./App.css";
import { Link } from "react-router";
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/react-router";
import { VoteGate } from "./components/VoteGate.tsx";

function App() {
  return (
    <>
      <header
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
          flexWrap: "wrap",
          padding: "1rem",
          borderBottom: "1px solid #e5e7eb",
        }}
      >
        <Link to="/" style={{ fontWeight: 600, marginRight: "auto", color: "inherit" }}>
          Home
        </Link>
        <Show when="signed-out">
          <SignInButton mode="modal" />
          <SignUpButton mode="modal" />
        </Show>
        <Show when="signed-in">
          <UserButton />
        </Show>
      </header>
      <main style={{ padding: "1.5rem 1rem" }}>
        <h1 style={{ marginTop: 0 }}>Clerk + React Router (Step 2)</h1>
        <p style={{ maxWidth: 640, lineHeight: 1.5 }}>
          Embedded flows: <Link to="/sign-in">/sign-in</Link>, <Link to="/sign-up">/sign-up</Link>.
          Configure the same paths in the Clerk Dashboard if prompted.
        </p>
        <p style={{ maxWidth: 640, lineHeight: 1.5 }}>
          <strong>Billetto (Rails)</strong> — sign in here first, then open the listing (same origin, shared Clerk
          session):{" "}
          <a href="/billetto" style={{ fontWeight: 600 }}>
            /billetto
          </a>
        </p>
        <VoteGate />
      </main>
    </>
  );
}

export default App;
