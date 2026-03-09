import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

import { qrApi } from "../services/qrService";

function QrDashboardPage() {
  const [qrs, setQrs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await qrApi.getMine();
        setQrs(res.qrs || []);
      } catch (error) {
        toast.error(error.response?.data?.message || "Failed to load QR dashboard");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <div className="card p-6">Loading QR dashboard...</div>;

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="section-title">My QR Dashboard</h1>
          <p className="section-subtitle mt-1">Track scans, status, expiry, and security settings for each QR code.</p>
        </div>
        <Link to="/generate" className="btn-primary">Create QR</Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {qrs.map((qr) => {
          const expired = qr.expiresAt ? new Date(qr.expiresAt) <= new Date() : false;
          return (
            <article key={qr._id} className="card p-4">
              <img src={qr.qrImage} alt={qr.shortCode} className="mx-auto w-full max-w-52 rounded-xl border border-slate-200 p-2" />
              <div className="mt-3 space-y-1 text-sm">
                <p><span className="font-semibold">Type:</span> {qr.type}</p>
                <p className="truncate"><span className="font-semibold">Short:</span> {qr.shortUrl}</p>
                <p><span className="font-semibold">Scans:</span> {qr.scanCount}</p>
                <p><span className="font-semibold">One-time:</span> {qr.oneTime ? "Yes" : "No"}</p>
                <p><span className="font-semibold">Password:</span> {qr.hasPassword ? "Enabled" : "No"}</p>
                <p><span className="font-semibold">Created:</span> {new Date(qr.createdAt).toLocaleString()}</p>
                <p><span className="font-semibold">Expiry:</span> {qr.expiresAt ? new Date(qr.expiresAt).toLocaleString() : "Never"}</p>
              </div>
              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                <span className={`badge-soft ${qr.isActive && !expired ? "" : "!border-red-400/40 !bg-red-400/10 !text-red-300"}`}>
                  {qr.isActive && !expired ? "Active" : "Inactive"}
                </span>
              </div>
              <a className="btn-outline mt-3 w-full" href={qr.shortUrl} target="_blank" rel="noreferrer">Open Link</a>
            </article>
          );
        })}
      </div>

      {qrs.length === 0 && (
        <div className="card p-8 text-center">
          <h2 className="text-xl font-bold">No QR codes yet</h2>
          <p className="section-subtitle mt-2">Create your first QR code to start tracking scans.</p>
        </div>
      )}
    </section>
  );
}

export default QrDashboardPage;
