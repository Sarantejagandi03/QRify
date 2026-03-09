import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

const features = [
  "Generate QR for URL, text, email, phone, WiFi, and contact cards",
  "Secure signup, login, and logout with JWT authentication",
  "Save all generated QR codes in MongoDB",
  "Personal dashboard with all QR codes and status",
  "Dynamic short redirect links with /r/:id",
  "Automatic scan counter on every successful access",
  "Expiry support to deactivate QR after selected date",
  "Password-protected QR access when needed",
  "One-time QR that becomes invalid after first successful scan",
];

function HomePage() {
  const { user } = useAuth();

  return (
    <section className="mx-auto max-w-6xl space-y-6">
      <div className="card p-6 md:p-8">
        <span className="badge-soft">QRify Platform</span>
        <h1 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">Dynamic QR code manager for real-world campaigns.</h1>
        <p className="section-subtitle mt-3 max-w-3xl">
          Create secure, trackable QR links with scan analytics, expiry controls, password locks, and one-time access.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          {user ? (
            <>
              <Link to="/generate" className="btn-primary">Generate QR</Link>
              <Link to="/dashboard" className="btn-outline">Open Dashboard</Link>
            </>
          ) : (
            <>
              <Link to="/signup" className="btn-primary">Create Account</Link>
              <Link to="/login" className="btn-outline">Login</Link>
            </>
          )}
        </div>
      </div>

      <div className="card p-6">
        <h2 className="text-2xl font-bold">What You Can Do</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {features.map((item) => (
            <div key={item} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm dark:border-white/10 dark:bg-white/5">
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HomePage;
