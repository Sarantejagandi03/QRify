import { useMemo, useState } from "react";
import { toast } from "react-toastify";

import { qrApi } from "../services/qrService";

const typeOptions = [
  { value: "url", label: "URL" },
  { value: "text", label: "Text" },
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone" },
  { value: "wifi", label: "WiFi" },
  { value: "contact", label: "Contact Card" },
];

function QrGeneratorPage() {
  const [type, setType] = useState("url");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const [url, setUrl] = useState("");
  const [text, setText] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [phone, setPhone] = useState("");

  const [wifiSsid, setWifiSsid] = useState("");
  const [wifiPassword, setWifiPassword] = useState("");
  const [wifiEncryption, setWifiEncryption] = useState("WPA");
  const [wifiHidden, setWifiHidden] = useState(false);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [contactUrl, setContactUrl] = useState("");

  const [expiresAt, setExpiresAt] = useState("");
  const [password, setPassword] = useState("");
  const [oneTime, setOneTime] = useState(false);

  const payload = useMemo(() => {
    const base = {
      type,
      expiresAt: expiresAt || undefined,
      password: password || undefined,
      oneTime,
    };

    if (type === "url") return { ...base, url };
    if (type === "text") return { ...base, text };
    if (type === "email") return { ...base, email, subject, message };
    if (type === "phone") return { ...base, phone };
    if (type === "wifi") {
      return {
        ...base,
        wifi: {
          ssid: wifiSsid,
          password: wifiPassword,
          encryption: wifiEncryption,
          hidden: wifiHidden,
        },
      };
    }
    return {
      ...base,
      contact: {
        firstName,
        lastName,
        phone: contactPhone,
        email: contactEmail,
        organization,
        url: contactUrl,
      },
    };
  }, [
    type,
    expiresAt,
    password,
    oneTime,
    url,
    text,
    email,
    subject,
    message,
    phone,
    wifiSsid,
    wifiPassword,
    wifiEncryption,
    wifiHidden,
    firstName,
    lastName,
    contactPhone,
    contactEmail,
    organization,
    contactUrl,
  ]);

  const createQr = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await qrApi.create(payload);
      setResult(res.qr);
      toast.success("QR code created");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create QR code");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1.3fr_1fr]">
      <div className="card p-6">
        <h1 className="section-title">QR Generator</h1>
        <p className="section-subtitle mt-1">Create dynamic QR codes with expiry, password, and one-time scan rules.</p>

        <form className="mt-6 space-y-4" onSubmit={createQr}>
          <div>
            <label className="mb-1 block text-sm font-medium">Type</label>
            <select className="input" value={type} onChange={(e) => setType(e.target.value)}>
              {typeOptions.map((item) => (
                <option key={item.value} value={item.value}>{item.label}</option>
              ))}
            </select>
          </div>

          {type === "url" && (
            <div>
              <label className="mb-1 block text-sm font-medium">Destination URL</label>
              <input className="input" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://example.com" />
            </div>
          )}

          {type === "text" && (
            <div>
              <label className="mb-1 block text-sm font-medium">Text</label>
              <textarea className="input min-h-24" value={text} onChange={(e) => setText(e.target.value)} placeholder="Type your text" />
            </div>
          )}

          {type === "email" && (
            <>
              <div>
                <label className="mb-1 block text-sm font-medium">Email</label>
                <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="hello@example.com" />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Subject</label>
                <input className="input" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Subject" />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Message</label>
                <textarea className="input min-h-24" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Email body" />
              </div>
            </>
          )}

          {type === "phone" && (
            <div>
              <label className="mb-1 block text-sm font-medium">Phone</label>
              <input className="input" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 90000 00000" />
            </div>
          )}

          {type === "wifi" && (
            <>
              <div>
                <label className="mb-1 block text-sm font-medium">WiFi SSID</label>
                <input className="input" value={wifiSsid} onChange={(e) => setWifiSsid(e.target.value)} placeholder="Office-Wifi" />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">WiFi Password</label>
                <input className="input" value={wifiPassword} onChange={(e) => setWifiPassword(e.target.value)} placeholder="wifi-password" />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Encryption</label>
                <select className="input" value={wifiEncryption} onChange={(e) => setWifiEncryption(e.target.value)}>
                  <option value="WPA">WPA/WPA2</option>
                  <option value="WEP">WEP</option>
                  <option value="nopass">No Password</option>
                </select>
              </div>
              <label className="inline-flex items-center gap-2 text-sm">
                <input type="checkbox" checked={wifiHidden} onChange={(e) => setWifiHidden(e.target.checked)} />
                Hidden network
              </label>
            </>
          )}

          {type === "contact" && (
            <>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium">First Name</label>
                  <input className="input" value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="Saran" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium">Last Name</label>
                  <input className="input" value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Teja" />
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium">Phone</label>
                  <input className="input" value={contactPhone} onChange={(e) => setContactPhone(e.target.value)} placeholder="+91..." />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium">Email</label>
                  <input className="input" type="email" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} placeholder="mail@example.com" />
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium">Organization</label>
                  <input className="input" value={organization} onChange={(e) => setOrganization(e.target.value)} placeholder="Company" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium">Website</label>
                  <input className="input" value={contactUrl} onChange={(e) => setContactUrl(e.target.value)} placeholder="https://example.com" />
                </div>
              </div>
            </>
          )}

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium">Expiry</label>
              <input className="input" type="datetime-local" value={expiresAt} onChange={(e) => setExpiresAt(e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Password Protection</label>
              <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Optional password" />
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-sm">
            <input type="checkbox" checked={oneTime} onChange={(e) => setOneTime(e.target.checked)} />
            One-time QR (expires after first scan)
          </label>

          <button className="btn-primary w-full" disabled={loading}>
            {loading ? "Creating..." : "Generate QR"}
          </button>
        </form>
      </div>

      <div className="card p-6">
        <h2 className="text-xl font-bold">Generated QR</h2>
        {!result && <p className="section-subtitle mt-3">Create a QR code to preview it here.</p>}

        {result && (
          <div className="mt-4 space-y-4">
            <img src={result.qrImage} alt="QR code" className="mx-auto w-full max-w-xs rounded-xl border border-slate-200 p-2" />
            <div className="space-y-2 text-sm">
              <p><span className="font-semibold">Short URL:</span> {result.shortUrl}</p>
              <p><span className="font-semibold">Type:</span> {result.type}</p>
              <p><span className="font-semibold">Scans:</span> {result.scanCount}</p>
              <p><span className="font-semibold">Password:</span> {result.hasPassword ? "Enabled" : "No"}</p>
              <p><span className="font-semibold">One-time:</span> {result.oneTime ? "Yes" : "No"}</p>
            </div>
            <a className="btn-outline w-full" href={result.shortUrl} target="_blank" rel="noreferrer">Open Redirect Link</a>
          </div>
        )}
      </div>
    </section>
  );
}

export default QrGeneratorPage;
