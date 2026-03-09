function Footer() {
  return (
    <footer className="mt-10 border-t border-white/10 bg-slate-950/40 py-8">
      <div className="container-pad flex flex-col gap-2 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
        <p className="font-semibold text-slate-200">QRify</p>
        <p>Dynamic QR generation with scans, expiry, password protection, and one-time access.</p>
      </div>
    </footer>
  );
}

export default Footer;
