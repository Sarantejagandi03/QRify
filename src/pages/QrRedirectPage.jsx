import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";

import { qrApi } from "../services/qrService";

function QrRedirectPage() {
  const { shortCode } = useParams();
  const [loading, setLoading] = useState(true);
  const [password, setPassword] = useState("");
  const [needsPassword, setNeedsPassword] = useState(false);
  const [error, setError] = useState("");

  const title = useMemo(() => {
    if (loading) return "Resolving QR";
    if (error) return "QR Redirect Failed";
    return "Redirecting";
  }, [loading, error]);

  const resolve = async (pass = "") => {
    setLoading(true);
    setError("");
    try {
      const res = await qrApi.resolve(shortCode, pass ? { password: pass } : {});
      window.location.assign(res.destination);
    } catch (e) {
      const message = e.response?.data?.message || "Unable to resolve this QR code";
      if (e.response?.status === 401) {
        setNeedsPassword(true);
      }
      setError(message);
      setLoading(false);
    }
  };

  useEffect(() => {
    resolve();
  }, [shortCode]);

  const onSubmit = async (event) => {
    event.preventDefault();
    await resolve(password);
  };

  return (
    <section className="mx-auto max-w-xl">
      <div className="card p-6 md:p-8">
        <h1 className="text-2xl font-black">{title}</h1>
        <p className="section-subtitle mt-2">Code: {shortCode}</p>

        {loading && <p className="mt-5 text-sm">Please wait...</p>}

        {!loading && needsPassword && (
          <form onSubmit={onSubmit} className="mt-6 space-y-3">
            <label className="block text-sm font-medium">Enter QR Password</label>
            <input
              className="input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
            />
            <button className="btn-primary w-full" disabled={!password.trim()}>Continue</button>
          </form>
        )}

        {!loading && error && <p className="mt-4 text-sm text-red-400">{error}</p>}
      </div>
    </section>
  );
}

export default QrRedirectPage;
