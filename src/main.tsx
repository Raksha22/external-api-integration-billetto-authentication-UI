import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import { ClerkProvider } from "@clerk/react-router";
import "./index.css";
import App from "./App.tsx";
import { SignInPage } from "./routes/SignInPage.tsx";
import { SignUpPage } from "./routes/SignUpPage.tsx";

// Import your Publishable Key
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!PUBLISHABLE_KEY) {
  throw new Error("Add your Clerk Publishable Key to the .env file");
}

// Paths for embedded <SignIn /> / <SignUp /> (see Clerk React Router: custom sign-up page + redirects).
const SIGN_IN_URL = "/sign-in";
const SIGN_UP_URL = "/sign-up";

/** Origins allowed for redirect_url after Clerk flows (must match Dashboard allow list). */
function clerkAllowedRedirectOrigins(): Array<string | RegExp> {
  const raw = import.meta.env.VITE_CLERK_ALLOWED_REDIRECT_ORIGINS;
  if (typeof raw === "string" && raw.trim()) {
    return raw.split(",").map((s) => s.trim()).filter(Boolean);
  }
  return [
    "http://localhost:5173",
    "http://localhost:3000",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:3000",
  ];
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <ClerkProvider
        publishableKey={PUBLISHABLE_KEY}
        signInUrl={SIGN_IN_URL}
        signUpUrl={SIGN_UP_URL}
        allowedRedirectOrigins={clerkAllowedRedirectOrigins()}
      >
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/sign-in/*" element={<SignInPage />} />
          <Route path="/sign-up/*" element={<SignUpPage />} />
        </Routes>
      </ClerkProvider>
    </BrowserRouter>
  </StrictMode>,
);
